import { Phone, Zap } from "lucide-react";
import { brands, services, shop } from "@/data/site";
import CircuitLines from "./CircuitLines";
import SparkField from "./SparkField";

const stats = [
  { value: String(brands.length), label: "แบรนด์แอร์ชั้นนำ" },
  { value: String(services.length), label: "งานบริการครบวงจร" },
  { value: "ชุมพร", label: "ร้านช่างในพื้นที่" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      {/* Moving perspective grid floor */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-30 h-1/2 [perspective:400px]">
        <div className="absolute inset-x-[-50%] bottom-0 h-[220%] origin-bottom animate-grid [transform:rotateX(72deg)] bg-[linear-gradient(rgb(0_110_255/0.35)_1px,transparent_1px),linear-gradient(90deg,rgb(0_110_255/0.35)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_top,black_10%,transparent_80%)]" />
      </div>

      {/* Colour glows */}
      <div aria-hidden className="absolute -top-40 left-1/2 -z-20 size-[50rem] -translate-x-1/2 rounded-full bg-volt-500/25 blur-[140px]" />
      <div aria-hidden className="absolute top-1/3 -right-40 -z-20 size-[30rem] rounded-full bg-orchid-500/25 blur-[120px]" />
      <div aria-hidden className="absolute bottom-0 -left-40 -z-20 size-[26rem] rounded-full bg-ember-500/20 blur-[120px]" />

      <CircuitLines className="absolute inset-0 -z-10 h-full w-full opacity-70" />
      <SparkField className="absolute inset-0 -z-10 h-full w-full" />

      <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-4 py-2 ring-1 ring-white/10 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt-400" />
            <span className="relative inline-flex size-2 rounded-full bg-volt-400" />
          </span>
          <span className="label-mono">KKT Electronic World · Chumphon</span>
        </p>

        <h1 className="mx-auto mt-8 max-w-5xl text-[2.7rem] leading-[1.1] font-bold tracking-tight sm:text-7xl lg:text-8xl">
          ช่างไฟฟ้า แอร์ กล้อง
          <br />
          <span className="text-neon">ครบ จบ ในที่เดียว</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base font-light text-white/65 sm:text-lg">{shop.description}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`tel:${shop.phone}`} className="btn-neon">
            <Phone className="size-4" aria-hidden />
            โทรเลย {shop.phoneDisplay}
          </a>
          <a href="#services" className="btn-ghost">
            <Zap className="size-4 text-gold-400" aria-hidden />
            ดูบริการ
          </a>
        </div>

        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-white/10 rounded-2xl bg-white/[0.03] py-5 ring-1 ring-white/10 backdrop-blur">
          {stats.map((s) => (
            <div key={s.label} className="px-2">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-neon font-mono text-3xl font-medium sm:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-xs text-white/55 sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
