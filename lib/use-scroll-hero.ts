"use client";

import { useEffect, useRef } from "react";
import { HERO_GATES, REDUCED_MOTION } from "@/lib/hero-gates";
import { heroSequence as seq, scalesMotion, type Range } from "@/content/hero";

declare global {
  interface Window {
    __heroReady?: boolean;
    __heroFailed?: boolean;
  }
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = ([a, b]: Range, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const TAU = Math.PI * 2;

/**
 * The one scroll engine for the homepage opening sequence.
 *
 * It maps scroll through the pinned hero to a progress value from 0 to 1,
 * smooths it on a frame-rate independent loop that rests when it has
 * converged, and writes the result as CSS custom properties on the hero. No
 * React state changes per frame. Everything is held in this effect's closure,
 * so two mounts never share state and Strict Mode's double run is harmless.
 *
 * The same hook drives the scales, which swing on time and not on scroll.
 */
export function useScrollHero() {
  const root = useRef<HTMLElement>(null);
  /** The introduction block. Focus inside it brings the sequence to rest. */
  const intro = useRef<HTMLDivElement>(null);
  /** The lockup. While it is on screen the header does not repeat the mark. */
  const lockup = useRef<HTMLDivElement>(null);
  /** The scales layer, when it has loaded. Only this element ever rotates. */
  const scales = useRef<HTMLImageElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const gates = HERO_GATES.map((q) => window.matchMedia(q));
    const reduced = window.matchMedia(REDUCED_MOTION);

    let mode: "none" | "armed" | "static" = "none";
    let armed = false;
    let target = 0;
    let shown = 0;
    let raf = 0;
    let last = 0;
    let heroVisible = true;
    let photoVisible = true;
    let amplitude = 0;
    let swingRaf = 0;
    const written = new Map<string, string>();

    const put = (name: string, value: string) => {
      if (written.get(name) === value) return;
      written.set(name, value);
      el.style.setProperty(name, value);
    };

    const render = (p: number) => {
      const logo = 1 - smooth(seq.logoOut, p);
      put("--logo", logo.toFixed(3));
      put("--logo-y", `${(-(1 - logo) * seq.logoLiftPx).toFixed(2)}px`);
      put("--cue", (1 - smooth(seq.cueOut, p)).toFixed(3));
      put("--iris", smooth(seq.iris, p).toFixed(4));
      const z = seq.zoom.from + (seq.zoom.to - seq.zoom.from) * smooth(seq.zoom.range, p);
      put("--zoom", z.toFixed(5));
      const champ = smooth(seq.champagne, p);
      put("--champ", champ.toFixed(4));
      put("--champ-core", (0.85 * smooth([0.6, 1], champ)).toFixed(3));
      seq.intro.forEach((range, i) => {
        const k = smooth(range, p);
        put(`--k${i + 1}`, k.toFixed(3));
      });
      el.dataset.phase = p < seq.iris[0] ? "identity" : p < seq.champagne[1] ? "statue" : "intro";
      // The four movements of the opening, for the marks at the foot of the stage.
      const stage =
        p < seq.iris[0] ? "identity" : p < seq.champagne[0] ? "statue" : p < seq.champagne[1] ? "dissolve" : "intro";
      if (el.dataset.stage !== stage) el.dataset.stage = stage;
      html.style.setProperty("--hdr-mark", smooth(seq.headerMarkIn, p).toFixed(3));
      const ink = p >= seq.headerInkDarkAt ? "dark" : "light";
      if (html.dataset.ink !== ink) html.dataset.ink = ink;
      amplitude =
        scalesMotion.amplitudeDeg * smooth(scalesMotion.easeIn, p) * (1 - smooth(scalesMotion.easeOut, p));
      syncSwing();
    };

    const measure = () => {
      const travel = el.offsetHeight - window.innerHeight;
      if (travel <= 0) return 0;
      return clamp01(-el.getBoundingClientRect().top / travel);
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(100, now - last || 16.667);
      last = now;
      shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667));
      if (Math.abs(target - shown) < 0.0005) shown = target;
      render(shown);
      if (shown !== target && heroVisible) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!armed || !heroVisible) return;
      target = measure();
      if (!raf && target !== shown) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    /* The scales: a pendulum about the hook, on time. */
    const swing = (now: number) => {
      swingRaf = 0;
      const node = scales.current;
      if (amplitude <= 0.001) {
        if (node) node.style.transform = "";
        return;
      }
      if (!node) {
        // The layers have not loaded yet. Keep waiting; nothing is drawn.
        swingRaf = requestAnimationFrame(swing);
        return;
      }
      const t = now / 1000;
      const angle =
        amplitude *
        (0.72 * Math.sin((TAU * t) / scalesMotion.periodSeconds) +
          0.28 * Math.sin((TAU * t) / scalesMotion.secondPeriodSeconds + 1.3));
      node.style.transform = `rotate(${angle.toFixed(4)}deg)`;
      swingRaf = requestAnimationFrame(swing);
    };

    function syncSwing() {
      const run =
        scalesMotion.enabled &&
        amplitude > 0.001 &&
        !reduced.matches &&
        !document.hidden &&
        (armed ? heroVisible : photoVisible);
      if (run && !swingRaf) swingRaf = requestAnimationFrame(swing);
      if (!run && swingRaf) {
        cancelAnimationFrame(swingRaf);
        swingRaf = 0;
      }
      if (!run && scales.current && amplitude <= 0.001) scales.current.style.transform = "";
    }

    const clearVars = () => {
      written.forEach((_, name) => el.style.removeProperty(name));
      written.clear();
      delete el.dataset.phase;
      delete el.dataset.stage;
      delete html.dataset.ink;
    };

    /* Static mode: the header reads the page from two observers. */
    let staticObservers: IntersectionObserver[] = [];
    const startStatic = () => {
      const headerStrip = { rootMargin: "0px 0px -92% 0px" };
      if (lockup.current) {
        const o = new IntersectionObserver(([e]) => {
          html.style.setProperty("--hdr-mark", e?.isIntersecting ? "0" : "1");
        }, { threshold: 0.2 });
        o.observe(lockup.current);
        staticObservers.push(o);
      }
      if (intro.current) {
        const o = new IntersectionObserver(([e]) => {
          if (e?.isIntersecting) html.dataset.ink = "dark";
          else delete html.dataset.ink;
        }, headerStrip);
        o.observe(intro.current);
        staticObservers.push(o);
      }
      amplitude = reduced.matches ? 0 : scalesMotion.amplitudeStaticDeg;
      syncSwing();
    };
    const stopStatic = () => {
      staticObservers.forEach((o) => o.disconnect());
      staticObservers = [];
    };

    /* Decided live, in both directions, from one function. */
    const decide = () => {
      const wantArmed = !window.__heroFailed && !gates.some((g) => g.matches);
      html.dataset.hero = wantArmed ? "armed" : "static";
      const next = wantArmed ? "armed" : "static";
      if (next === mode) return;
      mode = next;
      armed = wantArmed;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      stopStatic();
      if (armed) {
        target = shown = measure();
        render(shown);
      } else {
        clearVars();
        amplitude = 0;
        syncSwing();
        startStatic();
      }
    };

    const onScroll = () => kick();
    const onResize = () => {
      if (!armed) return;
      target = shown = measure();
      render(shown);
    };
    const onVisibility = () => {
      document.body.classList.toggle("paused", document.hidden);
      syncSwing();
    };
    const onFocusIn = () => {
      if (!armed) return;
      const travel = el.offsetHeight - window.innerHeight;
      if (shown >= seq.intro[3]![1] || travel <= 0) return;
      const top = window.scrollY + el.getBoundingClientRect().top;
      window.scrollTo({ top: top + travel * seq.restAt, behavior: "auto" });
    };

    const heroIO = new IntersectionObserver(([e]) => {
      heroVisible = !!e?.isIntersecting;
      if (heroVisible) kick();
      else if (armed) {
        // The sequence has left the window, perhaps in one jump (the End key,
        // a restored scroll position, a link down the page). Settle it at
        // once where it now stands, so that nothing the header reads from it
        // is left part-way.
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        target = measure();
        shown = target;
        render(shown);
      }
      syncSwing();
    });
    heroIO.observe(el);
    const photoIO = new IntersectionObserver(([e]) => {
      photoVisible = !!e?.isIntersecting;
      syncSwing();
    });
    if (photo.current) photoIO.observe(photo.current);

    const introEl = intro.current;
    gates.forEach((g) => g.addEventListener("change", decide));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    introEl?.addEventListener("focusin", onFocusIn);

    decide();
    window.__heroReady = true;
    el.dataset.ready = "true";

    return () => {
      gates.forEach((g) => g.removeEventListener("change", decide));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      introEl?.removeEventListener("focusin", onFocusIn);
      heroIO.disconnect();
      photoIO.disconnect();
      stopStatic();
      if (raf) cancelAnimationFrame(raf);
      if (swingRaf) cancelAnimationFrame(swingRaf);
      clearVars();
      html.style.removeProperty("--hdr-mark");
      delete el.dataset.ready;
    };
  }, []);

  return { root, intro, lockup, scales, photo };
}
