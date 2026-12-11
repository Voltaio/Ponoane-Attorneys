import { home } from "@/content/home";
import { Beam } from "@/components/ui/Beam";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";

/** The closing call to action, shared by every page. One centred column on navy. */
export function ClosingCall({ headline = home.closing.headline }: { headline?: string }) {
  const { closing } = home;
  return (
    <section data-ground="navy" aria-labelledby="closing-heading" className="border-t border-ivory/15">
      <div className="wrap py-[clamp(7rem,16vw,13rem)] text-center">
        <RevealText id="closing-heading" className="display display-xl mx-auto max-w-[12ch]" text={headline} />
        <Reveal delay={0.25}>
          <p className="mx-auto mt-8 max-w-[40ch] text-lg">{closing.line}</p>
          <div className="mt-10">
            <ButtonLink href={closing.button.href} tone="on-navy">
              {closing.button.label}
            </ButtonLink>
          </div>
        </Reveal>
        <Beam draw className="mx-auto mt-16 max-w-[34rem]" />
        <p className="text-quiet mx-auto mt-8 max-w-[52ch] text-sm">{closing.notice}</p>
      </div>
    </section>
  );
}
