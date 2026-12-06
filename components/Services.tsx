import { Cctv, Droplets, SatelliteDish, Snowflake, Zap, type LucideIcon } from "lucide-react";
import { services, type ServiceIcon } from "@/data/site";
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
    <section id="services" className="panel bg-gradient-to-br from-volt-400 via-volt-500 to-volt-700 text-white">
      <SectionTitle emoji="🛠️" title="บริการของเรา" />
      <ul className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {services.map(({ title, detail, icon }) => {
          const Icon = icons[icon];
          return (
            <li
              key={title}
              className="card-lift rounded-2xl bg-white/10 p-5 ring-1 ring-white/25 backdrop-blur-sm"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 text-volt-700 shadow-lg">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm font-light text-white/85">{detail}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
