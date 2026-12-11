/**
 * The homepage opening sequence: navy and the approved lockup, the statue,
 * the champagne dissolve and the firm's introduction. Progress runs from 0 at
 * the top of the page to 1 where the stage releases. Every number is a
 * starting point that the flick test may move.
 */
export type Range = readonly [start: number, end: number];

export const heroSequence = {
  /** Height of the pinned region in viewport heights. Travel is this minus 100. */
  heightVh: 520,
  logoOut: [0.06, 0.14] as Range,
  logoLiftPx: 16,
  cueOut: [0.02, 0.08] as Range,
  headerMarkIn: [0.14, 0.2] as Range,
  iris: [0.13, 0.27] as Range,
  zoom: { range: [0.12, 0.5] as Range, from: 1.045, to: 1 },
  champagne: [0.5, 0.68] as Range,
  headerInkDarkAt: 0.6,
  intro: [
    [0.7, 0.75],
    [0.72, 0.8],
    [0.77, 0.84],
    [0.81, 0.88],
  ] as readonly Range[],
  introRisePx: 14,
  /** Where keyboard focus on the introduction brings the page to. */
  restAt: 0.92,
} as const;

/**
 * The scales. Only the scales layer moves; the photograph beneath is the
 * untouched original. Set enabled to false to show the still original only.
 */
export const scalesMotion = {
  enabled: true,
  /** The hook inside the statue's fist, as a fraction of the image. */
  pivot: { x: 0.4913, y: 0.1901 },
  /**
   * Degrees each way on the scroll sequence. The approved starting range was
   * 0.8 to 1.2. It is held at 0.5 for now: at 1.0 the current layers show a
   * faint fringe beside the left chain, and the approved order of retreat is
   * to reduce the swing before realism is compromised. Raise it only after
   * the layers have been finished by hand and approved.
   */
  amplitudeDeg: 0.5,
  /** Degrees each way on the static phone hero. */
  amplitudeStaticDeg: 0.5,
  periodSeconds: 5.6,
  secondPeriodSeconds: 8.9,
  easeIn: [0.13, 0.27] as Range,
  easeOut: [0.5, 0.6] as Range,
} as const;

export const statue = {
  src: "/media/statue.jpg",
  width: 1376,
  height: 768,
  alt: "A marble statue of Justice in a stone hall, holding a pair of brass scales level in her raised hand.",
  patchSrc: "/media/scales-patch.png",
  cutoutSrc: "/media/scales-cutout.png",
} as const;
