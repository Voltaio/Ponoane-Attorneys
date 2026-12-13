/**
 * The firm's identity for the header: the approved PONOANE wordmark, alone.
 *
 * It is not redrawn and not reset in a typeface. It is the lettering of the
 * approved logo itself (public/brand/ponoane-wordmark-mask.png is the wordmark
 * of public/brand/ponoane-logo.jpg with its navy ground made transparent),
 * shown through a mask so that it takes the current ink colour: ivory over
 * navy, navy over ivory and champagne. The whole logo, with the monogram and
 * the descriptor, opens the homepage and closes every page in the footer.
 */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <span className="brand-wordmark" aria-hidden="true" />
    </span>
  );
}
