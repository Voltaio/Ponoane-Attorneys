import Link from "next/link";
import { services, type Service } from "@/content/services";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/motion/Reveal";

/** One field of practice: its photograph, its name, what it is and where the work is done. The whole card is the link. */
export function PracticeCard({ service, sizes }: { service: Service; sizes?: string }) {
  const id = `practice-${service.slug}`;
  return (
    <Link href={`/services/${service.slug}`} className="practice-card" aria-labelledby={id}>
      <Plate id={service.plate} ratio="16 / 10" sizes={sizes ?? "(min-width: 80rem) 37rem, (min-width: 45rem) 50vw, 100vw"} />
      <h3 id={id} className="display display-md mt-6">
        {service.name}
      </h3>
      <p className="small text-quiet mt-3 max-w-[48ch] pb-6">{service.summary}</p>
      <div className="practice-card-foot">
        <span className="text-[0.8125rem] text-quiet">{service.forums.join(" · ")}</span>
        <span className="inline-flex flex-none items-center gap-2 text-[0.8125rem] font-medium">
          Read the brief
          <span className="arrow" aria-hidden="true">
            &#8599;
          </span>
        </span>
      </div>
    </Link>
  );
}

/** The eight fields of practice, two to a row. */
export function PracticeGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`practice-grid ${className}`}>
      {services.map((service, i) => (
        <Reveal as="li" key={service.slug} delay={(i % 2) * 90}>
          <PracticeCard service={service} />
        </Reveal>
      ))}
    </ul>
  );
}
