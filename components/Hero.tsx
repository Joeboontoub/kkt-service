import { Phone } from "lucide-react";
import { brands, shop } from "@/data/site";
import Showroom from "./Showroom";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-36 sm:pt-48">
      {/* Showroom ceiling: rows of light panels that get smaller and dimmer
          towards the back, which reads as depth. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-16 -z-10 flex animate-flicker flex-col items-center gap-5 sm:top-20 sm:gap-7"
      >
        {[
          { count: 4, w: "w-[14%]", o: "opacity-70" },
          { count: 5, w: "w-[9%]", o: "opacity-45" },
          { count: 6, w: "w-[6%]", o: "opacity-25" },
        ].map((row, r) => (
          <div key={r} className={`flex w-full justify-center gap-[5%] ${row.o}`}>
            {Array.from({ length: row.count }).map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full bg-white shadow-[0_0_24px_6px_rgb(255_255_255/0.45)] ${row.w}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Ambient light: warm glow from the shop's orange, cool fill from navy. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(255_255_255/0.12),transparent),radial-gradient(40%_40%_at_85%_30%,rgb(238_93_56/0.25),transparent),linear-gradient(to_bottom,var(--color-navy-700),var(--color-navy-900)_70%)]"
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_22rem] lg:items-end">
        <div>
          <p className="eyebrow">ร้าน KKT งานไฟฟ้า · ชุมพร</p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.1] font-bold tracking-tight sm:text-7xl">
            แอร์ {brands.length} แบรนด์
            <br />
            ติดตั้งโดย<span className="text-ember-500">มืออาชีพ</span>
          </h1>
        </div>
        <div className="space-y-6">
          <p className="font-light text-white/70">{shop.description}</p>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${shop.phone}`} className="btn-primary">
              <Phone className="size-4" aria-hidden />
              โทรเลย
            </a>
            <a href="#works" className="btn-ghost">
              ดูผลงาน
            </a>
          </div>
        </div>
      </div>

      {/* The lineup, standing on a glossy floor with a faint perspective grid. */}
      <div id="showroom" className="relative mt-14 scroll-mt-24 sm:mt-20">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[45%] [perspective:500px]"
        >
          <div className="absolute inset-x-[-30%] bottom-0 h-[200%] origin-bottom [transform:rotateX(70deg)] bg-[linear-gradient(rgb(238_93_56/0.18)_1px,transparent_1px),linear-gradient(90deg,rgb(238_93_56/0.18)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent)]" />
        </div>
        <Showroom />
      </div>
    </section>
  );
}
