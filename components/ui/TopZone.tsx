/**
 * Marks the strip at the top of a page over which the header stays
 * transparent, and says whether that strip is dark or light so the header can
 * choose its ink. Once the strip has scrolled away the header turns solid, so
 * it never sits unbacked over the content. The parent must be `relative`.
 *
 * Pages that open with PageHero or the homepage sequence do not need this:
 * those components mark their own top.
 */
export function TopZone({ tone, short = false }: { tone: "light" | "dark"; /** For pages whose content starts directly under the header. */ short?: boolean }) {
  return <div data-top={tone} data-short={short ? "true" : undefined} aria-hidden="true" className="top-zone" />;
}
