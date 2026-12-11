"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { imagery, type ImageSlotId } from "@/content/imagery";
import { services } from "@/content/services";
import { isPending } from "@/content/types";

/** The photograph that belongs to a practice area, once one is approved. */
const slotFor: Record<string, ImageSlotId> = {
  conveyancing: "conveyancing-documents",
  "notarial-services": "notarial-seal",
  litigation: "litigation-architecture",
  "labour-law": "labour-meeting",
};

/**
 * The practice areas as an interactive index. On a wide screen the names sit
 * beside a stage that is held in place: the stage follows the reader down the
 * list, showing the area at the middle of the window, and answers the pointer
 * or the keyboard at once. On a small screen the stage is left out and each
 * row carries its own line.
 *
 * The stage repeats what the rows and the pages they open already say, so it
 * is hidden from screen readers; the rows themselves are ordinary links.
 */
export function ExpertiseStage({ className = "" }: { className?: string }) {
  const [view, setView] = useState({ active: 0, prev: -1, live: false });
  const list = useRef<HTMLUListElement>(null);
  const pointing = useRef(false);

  const show = (i: number, live: boolean) =>
    setView((v) => (v.active === i ? { ...v, live } : { active: i, prev: v.active, live }));
  const point = (i: number) => {
    pointing.current = true;
    show(i, true);
  };
  const rest = () => {
    pointing.current = false;
    setView((v) => ({ ...v, live: false }));
  };

  // Following the scroll: the row crossing the middle of the window takes the stage,
  // unless the pointer or the keyboard is already on a row.
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>(".stage-row"));
    const io = new IntersectionObserver(
      (entries) => {
        if (pointing.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) show(rows.indexOf(entry.target as HTMLElement), false);
        }
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    rows.forEach((row) => io.observe(row));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`stage-grid ${className}`}>
      <ul ref={list} className="stage-list" data-live={view.live} onPointerLeave={rest}>
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/expertise/${s.slug}`}
              className="stage-row"
              data-active={view.active === i}
              onPointerEnter={() => point(i)}
              onFocus={() => point(i)}
              onBlur={rest}
            >
              <span className="xp-beam" aria-hidden="true" />
              <span className="label">{s.number}</span>
              <span>
                <span className="stage-name display block text-[clamp(1.625rem,3vw,2.75rem)] leading-[1.04]">
                  {s.name}
                </span>
                <span className="stage-line mt-2 block max-w-[42ch]">{s.oneLine}</span>
              </span>
              <span className="stage-arrow justify-self-end text-xl" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="stage" aria-hidden="true">
        {services.map((s, i) => {
          const slot = slotFor[s.slug];
          const photo = slot ? imagery[slot].photo : undefined;
          const shown = photo && !isPending(photo) ? photo : null;
          return (
            <div
              key={s.slug}
              className="stage-panel"
              data-state={i === view.active ? "active" : i === view.prev ? "prev" : "idle"}
              data-photo={shown !== null}
            >
              {shown ? (
                <div className="stage-photo">
                  <Image src={shown.src} alt="" width={shown.width} height={shown.height} sizes="(min-width: 64rem) 46vw, 1px" />
                </div>
              ) : null}
              <div className="flex items-start justify-between gap-6">
                <span className="label">
                  {s.number} · {s.shortName}
                </span>
                <span className="stage-numeral">{s.number}</span>
              </div>
              <div className="stage-copy">
                <p className="display display-md max-w-[24ch]">{s.oneLine}</p>
                <ul className="mt-7">
                  {s.profile.slice(0, 2).map((line) => (
                    <li key={line} className="border-t border-ivory/20 py-3 text-[0.9375rem] leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
