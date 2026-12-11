import { firm } from "@/content/firm";
import { ArrowLink } from "@/components/ui/Button";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";

/**
 * The firm's achievements, on navy under the one dark photograph of the
 * campaign. The homepage shows six and links to the rest; About shows all
 * nine, as the company profile lists them.
 */
export function TrackRecord({
  eyebrow,
  headline,
  line,
  limit,
  link,
  id = "record",
}: {
  eyebrow: string;
  headline: string;
  line?: string;
  limit?: number;
  link?: { label: string; href: string };
  id?: string;
}) {
  const items = limit ? firm.achievements.items.slice(0, limit) : firm.achievements.items;
  return (
    <section data-ground="navy" id={id} aria-labelledby={`${id}-heading`} className="overflow-hidden">
      <div className="relative h-[clamp(15rem,36vw,25rem)]">
        <Plate id="nocturne" fill scrim="fade" reveal={false} sizes="100vw" />
      </div>
      <div className="wrap relative -mt-[clamp(4rem,9vw,7rem)] pb-[clamp(4.5rem,9vw,8rem)]">
        <SectionHead eyebrow={eyebrow} title={headline} id={`${id}-heading`} measure="17ch">
          {line ? <p className="text-quiet">{line}</p> : null}
        </SectionHead>

        <ul className="cells mt-[clamp(3rem,6vw,5rem)]" data-cols="3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 70}>
              <h3 className="display display-sm">{item.title}</h3>
              <p className="small text-quiet mt-3 max-w-[42ch]">{item.body}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="rule-top mt-2 grid gap-3 pt-7 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] md:gap-10">
          <p className="eyebrow" data-rule="none">
            {firm.standing.heading}
          </p>
          <p className="small max-w-[72ch]">{firm.standing.body}</p>
        </Reveal>

        {link ? (
          <div className="mt-8">
            <ArrowLink href={link.href}>{link.label}</ArrowLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
