import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Brands() {
  return (
    <section id="brands" className="relative scroll-mt-24 py-24 sm:py-32">
      {/* Endless ticker of brand names */}
      <div className="relative mb-20 overflow-hidden border-y border-white/10 bg-white/[0.02] py-5 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              aria-hidden={i >= brands.length}
              className="flex items-center gap-12 text-2xl font-bold whitespace-nowrap text-white/25 sm:text-4xl"
            >
              {b.name.toUpperCase()}
              <span className="size-2 rounded-full bg-volt-500 shadow-[0_0_12px_var(--color-volt-500)]" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          label="01 / Brands"
          title="แอร์แบรนด์ชั้นนำ พร้อมติดตั้ง"
          aside="กดที่แบรนด์เพื่อดูรุ่นและราคาบน Facebook"
        />
        <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <Reveal as="li" key={brand.name} delay={(i % 4) * 80}>
              <a
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-card spotlight group block p-2"
              >
                <div className="duotone relative aspect-square rounded-xl">
                  <Image
                    src={brand.image}
                    alt={`แอร์ ${brand.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="rounded-xl object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-2 pt-4 pb-2">
                  <div>
                    <p className="label-mono text-[10px]!">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-1 font-bold">{brand.name}</p>
                  </div>
                  <ArrowUpRight
                    className="size-5 text-white/40 transition group-hover:rotate-45 group-hover:text-white"
                    aria-hidden
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
