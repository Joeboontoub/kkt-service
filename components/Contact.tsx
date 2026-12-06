import { MessageCircle, Phone } from "lucide-react";
import { shop } from "@/data/site";
import CircuitLines from "./CircuitLines";
import FacebookIcon from "./FacebookIcon";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <CircuitLines className="absolute inset-0 -z-10 h-full w-full opacity-40" />
      <div aria-hidden className="absolute bottom-0 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-volt-500/30 blur-[120px]" />

      <Reveal className="neon-card mx-auto max-w-5xl px-6 py-14 text-center sm:px-12 sm:py-20">
        <p className="label-mono">04 / Contact</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          ติดต่อ<span className="text-neon">{shop.technician}</span> ได้ทันที
        </h2>

        <a href={`tel:${shop.phone}`} className="group relative mt-10 inline-flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-volt-500 to-orchid-500 sm:size-20">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-volt-500" />
            <Phone className="relative size-6 sm:size-8" aria-hidden />
          </span>
          <span className="font-mono text-[2.1rem] font-medium tracking-tight whitespace-nowrap sm:text-7xl">
            {shop.phoneDisplay}
          </span>
        </a>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a href={shop.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FacebookIcon className="size-4 text-volt-400" />
            {shop.facebookName}
          </a>
          {/* No LINE URL known yet, so the ID is shown as plain text. */}
          <span className="btn-ghost cursor-default hover:bg-transparent hover:ring-white/20">
            <MessageCircle className="size-4 text-gold-400" aria-hidden />
            Line: {shop.lineId}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
