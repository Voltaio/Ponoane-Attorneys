"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { plates, type Plate as PlateData, type PlateId } from "@/content/imagery";

type Ratio = `${number} / ${number}`;

/**
 * A photograph in the site's one manner. Its frame opens upward once as it
 * enters the window, and then it is still: nothing zooms or drifts.
 *
 * A plate whose entry in content/imagery.ts has a `film` plays that loop over
 * the still. The film is not requested until the plate is near the window,
 * plays only while it is in view, pauses when the tab is hidden, and is never
 * requested for a visitor who asks for reduced motion or reduced data. On a
 * phone it plays only if a lighter cut was supplied. If it cannot play, the
 * still stays, so there is never an empty frame.
 */
export function Plate({
  id,
  ratio = "16 / 10",
  ratioSmall,
  sizes = "(min-width: 80rem) 75rem, 100vw",
  priority = false,
  fill = false,
  reveal = true,
  scrim,
  className = "",
}: {
  id: PlateId;
  ratio?: Ratio;
  /** A taller ratio for phones, where a wide band would shrink to a strip. */
  ratioSmall?: Ratio;
  sizes?: string;
  /** Load ahead of the rest: only for a photograph at the top of a page. */
  priority?: boolean;
  /** Fill the nearest positioned parent instead of holding a ratio. */
  fill?: boolean;
  /** Open upward on entering the window. Off for a photograph already in view at load. */
  reveal?: boolean;
  /** Lay the navy scrim over the photograph, for type set on top of it. */
  scrim?: "base" | "fade";
  className?: string;
}) {
  const data: PlateData = plates[id];
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const film = data.film;

  useEffect(() => {
    const node = frame.current;
    const player = video.current;
    if (!film || !node || !player) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 720px)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    let loaded = false;
    let visible = false;

    const allowed = () => !reduced.matches && !saveData && (!small.matches || !!film.mp4Small);

    const load = () => {
      if (loaded) return;
      loaded = true;
      const add = (src: string, type: string) => {
        const source = document.createElement("source");
        source.src = src;
        source.type = type;
        player.appendChild(source);
      };
      if (small.matches && film.mp4Small) add(film.mp4Small, "video/mp4");
      else {
        if (film.webm) add(film.webm, "video/webm");
        add(film.mp4, "video/mp4");
      }
      player.load();
    };

    const sync = () => {
      if (visible && allowed() && !document.hidden) {
        load();
        player.play().catch(() => {
          // Autoplay was refused or the file could not play: the still stays.
        });
      } else {
        player.pause();
        if (!allowed()) node.dataset.film = "off";
      }
    };

    const onPlaying = () => {
      node.dataset.film = "playing";
    };
    const onError = () => {
      node.dataset.film = "off";
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        sync();
      },
      { rootMargin: "25% 0px 25% 0px" },
    );
    io.observe(node);
    player.addEventListener("playing", onPlaying);
    player.addEventListener("error", onError, true);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    return () => {
      io.disconnect();
      player.removeEventListener("playing", onPlaying);
      player.removeEventListener("error", onError, true);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      player.pause();
    };
  }, [film]);

  const style = {
    "--ratio": ratio,
    "--ratio-sm": ratioSmall ?? ratio,
    "--focus": data.focus ?? "50% 50%",
  } as CSSProperties;

  return (
    <div
      ref={frame}
      className={`plate ${scrim ? "scrim" : ""} ${className}`}
      data-fill={fill ? "true" : undefined}
      data-scrim={scrim === "fade" ? "fade" : undefined}
      data-reveal={reveal ? "wipe" : undefined}
      style={style}
    >
      <Image src={data.src} alt={data.alt} width={data.width} height={data.height} sizes={sizes} preload={priority} quality={90} />
      {film ? (
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture />
      ) : null}
    </div>
  );
}
