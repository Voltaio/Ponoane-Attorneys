"use client";

import Image from "next/image";
import { useState, useEffect, type ReactNode } from "react";
import { useScrollHero } from "@/lib/use-scroll-hero";
import { REDUCED_MOTION } from "@/lib/hero-gates";
import { scalesMotion, statue } from "@/content/hero";
import { site } from "@/content/site";

/**
 * The approved lockup with its navy background made transparent, cropped to
 * the artwork and otherwise untouched: every pixel of the lettering is the
 * approved file's own, at its full resolution. It is served as it is, with no
 * recompression, so the name stays crisp at the size it is shown.
 */
const LOCKUP = "/brand/ponoane-lockup-ivory.png";

/**
 * The homepage opening sequence: navy, the approved lockup, the statue, the
 * champagne dissolve and the firm's introduction.
 *
 * The markup is the static hero. It is complete on the server and without
 * JavaScript. The scroll engine in useScrollHero layers the sequence over the
 * same elements for visitors who pass the five conditions.
 *
 * The introduction is passed in as children so its copy stays in the content
 * modules and renders on the server.
 */
export function OpeningSequence({ children }: { children: ReactNode }) {
  const { root, intro, lockup, scales, photo } = useScrollHero();

  // Discrete state only. Nothing here changes per frame.
  const [layers, setLayers] = useState(false);
  const [loaded, setLoaded] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);

  // The two scale layers are requested only when motion is allowed, and are
  // withdrawn live if the visitor turns reduced motion on.
  useEffect(() => {
    if (!scalesMotion.enabled) return;
    const mq = window.matchMedia(REDUCED_MOTION);
    const sync = () => {
      setLayers(!mq.matches);
      if (mq.matches) setLoaded(0);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      ref={root}
      className="hero"
      data-hero-root
      data-top="dark"
      data-photo={photoFailed ? "failed" : undefined}
      aria-label="Introduction"
    >
      <div className="hero-stage">
        <div className="hero-identity">
          <div className="lockup" ref={lockup} role="img" aria-label={site.name}>
            {(["monogram", "wordmark", "descriptor"] as const).map((part) => (
              <Image
                key={part}
                className={`part-${part}`}
                src={LOCKUP}
                alt=""
                width={1380}
                height={898}
                sizes="(max-width: 720px) 78vw, 680px"
                unoptimized
                loading="eager"
                fetchPriority={part === "monogram" ? "high" : undefined}
              />
            ))}
          </div>
          <div className="hero-cue label" aria-hidden="true">
            <i />
            Scroll
          </div>
        </div>

        <div className="hero-photo" ref={photo}>
          <div className="hero-frame">
            <Image
              src={statue.src}
              alt={statue.alt}
              width={statue.width}
              height={statue.height}
              sizes="(min-width: 1900px) 1900px, (min-aspect-ratio: 16/9) 100vw, 180vh"
              quality={90}
              preload
              onError={() => setPhotoFailed(true)}
            />
            {layers ? (
              <div className="hero-layers" data-loaded={loaded >= 2} aria-hidden="true">
                {/* Plain img on purpose: these two files must reach the screen
                    exactly as prepared, so that at rest the three layers
                    together are the original photograph. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={statue.patchSrc}
                  alt=""
                  width={statue.width}
                  height={statue.height}
                  decoding="async"
                  onLoad={() => setLoaded((n) => n + 1)}
                  onError={() => setLayers(false)}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={scales}
                  className="hero-scales"
                  src={statue.cutoutSrc}
                  alt=""
                  width={statue.width}
                  height={statue.height}
                  decoding="async"
                  onLoad={() => setLoaded((n) => n + 1)}
                  onError={() => setLayers(false)}
                />
              </div>
            ) : null}
          </div>
          <div className="hero-veil" />
          <div className="hero-champ" />
        </div>

        <div className="hero-intro" ref={intro}>
          {children}
        </div>

        <div className="hero-rail" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}
