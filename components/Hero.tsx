import Image from "next/image";
import { Phone } from "lucide-react";
import { shop } from "@/data/site";

export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-14 pb-12 sm:px-10 sm:pt-20 sm:pb-16 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div>
          <h1 className="text-[2.5rem] leading-[1.15] font-light tracking-tight sm:text-7xl">
            ทุกระบบในบ้าน
            <br />
            ดูแลโดยช่างที่คุณ<span className="font-medium">วางใจ</span>
          </h1>
          <a href={`tel:${shop.phone}`} className="btn-dark mt-8">
            <Phone className="size-4" aria-hidden />
            โทรนัดช่าง
          </a>
        </div>
        <p className="leading-relaxed font-light text-muted lg:pt-4">{shop.description}</p>
      </div>

      <div className="relative mx-auto aspect-[4/3] max-w-[100rem] overflow-hidden sm:aspect-[21/9]">
        <Image
          src="/images/hero.webp"
          alt="ห้องที่ติดตั้งแอร์ กล้องวงจรปิด และจานดาวเทียม"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute bottom-4 left-4 bg-paper/90 px-4 py-3 text-sm backdrop-blur sm:bottom-8 sm:left-10">
          <span className="mr-2 inline-block size-2 rounded-full bg-ember-500 align-middle" />
          {shop.name} · ชุมพร
        </div>
      </div>
    </section>
  );
}
