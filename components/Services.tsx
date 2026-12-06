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

// Each service gets one of the shop's colours as its neon accent.
const accents = [
  "from-volt-500 to-volt-300 shadow-[0_0_30px_rgb(0_110_255/0.6)]",
  "from-orchid-500 to-orchid-400 shadow-[0_0_30px_rgb(187_30_140/0.6)]",
  "from-ember-500 to-ember-400 shadow-[0_0_30px_rgb(238_93_56/0.6)]",
  "from-gold-400 to-ember-400 shadow-[0_0_30px_rgb(255_196_88/0.5)]",
  "from-volt-500 to-orchid-500 shadow-[0_0_30px_rgb(0_110_255/0.6)]",
];

// Bento layout: first card is 2x2, the other four fill the 2x2 beside it.
const spans = ["lg:col-span-2 lg:row-span-2", "", "", "", ""];

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle
        label="02 / Services"
        title="บริการของเรา"
        aside="บริการด้วยทีมช่างมืออาชีพ วางใจได้ทั้งคุณภาพและราคา"
      />
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[13rem] lg:grid-cols-4">
        {services.map(({ title, detail, icon }, i) => {
          const Icon = icons[icon];
          const big = i === 0;
          return (
            <Reveal as="li" key={title} delay={i * 80} className={spans[i]}>
              <div className="neon-card spotlight flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span
                    className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-br text-white ${accents[i]} ${
                      big ? "size-16" : "size-12"
                    }`}
                  >
                    <Icon className={big ? "size-8" : "size-6"} aria-hidden />
                  </span>
                  <span className="label-mono text-white/30!">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <h3 className={`font-bold ${big ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}`}>{title}</h3>
                  <p className={`mt-2 font-light text-white/60 ${big ? "text-base sm:text-lg" : "text-sm"}`}>
                    {detail}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
