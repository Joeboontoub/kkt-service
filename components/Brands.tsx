import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Brands() {
  return (
    <section id="brands" className="panel bg-gradient-to-br from-olive-300 via-olive-500 to-olive-700 text-white">
      <SectionTitle
        emoji="📋"
        title="ผลิตภัณฑ์ที่เราจำหน่ายและติดตั้ง"
        subtitle="กดที่รูปเพื่อดูรายละเอียดและราคาบน Facebook"
      />
      <ul className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {brands.map((brand) => (
          <li key={brand.name}>
            <a
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-neutral-200 ring-1 ring-white/30"
            >
              <Image
                src={brand.image}
                alt={`แอร์ ${brand.name}`}
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-10 text-sm font-medium">
                {brand.name}
                <ArrowUpRight className="size-4 opacity-70 transition group-hover:opacity-100" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
