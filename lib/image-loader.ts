/**
 * next/image loader for the static export. Every width a page asks for maps
 * to a pre-sized WebP copy under /_img/, which scripts/optimise-images.mjs
 * makes from the original in public/ after the build. The originals are never
 * changed. Images from other hosts are passed through untouched.
 */
type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  if (!src.startsWith("/")) return src;
  const name = src
    .replace(/^\/+/, "")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/gi, "-");
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/_img/${name}-${width}w-q${quality ?? 75}.webp`;
}
