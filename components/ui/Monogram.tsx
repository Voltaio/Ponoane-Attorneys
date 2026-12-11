/**
 * The monogram, as the five vector paths taken unchanged from the SVG the
 * firm supplied. It is not redrawn. It takes the current text colour.
 */
export function Monogram({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox="38 26 120 168"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d="M 41 28 L 75.5 28 L 75.5 115.4 L 60 115.4 L 60 39.5 C 60 33 55 30.8 41 30.8 Z" />
      <path d="M 60 122.6 L 75.5 122.6 L 75.5 178 C 75.5 186.5 81 189.2 94.5 189.2 L 94.5 192 L 41 192 L 41 189.2 C 54.5 189.2 60 186.5 60 178 Z" />
      <path d="M 50 28.5 L 53.6 28.5 L 53.6 115.4 L 50 115.4 Z" />
      <path d="M 50 122.6 L 53.6 122.6 L 53.6 191.5 L 50 191.5 Z" />
      <path d="M 72 28 L 106 28 C 136 28 154 46.5 154 73.5 C 154 101 135.5 120.8 103 120.8 L 42 120.8 L 42 117.2 L 102 117.2 C 125.5 117.2 136.5 98.5 136.5 73.5 C 136.5 47.5 124.5 31.6 102 31.6 L 72 31.6 Z" />
    </svg>
  );
}
