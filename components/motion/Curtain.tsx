"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOGO_WINDOWS, LogoWindow } from "@/components/ui/Logo";

/** How long the curtain takes to close before the next page is asked for. */
const COVER_MS = 470;
/** If a page never arrives, the curtain lets go on its own. */
const GIVE_UP_MS = 6000;
/** Where the site is served from. Empty for the real site. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const trimmed = (path: string) => path.replace(/\/+$/, "") || "/";

/**
 * The curtain between pages. A click on a link to another page of the site
 * draws a navy curtain up over the window, the next page is put in place
 * behind it, and the curtain carries on upward to reveal it.
 *
 * It only ever delays a navigation by the time the curtain takes to close.
 * Links that open elsewhere, same-page links, modified clicks and the back
 * and forward buttons are left alone, and visitors who ask for reduced motion
 * never see it.
 */
export function Curtain() {
  const pathname = usePathname();
  const router = useRouter();
  const [from, setFrom] = useState<string | null>(null);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  /** The page the curtain is closing over, and the page it will then ask for. */
  const leaving = useRef<string | null>(null);
  const dest = useRef("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const release = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      busy.current = false;
      leaving.current = null;
      setFrom(null);
    };

    const onClick = (event: MouseEvent) => {
      if (reduce.matches || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!target || target.target === "_blank" || target.hasAttribute("download")) return;
      if ((target.getAttribute("href") ?? "").startsWith("#")) return;

      const url = new URL(target.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (BASE && !url.pathname.startsWith(BASE)) return;
      const path = BASE ? url.pathname.replace(BASE, "") || "/" : url.pathname;
      const here = BASE ? window.location.pathname.replace(BASE, "") || "/" : window.location.pathname;
      if (trimmed(path) === trimmed(here)) return;

      event.preventDefault();
      const next = `${path}${url.search}${url.hash}`;
      // A second choice while the curtain is still closing: go to the latest one.
      if (busy.current && leaving.current === trimmed(here)) {
        dest.current = next;
        return;
      }
      // Otherwise start afresh. That includes a click made while the curtain
      // is still lifting off the page just reached, so no click is ever lost.
      timers.current.forEach((t) => window.clearTimeout(t));
      busy.current = true;
      dest.current = next;
      leaving.current = trimmed(here);
      setFrom(trimmed(here));
      timers.current = [
        window.setTimeout(() => router.push(dest.current), COVER_MS),
        window.setTimeout(release, GIVE_UP_MS),
      ];
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", release);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", release);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, [router]);

  const state = from === null ? "idle" : from === trimmed(pathname) ? "cover" : "reveal";

  return (
    <div
      className="curtain"
      data-state={state}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (state !== "reveal" || event.target !== event.currentTarget) return;
        timers.current.forEach((t) => window.clearTimeout(t));
        timers.current = [];
        busy.current = false;
        leaving.current = null;
        setFrom(null);
      }}
    >
      <LogoWindow window={LOGO_WINDOWS.monogram} />
    </div>
  );
}
