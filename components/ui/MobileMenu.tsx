"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef } from "react";
import { primaryCta, primaryNav } from "@/content/navigation";
import { site } from "@/content/site";
import { Monogram } from "./Monogram";

const settle = [0.22, 1, 0.36, 1] as const;

/**
 * The phone menu: a full-screen navy panel with the five destinations set
 * large in the display face. Focus is held inside it while it is open, Escape
 * closes it and the page behind does not scroll.
 */
export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = panel.current;
    const previous = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    node?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(node.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      previous?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          ref={panel}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-ground="navy"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <Link href="/" onClick={onClose} className="-ml-2 inline-flex h-11 items-center px-2" aria-label={`${site.shortName}, home`}>
              <Monogram className="h-[2.125rem] w-auto" />
            </Link>
            <button type="button" data-autofocus className="label -mr-2 inline-flex h-11 items-center px-2" onClick={onClose}>
              Close
            </button>
          </div>

          <nav aria-label="Primary" className="wrap flex-1 pt-8">
            <m.ul
              initial="hidden"
              animate="shown"
              variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
            >
              {primaryNav.map((item, i) => {
                const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <m.li
                    key={item.href}
                    className="border-b border-ivory/20"
                    variants={{
                      hidden: { opacity: 0, y: 14 },
                      shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: settle } },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={current ? "page" : undefined}
                      className="flex items-baseline gap-5 py-4"
                    >
                      <span className="label w-6 opacity-80">{String(i + 1).padStart(2, "0")}</span>
                      <span className="display text-[2.5rem] leading-none">{item.label}</span>
                      {current ? <span className="label ml-auto opacity-80">Here</span> : null}
                    </Link>
                  </m.li>
                );
              })}
            </m.ul>
          </nav>

          <div className="wrap shrink-0 pb-8 pt-10">
            <Link href={primaryCta.href} onClick={onClose} className="btn label w-full" data-tone="on-navy">
              {primaryCta.label}
            </Link>
            <p className="label mt-6 opacity-80">
              {site.city}, {site.province}
            </p>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
