import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { shop } from "@/data/site";
import FacebookIcon from "./FacebookIcon";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-10 sm:py-32">
      <Reveal className="grid gap-10 border-t border-ink pt-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="text-sm text-muted">ติดต่อ{shop.technician}</p>
          <a
            href={`tel:${shop.phone}`}
            className="mt-3 block text-5xl font-light tracking-tight transition hover:text-ember-500 sm:text-8xl"
          >
            {shop.phoneDisplay}
          </a>
          <a href={`tel:${shop.phone}`} className="btn-dark mt-8">
            <Phone className="size-4" aria-hidden />
            โทรนัดช่าง
          </a>
        </div>

        <ul className="divide-y divide-line self-end text-sm">
          <li>
            <a
              href={shop.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 py-4 transition hover:text-ember-500"
            >
              <FacebookIcon className="size-4" />
              <span className="flex-1">{shop.facebookName}</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </li>
          <li className="flex items-center gap-3 py-4">
            {/* No LINE URL known yet, so the ID is shown as plain text. */}
            <MessageCircle className="size-4" aria-hidden />
            <span className="flex-1">Line: {shop.lineId}</span>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
