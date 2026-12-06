import Image from "next/image";
import { Phone, ShieldCheck, BadgeCheck, Wrench } from "lucide-react";
import { shop } from "@/data/site";

const highlights = [
  { icon: Wrench, label: "ทีมช่างมืออาชีพ" },
  { icon: BadgeCheck, label: "แบรนด์ชั้นนำ" },
  { icon: ShieldCheck, label: "วางใจได้ทั้งคุณภาพและราคา" },
];

export default function Hero() {
  return (
    <section className="panel isolate min-h-[28rem] bg-neutral-950 p-0! text-white">
      <Image
        src="/images/hero.webp"
        alt=""
        fill
        preload
        sizes="(min-width: 1280px) 1200px, 100vw"
        className="-z-20 scale-105 object-cover blur-[2px]"
      />
      {/* Brand-colour wash over the photo so the text stays readable. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-orchid-700/85 via-ember-700/45 to-transparent" />
      <div className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-gold-400/30 blur-3xl" />

      <div className="relative flex flex-col gap-6 px-6 py-16 sm:px-12 sm:py-24 lg:max-w-3xl">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/30 backdrop-blur">
          <span className="text-gold-300">By:</span> {shop.byline}
        </span>

        <h1 className="text-4xl font-bold leading-tight drop-shadow-lg sm:text-6xl">
          ⚡ {shop.name.replace("ร้าน ", "")}
          <span className="block bg-gradient-to-r from-gold-300 via-gold-400 to-ember-300 bg-clip-text text-transparent">
            บริการครบ จบในที่เดียว
          </span>
        </h1>

        <p className="max-w-xl text-lg font-light text-white/90">{shop.description}</p>

        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${shop.phone}`}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-neutral-800 to-neutral-950 px-7 py-3.5 font-bold shadow-[0_10px_30px_-5px_rgb(0_0_0/0.6)] ring-1 ring-white/20 transition hover:-translate-y-0.5"
          >
            <Phone className="size-5 transition group-hover:rotate-12" aria-hidden />
            โทรเลย {shop.phoneDisplay}
          </a>
          <a
            href="#works"
            className="inline-flex items-center rounded-full bg-white/15 px-7 py-3.5 font-medium ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25"
          >
            ดูผลงาน
          </a>
        </div>

        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon className="size-4 text-gold-300" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
