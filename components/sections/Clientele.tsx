import { firm } from "@/content/firm";
import { site } from "@/content/site";
import { ArrowLink } from "@/components/ui/Button";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/**
 * Who the firm acts for. The names are the company profile's, and are shown
 * only while site.features.clientNames is on; with it off, the kinds of
 * client are listed instead. No client's referee or contact person is ever shown.
 */
export function Clientele({ eyebrow, link, id = "clients" }: { eyebrow: string; link?: { label: string; href: string }; id?: string }) {
  const { clients } = firm;
  const names = site.features.clientNames ? clients.named : clients.kinds;
  return (
    <section data-ground="ivory" id={id} aria-labelledby={`${id}-heading`} className="section">
      <div className="wrap grid gap-[clamp(2.5rem,6vw,5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <RevealText id={`${id}-heading`} className="display display-lg mt-6" text={clients.heading} measure="15ch" />
          <Reveal delay={140}>
            <p className="text-quiet mt-6 max-w-[44ch]">{clients.intro}</p>
          </Reveal>
          <div className="mt-10 max-w-[26rem]">
            <Plate id="boardroom" ratio="1 / 1" sizes="(min-width: 64rem) 26rem, 100vw" />
          </div>
        </div>
        <div className="md:pt-[3.25rem]">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {names.map((name, i) => (
              <Reveal as="li" key={name} delay={(i % 2) * 70} className="rule-top py-5 text-[0.9375rem] leading-snug">
                {name}
              </Reveal>
            ))}
            {site.features.clientNames ? (
              <Reveal as="li" className="rule-top py-5 text-[0.9375rem] leading-snug">
                Trade unions
              </Reveal>
            ) : null}
          </ul>
          <div className="rule-top pt-6">
            <p className="caption max-w-[48ch]">{clients.note}</p>
            {link ? (
              <div className="mt-4">
                <ArrowLink href={link.href}>{link.label}</ArrowLink>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
