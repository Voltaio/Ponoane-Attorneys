import type { Service } from "@/content/services";
import { DraftNote, Fill } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** Who the service is for, and what the firm will need. Shared content, placed differently by each page. */
export function WhoFor({ service, ground }: { service: Service; ground: "ivory" | "stone" | "navy" }) {
  return (
    <section data-ground={ground} className="section" aria-labelledby="who-for">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-20">
        <Reveal>
          <p className="label">Who it is for</p>
          <h2 id="who-for" className="display display-md mt-6 max-w-[16ch]">
            People we do this work for
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul>
            {service.whoFor.map((line) => (
              <li key={line} className="border-t border-current/25 py-5 text-lg last:border-b">
                {line}
              </li>
            ))}
          </ul>
          <h3 className="label mt-14">What we will need from you</h3>
          <p className="mt-4 max-w-[52ch]">
            <Fill value={service.needs} block />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Questions clients ask. The questions are proposed; every answer is the firm's to give. */
export function Questions({ service, ground }: { service: Service; ground: "ivory" | "stone" | "navy" }) {
  return (
    <section data-ground={ground} className="section" aria-labelledby="questions">
      <div className="wrap">
        <Reveal>
          <p className="label">Questions clients ask</p>
          <h2 id="questions" className="display display-lg mt-6 max-w-[16ch]">
            Asked often, answered plainly.
          </h2>
        </Reveal>
        <dl className="mt-14 max-w-[58rem]">
          {service.questions.map((q) => (
            <Reveal key={q.question} className="grid gap-4 border-t border-current/25 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
              <dt className="display display-sm">{q.question}</dt>
              <dd>
                <Fill value={q.answer} block />
              </dd>
            </Reveal>
          ))}
        </dl>
        <div className="mt-10">
          <DraftNote>Draft copy and proposed questions, for the firm&rsquo;s review. Nothing on this page is legal advice</DraftNote>
        </div>
      </div>
    </section>
  );
}

export function ServiceJsonLd({ service }: { service: Service }) {
  return (
    <JsonLd
      data={breadcrumbJsonLd([
        { name: "Expertise", path: "/expertise" },
        { name: service.name, path: `/expertise/${service.slug}` },
      ])}
    />
  );
}
