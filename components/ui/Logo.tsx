/**
 * The firm's approved logo: public/brand/ponoane-logo.jpg is the file the firm
 * supplied on 13 December 2026, byte for byte. It is never redrawn, recoloured
 * or recompressed. Its own ground is the site's navy (it measures #182943
 * against the palette's #172943), so it sits on navy without a visible edge.
 *
 * A place that needs only part of the file, or needs it without its empty navy
 * margin, shows the whole file through a window. The window only decides what
 * is in view: proportions, spacing and every pixel inside it are the file's.
 */
export const LOGO = { src: "/brand/ponoane-logo.jpg", width: 1280, height: 604 } as const;

/** Windows onto the file, in its own pixels. */
export const LOGO_WINDOWS = {
  /** The whole artwork: monogram, PONOANE and the descriptor, without the margin. */
  lockup: { x: 176, y: 78, w: 928, h: 450 },
  /** The monogram alone. */
  monogram: { x: 571, y: 78, w: 141, h: 162 },
} as const;

type Window = (typeof LOGO_WINDOWS)[keyof typeof LOGO_WINDOWS];

export function LogoWindow({
  window: { x, y, w, h },
  alt = "",
  className = "",
}: {
  window: Window;
  alt?: string;
  className?: string;
}) {
  return (
    <span
      className={`logo-window ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- served as supplied, never resized or re-encoded */}
      <img
        src={LOGO.src}
        alt=""
        width={LOGO.width}
        height={LOGO.height}
        decoding="async"
        style={{
          width: `${(LOGO.width / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </span>
  );
}
