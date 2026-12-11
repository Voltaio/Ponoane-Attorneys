import type { MDXComponents } from "mdx/types";
import { Placeholder } from "@/components/ui/Placeholder";

/** Components available inside every Insights article without importing them. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { Placeholder, ...components };
}
