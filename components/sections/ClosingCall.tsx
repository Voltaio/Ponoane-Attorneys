import { home } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { EmailLink, TelephoneLink } from "@/components/ui/ContactLines";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/** The closing call to make contact, shared by every page but Contact itself. */
export function ClosingCall({ headline = home.closing.headline }: { headline?: string }) {
  const { closing } = home;
  return (
    <section data-ground="stone" aria-labelledby="closing-heading" className="section">
      <div className="wrap grid items-center gap-[clamp(2.5rem,6vw,5.5rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Plate id="contactDesk" ratio="4 / 3" sizes="(min-width: 64rem) 34rem, 100vw" />
        <div>
          <p className="eyebrow">{closing.eyebrow}</p>
          <RevealText id="closing-heading" className="display display-xl mt-6" text={headline} measure="12ch" />
          <Reveal delay={140}>
            <p className="mt-6 max-w-[44ch]">{closing.line}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href={closing.button.href} tone="on-stone">
                {closing.button.label}
              </ButtonLink>
              <p className="small">
                Tel <TelephoneLink />
              </p>
            </div>
            <p className="small mt-3">
              <EmailLink />
            </p>
            <p className="small text-quiet rule-top mt-9 max-w-[54ch] pt-6">{closing.notice}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
