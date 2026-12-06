import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { works } from "@/data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Works() {
  return (
    <section id="works" className="relative scroll-mt-24 py-24 sm:py-32">
      <div aria-hidden className="absolute top-1/2 left-0 -z-10 size-[36rem] -translate-y-1/2 rounded-full bg-orchid-500/15 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          label="03 / Projects"
          title="ผลงานติดตั้งจริงของทีม KKT"
          aside="กดที่รูปเพื่อดูรายละเอียดงานบน Facebook"
        />
        <ul className="grid gap-5 sm:grid-cols-2">
          {works.map((work, i) => (
            <Reveal as="li" key={work.title} delay={(i % 2) * 120}>
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-card group block overflow-hidden p-2"
              >
                <div className="duotone relative aspect-[16/10] rounded-xl">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="rounded-xl object-cover"
                  />
                  {/* scanline sheen */}
                  <div className="pointer-events-none absolute inset-0 z-10 rounded-xl bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.04)_0_1px,transparent_1px_4px)]" />
                </div>
                <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-2">
                  <div>
                    <p className="label-mono text-[10px]!">Project {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-bold sm:text-xl">{work.title}</h3>
                  </div>
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full ring-1 ring-white/20 transition group-hover:bg-white group-hover:text-void">
                    <ArrowUpRight className="size-5" aria-hidden />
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
