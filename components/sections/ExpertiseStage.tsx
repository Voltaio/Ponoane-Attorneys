"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { imagery, type ImageSlotId } from "@/content/imagery";
import { services } from "@/content/services";
import { isPending } from "@/content/types";

/** The photograph that belongs to each practice area, once one is approved. */
const slotFor: Record<string, ImageSlotId> = {
  conveyancing: "conveyancing-documents",
  "notarial-services": "notarial-seal",
  litigation: "litigation-architecture",
  "labour-law": "labour-meeting",
};

/**
 * The practice areas as an interactive index. On a wide screen the four names
 * sit beside a stage: resting the pointer on a name, or reaching it with the
 * keyboard, draws that area's panel up over the last. On a small screen the
 * stage is left out and each row carries its own line.
 *
 * The stage repeats what the rows and the pages they open already say, so it
 * is hidden from screen readers; the rows themselves are ordinary links.
 */
export function ExpertiseStage({ className = "" }: { className?: string }) {
  const [view, setView] = useState({ active: 0, prev: -1, live: false });
  const show = (i: number) =>
    setView((v) => (v.active === i ? { ...v, live: true } : { active: i, prev: v.active, live: true }));
  const rest = () => setView((v) => ({ ...v, live: false }));

  return (
    <div className={`stage-grid ${className}`}>
      <ul className="stage-list" data-live={view.live} onPointerLeave={rest}>
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/expertise/${s.slug}`}
              className="stage-row"
              data-active={view.active === i}
              onPointerEnter={() => show(i)}
              onFocus={() => show(i)}
              onBlur={rest}
            >
              <span className="xp-beam" aria-hidden="true" />
              <span className="label">{s.number}</span>
              <span>
                <span className="stage-name display block text-[clamp(2.25rem,4.4vw,4.25rem)] leading-none">
                  {s.name}
                </span>
                <span className="stage-line mt-3 block max-w-[38ch]">{s.oneLine}</span>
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
                  {s.number} · {s.name}
                </span>
                <span className="stage-numeral">{s.number}</span>
              </div>
              <div className="stage-copy">
                <p className="display display-md max-w-[26ch]">{s.definition}</p>
                <ul className="mt-8">
                  {s.whoFor.slice(0, 3).map((line) => (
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
