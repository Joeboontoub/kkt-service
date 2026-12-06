import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { works } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Works() {
  return (
    <section id="works" className="scroll-mt-24 bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="ผลงาน"
          title="ตัวอย่างผลงานติดตั้ง"
          aside="กดที่รูปเพื่อดูรายละเอียดงานบน Facebook"
        />
        <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {works.map((work, i) => (
            <Reveal as="li" key={work.title} delay={(i % 2) * 120}>
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10"
              >
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-ember-400">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-lg font-bold sm:text-2xl">{work.title}</h3>
                  </div>
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur transition group-hover:bg-ember-500 group-hover:ring-ember-500">
                    <ArrowUpRight className="size-5 transition group-hover:rotate-45" aria-hidden />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
