import type { Block } from "@/content/services";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The parts a practice page is built from. Each field has its own: a ladder
 * of courts, the stages of a matter, two audiences side by side, a list of
 * places. All of them are ruled lists; none is a box.
 */
export function PracticeBlock({ block }: { block: Block }) {
  return (
    <section className="mt-[clamp(3.5rem,6vw,5rem)]">
      <h2 className="display display-md max-w-[22ch]">{block.heading}</h2>
      {"intro" in block && block.intro ? <p className="text-quiet mt-4 max-w-[56ch]">{block.intro}</p> : null}
      <Body block={block} />
    </section>
  );
}

function Body({ block }: { block: Block }) {
  switch (block.kind) {
    case "ladder":
      return (
        <ol className="ladder mt-8">
          {block.rows.map((row, i) => (
            <Reveal as="li" key={row.title} delay={i * 70}>
              <h3 className="display display-sm">{row.title}</h3>
              <p className="small text-quiet">{row.note}</p>
            </Reveal>
          ))}
        </ol>
      );
    case "steps":
      return (
        <ol className="steps mt-8">
          {block.rows.map((row, i) => (
            <Reveal as="li" key={row.title} delay={Math.min(i, 3) * 60}>
              <h3 className="display display-xs">{row.title}</h3>
              <p className="small text-quiet">{row.note}</p>
            </Reveal>
          ))}
        </ol>
      );
    case "cells":
      return (
        <ul className="cells mt-8" data-cols={block.rows.length === 3 ? "3" : "2"}>
          {block.rows.map((row, i) => (
            <Reveal as="li" key={row.title} delay={(i % 3) * 70}>
              <h3 className="display display-sm">{row.title}</h3>
              <p className="small text-quiet mt-3 max-w-[44ch]">{row.note}</p>
            </Reveal>
          ))}
        </ul>
      );
    case "split":
      return (
        <div className="cells mt-8" data-cols="2">
          {block.sides.map((side, i) => (
            <Reveal key={side.heading} delay={i * 90}>
              <h3 className="display display-sm">{side.heading}</h3>
              <p className="small text-quiet mt-3 max-w-[44ch]">{side.intro}</p>
              <ul className="ticks small mt-5">
                {side.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      );
    case "names":
      return (
        <ul className="rows mt-8 grid sm:grid-cols-2 sm:gap-x-10 sm:[&>li:nth-last-child(2):nth-child(odd)]:border-b sm:[&>li:nth-last-child(2):nth-child(odd)]:border-[var(--hairline)]">
          {block.names.map((name, i) => (
            <Reveal as="li" key={name} delay={(i % 2) * 70} className="display display-xs py-4">
              {name}
            </Reveal>
          ))}
        </ul>
      );
  }
}
