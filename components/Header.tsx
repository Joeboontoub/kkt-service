import Image from "next/image";
import { Phone } from "lucide-react";
import { shop } from "@/data/site";

export default function Header() {
  return (
    <header className="sticky top-3 z-40">
      <div className="panel flex items-center gap-4 bg-gradient-to-br from-orchid-400 via-orchid-500 to-orchid-700 p-3! sm:p-4!">
        <Image
          src="/images/logo.webp"
          alt="โลโก้ร้าน KKT"
          width={64}
          height={64}
          preload
          className="size-12 rounded-full object-cover shadow-lg ring-2 ring-gold-400/80 sm:size-14"
        />
        <div className="min-w-0 flex-1 text-white">
          <p className="text-base font-bold leading-tight sm:text-xl">⚡{shop.name}⚡</p>
          <p className="hidden truncate text-sm font-light text-white/85 sm:block">{shop.tagline}</p>
        </div>
        <a
          href={`tel:${shop.phone}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-sm font-medium text-white shadow-lg ring-1 ring-white/15 transition hover:bg-neutral-800"
        >
          <Phone className="size-4" aria-hidden />
          <span className="hidden sm:inline">{shop.phoneDisplay}</span>
          <span className="sm:hidden">โทร</span>
        </a>
      </div>
    </header>
  );
}
