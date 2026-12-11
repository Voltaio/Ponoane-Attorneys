import { Monogram } from "./Monogram";

/**
 * The firm's identity for the header: the approved monogram beside the
 * approved PONOANE wordmark.
 *
 * Neither is redrawn. The monogram is the vector the firm supplied. The
 * wordmark is the lettering of the approved lockup itself
 * (public/brand/ponoane-wordmark-mask.png is that file's wordmark with the
 * navy background made transparent), shown through a mask so that it takes
 * the current ink colour: ivory over navy, navy over ivory. The stacked
 * lockup is too small to read at header height, so the two sit side by side.
 */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`brand ${className}`}>
      <Monogram className="brand-monogram" />
      <span className="brand-wordmark" aria-hidden="true" />
    </span>
  );
}
