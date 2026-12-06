import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brands } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Brands() {
  return (
    <section id="brands" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
      <SectionTitle
        title="แอร์แบรนด์ชั้นนำ เลือกรุ่นที่เหมาะกับบ้านคุณ"
        aside="จำหน่ายพร้อมติดตั้งโดยทีมช่างของร้าน กดที่แบรนด์เพื่อดูรุ่นและราคาบน Facebook"
      />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        {brands.map((brand, i) => (
          <Reveal as="li" key={brand.name} delay={(i % 4) * 90}>
            <a
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition hover:shadow-[0_20px_40px_-20px_rgb(0_0_0/0.25)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={brand.image}
                  alt={`แอร์ ${brand.name}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-4 sm:px-5">
                <span className="font-medium">{brand.name}</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted transition group-hover:text-ink">
                  <span className="hidden sm:inline">ดูราคา</span>
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
