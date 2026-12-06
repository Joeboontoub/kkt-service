import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { works } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Works() {
  return (
    <section id="works" className="panel scroll-mt-28 bg-gradient-to-bl from-olive-300 via-olive-500 to-olive-700 text-white">
      <SectionTitle emoji="💼" title="ตัวอย่างผลงานติดตั้ง" />
      <ul className="relative grid gap-6 sm:grid-cols-2">
        {works.map((work) => (
          <li key={work.title}>
            <a
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift group block overflow-hidden rounded-2xl bg-white text-neutral-900 ring-1 ring-black/10"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between bg-gradient-to-b from-white to-neutral-100 px-5 py-4">
                <h3 className="font-bold">{work.title}</h3>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-ember-400 to-ember-700 text-white shadow-md transition group-hover:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
