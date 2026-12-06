import Image from "next/image";
import { Phone } from "lucide-react";
import { shop } from "@/data/site";

const nav = [
  { href: "#showroom", label: "แบรนด์แอร์" },
  { href: "#services", label: "บริการ" },
  { href: "#works", label: "ผลงาน" },
  { href: "#contact", label: "ติดต่อ" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-navy-900/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:h-20 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo.webp"
            alt=""
            width={44}
            height={44}
            preload
            className="size-10 rounded-full object-cover ring-1 ring-gold-400/60 sm:size-11"
          />
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-wide">KKT งานไฟฟ้า</span>
            <span className="block text-[11px] font-light text-white/60">{shop.byline}</span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-8 text-sm text-white/70 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <a href={`tel:${shop.phone}`} className="btn-primary ml-auto px-5! py-2.5! text-sm md:ml-0">
          <Phone className="size-4" aria-hidden />
          <span className="hidden sm:inline">{shop.phoneDisplay}</span>
          <span className="sm:hidden">โทร</span>
        </a>
      </div>
    </header>
  );
}
