"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryCta, primaryNav } from "@/content/navigation";
import { site } from "@/content/site";
import { Monogram } from "./Monogram";
import { MobileMenu } from "./MobileMenu";

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/**
 * The site header. Transparent over the top strip of a page (and over the
 * whole of the homepage sequence), then a quiet ivory bar. It slides away on the way down and returns the moment the
 * visitor scrolls up, so it never covers what they are reading.
 *
 * Scroll state is written straight to data attributes; only the menu is React state.
 */
export function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState<{ open: boolean; at: string }>({ open: false, at: pathname });
  const open = menu.open && menu.at === pathname;

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    // Solid once the page's marked top has left the header strip. Interior pages mark a short strip
    // (see TopZone), so no text ever passes behind an unbacked header; the homepage marks its whole sequence.
    const top = document.querySelector<HTMLElement>("[data-top]");
    let io: IntersectionObserver | undefined;
    if (top) {
      io = new IntersectionObserver(
        ([entry]) => {
          header.dataset.solid = entry?.isIntersecting ? "false" : "true";
        },
        { rootMargin: "-72px 0px 0px 0px" },
      );
      io.observe(top);
    } else {
      header.dataset.solid = "true";
    }

    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const down = y > lastY + 4;
      const up = y < lastY - 4;
      if (y < 160 || up || header.contains(document.activeElement)) header.dataset.hidden = "false";
      else if (down && header.dataset.solid === "true") header.dataset.hidden = "true";
      if (down || up) lastY = y;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    const onFocus = () => {
      header.dataset.hidden = "false";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    header.dataset.hidden = "false";

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return (
    <>
      <header ref={ref} className="site-header" data-solid="false" data-hidden="false">
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="mark -ml-2 inline-flex h-11 items-center px-2"
            aria-label={`${site.shortName}, home`}
          >
            <Monogram className="h-[2.125rem] w-auto" />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-10">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link label"
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={primaryCta.href}
              className="btn label hidden sm:inline-flex"
              data-tone="current"
              data-variant="outline"
              style={{ minHeight: "2.75rem", paddingInline: "1.125rem" }}
            >
              {primaryCta.label}
            </Link>
            <button
              type="button"
              className="label -mr-2 inline-flex h-11 items-center px-2 md:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setMenu({ open: true, at: pathname })}
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setMenu({ open: false, at: pathname })} pathname={pathname} />
    </>
  );
}
