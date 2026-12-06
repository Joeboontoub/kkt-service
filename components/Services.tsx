"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { services, shop } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

// Service list on the left; picking one swaps the large job photo on the right.
export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionTitle
          title="บริการของเรา และตัวอย่างผลงานจริง"
          aside="เลือกบริการเพื่อดูภาพผลงานของทีมช่าง KKT"
        />

        <Reveal className="grid gap-6 lg:grid-cols-[22rem_1fr] lg:gap-10">
          <div className="flex flex-col justify-between bg-paper p-6 sm:p-10">
            <div>
              <p className="text-2xl font-light">{current.title}</p>
              <p className="mt-3 text-sm leading-relaxed font-light text-muted">{current.detail}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${shop.phone}`} className="btn-outline">
                  <Phone className="size-4" aria-hidden />
                  สอบถาม
                </a>
                {current.workHref && (
                  <a
                    href={current.workHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-2.5 text-sm text-muted transition hover:text-ink"
                  >
                    ดูผลงานบน Facebook
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
              </div>
            </div>

            <ul className="mt-10 space-y-1">
              {services.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className={`flex w-full items-center gap-3 py-2 text-left text-sm transition ${
                      i === active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`h-px transition-all ${i === active ? "w-8 bg-ink" : "w-3 bg-muted/50"}`}
                    />
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden bg-paper lg:aspect-auto lg:min-h-[34rem]">
            {services.map((s, i) => (
              <Image
                key={s.title}
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={`object-cover transition duration-700 ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
