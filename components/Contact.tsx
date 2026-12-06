import { MessageCircle, Phone } from "lucide-react";
import { shop } from "@/data/site";
import FacebookIcon from "./FacebookIcon";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_100%,rgb(238_93_56/0.35),transparent),linear-gradient(to_bottom,var(--color-navy-900),var(--color-navy-800))]"
      />
      <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="eyebrow justify-center">ติดต่อ{shop.technician}</p>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
          ปรึกษาและนัดช่างได้ทันที
        </h2>
        <a
          href={`tel:${shop.phone}`}
          className="mt-8 inline-block bg-gradient-to-b from-white to-white/60 bg-clip-text text-5xl font-bold tracking-tight text-transparent transition hover:to-ember-300 sm:text-8xl"
        >
          {shop.phoneDisplay}
        </a>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`tel:${shop.phone}`} className="btn-primary">
            <Phone className="size-4" aria-hidden />
            โทรหา{shop.technician}
          </a>
          <a href={shop.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FacebookIcon className="size-4" />
            {shop.facebookName}
          </a>
          {/* No LINE URL known yet, so the ID is shown as plain text. */}
          <span className="btn-ghost cursor-default hover:bg-transparent">
            <MessageCircle className="size-4" aria-hidden />
            Line: {shop.lineId}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
