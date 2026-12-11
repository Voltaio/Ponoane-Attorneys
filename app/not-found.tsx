import type { Metadata } from "next";
import { Beam } from "@/components/ui/Beam";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <div data-ground="navy" data-top="dark" className="grid min-h-svh place-items-center">
      <div className="wrap py-32 text-center">
        <p className="label">404</p>
        <h1 className="display display-xl mx-auto mt-6 max-w-[12ch]">Nothing rests at this address.</h1>
        <Beam className="mx-auto mt-12 max-w-[26rem]" />
        <p className="mx-auto mt-10 max-w-[40ch]">The page may have moved, or the address may be mistyped.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
          <ButtonLink href="/" tone="on-navy">
            Return home
          </ButtonLink>
          <ArrowLink href="/expertise">Our expertise</ArrowLink>
        </div>
      </div>
    </div>
  );
}
