"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

const settle = [0.22, 1, 0.36, 1] as const;

/**
 * The site's one entrance: content rises 14px and fades in, once, when it
 * enters the viewport. Under reduced motion it is simply shown.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: settle, delay }}
    >
      {children}
    </Tag>
  );
}

/** Children rise in sequence, 70ms apart. The stagger lives on the parent, so no delay is left on the children. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07 } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: 14 },
        shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: settle } },
      }}
    >
      {children}
    </Tag>
  );
}

/** An image or panel revealed by a straight upward wipe with a slight settle in scale. */
export function Wipe({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      style={{ overflow: "hidden" }}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      <m.div
        style={{ height: "100%" }}
        initial={{ scale: 1.04 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.1, ease: settle }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
