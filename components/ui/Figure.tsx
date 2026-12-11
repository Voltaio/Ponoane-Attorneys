"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { imagery, type ImageSlot, type ImageSlotId } from "@/content/imagery";
import { isPending } from "@/content/types";

/**
 * A photograph in the site's one manner: its frame opens upward as it enters,
 * a navy shutter lifts away to uncover the picture, and it then drifts a few
 * percent against the scroll for depth. Under reduced motion it is simply
 * shown, still.
 *
 * A slot with no approved photograph draws a labelled panel at the same ratio.
 */
export function Figure({
  slot,
  sizes = "100vw",
  className = "",
  tone = "stone",
}: {
  slot: ImageSlotId;
  sizes?: string;
  className?: string;
  /** Ground of the drawn panel, chosen to sit on the section it is in. */
  tone?: "stone" | "ivory" | "navy";
}) {
  const data: ImageSlot = imagery[slot];
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <m.figure
      ref={ref}
      className={`figure ${className}`}
      style={{ "--ratio": data.ratio, "--ratio-sm": data.ratioSmall ?? data.ratio } as CSSProperties}
      initial={reduced ? false : { clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      {/* Always present, so the page a visitor is sent matches the one their browser builds; the stylesheet removes it under reduced motion. */}
      <m.span
        aria-hidden="true"
        className="figure-shutter"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1], delay: 0.38 }}
      />
      <m.div className="figure-inner" style={reduced ? undefined : { y, scale: 1.09 }}>
        {isPending(data.photo) ? (
          <div className="figure-slot" data-tone={tone}>
            <span className="label">Photograph · {data.kind === "firm" ? "from the firm" : "supporting"}</span>
            <span className="placeholder" data-placeholder>
              [PLACEHOLDER: {data.brief}]
            </span>
          </div>
        ) : (
          <Image
            src={data.photo.src}
            alt={data.photo.alt}
            width={data.photo.width}
            height={data.photo.height}
            sizes={sizes}
            style={{ objectPosition: data.photo.focus }}
          />
        )}
      </m.div>
    </m.figure>
  );
}
