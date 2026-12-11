"use client";

import * as m from "motion/react-m";

const settle = [0.22, 1, 0.36, 1] as const;

/**
 * A headline that rises into place word by word from behind its own baseline.
 * The sentence is split once, in a pure function, so the server and the
 * browser produce the same markup. Screen readers get the whole sentence; the
 * split copy is hidden from them.
 */
export function RevealText({
  text,
  as = "h2",
  className,
  id,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  id?: string;
  delay?: number;
}) {
  const Tag = m[as];
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.045, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="reveal-word">
            <m.span
              className="reveal-word-inner"
              variants={{
                hidden: { y: "105%" },
                shown: { y: "0%", transition: { duration: 0.9, ease: settle } },
              }}
            >
              {word}
            </m.span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
