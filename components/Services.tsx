import { Cctv, Droplets, SatelliteDish, Snowflake, Zap, type LucideIcon } from "lucide-react";
import { services, type ServiceIcon } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const icons: Record<ServiceIcon, LucideIcon> = {
  snowflake: Snowflake,
  droplets: Droplets,
  cctv: Cctv,
  satellite: SatelliteDish,
  zap: Zap,
};

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle
        eyebrow="บริการของเรา"
        title="ครบทุกงานระบบในบ้าน"
        aside="บริการด้วยทีมช่างมืออาชีพ วางใจได้ทั้งคุณภาพและราคา"
      />
      <ul className="border-t border-white/10">
        {services.map(({ title, detail, icon }, i) => {
          const Icon = icons[icon];
          return (
            <Reveal
              as="li"
              key={title}
              delay={i * 80}
              className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03] sm:grid-cols-[6rem_1fr_1fr_auto] sm:py-8"
            >
              <span className="text-sm tracking-[0.2em] text-white/40 transition group-hover:text-ember-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold sm:text-3xl">{title}</h3>
              <p className="hidden font-light text-white/60 sm:block">{detail}</p>
              <span className="inline-flex size-12 items-center justify-center rounded-full ring-1 ring-white/15 transition group-hover:bg-ember-500 group-hover:ring-ember-500">
                <Icon className="size-5" aria-hidden />
              </span>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
