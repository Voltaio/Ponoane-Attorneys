import { firm } from "@/content/firm";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Four figures the company profile states, set as plain text in one ruled
 * row. They do not count up or animate: they are facts, shown as facts.
 */
export function FactsLedger({ className = "" }: { className?: string }) {
  return (
    <dl className={`ledger ${className}`}>
      {firm.figures.map((item, i) => (
        <Reveal key={item.label} delay={i * 70}>
          <dt className="text-[0.8125rem] font-medium text-quiet">{item.label}</dt>
          <dd className="ledger-figure mt-4">{item.figure}</dd>
          <dd className="small text-quiet mt-3 max-w-[26ch]">{item.note}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
