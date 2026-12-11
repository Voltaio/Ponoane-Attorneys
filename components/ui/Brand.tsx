/**
 * The firm's identity for the header: the approved PONOANE wordmark, alone.
 *
 * It is not redrawn and not reset in a typeface. It is the lettering of the
 * approved lockup itself (public/brand/ponoane-wordmark-mask.png is that
 * file's wordmark with the navy background made transparent), shown through a
 * mask so that it takes the current ink colour: ivory over navy, navy over
 * ivory and champagne. The full lockup, with the monogram and the descriptor,
 * opens the homepage and closes every page in the footer.
 */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <span className="brand-wordmark" aria-hidden="true" />
    </span>
  );
}
