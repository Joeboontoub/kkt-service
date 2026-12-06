"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { brands } from "@/data/site";

// Horizontally scrolling row of brand cards standing on a reflective floor.
export default function Showroom() {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-6 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {brands.map((brand, i) => (
          <li key={brand.name} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[22%]">
            <a href={brand.href} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-[9/14] overflow-hidden rounded-xl bg-navy-800 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-ember-500/70">
                <Image
                  src={brand.image}
                  alt={`แอร์ ${brand.name}`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-transparent p-4 pt-16">
                  <p className="text-[11px] tracking-[0.2em] text-ember-400">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-bold">{brand.name}</p>
                </div>
              </div>
              {/* Mirror image on the glossy floor */}
              <div
                aria-hidden
                className="relative mt-1 aspect-[9/4] overflow-hidden rounded-xl opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
              >
                <Image
                  src={brand.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                  className="-scale-y-100 object-cover object-bottom blur-[1px]"
                />
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex items-center justify-between px-5 sm:px-8">
        <p className="text-sm text-white/50">
          เลื่อนดูทั้ง {brands.length} แบรนด์
          <span className="hidden sm:inline"> · กดเพื่อดูราคาบน Facebook</span>
        </p>
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="เลื่อนไปทางซ้าย"
            className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10"
          >
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="เลื่อนไปทางขวา"
            className="inline-flex size-11 items-center justify-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10"
          >
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
