import Image from "next/image";
import { Phone } from "lucide-react";
import { shop } from "@/data/site";

const nav = [
  { href: "#brands", label: "แบรนด์" },
  { href: "#services", label: "บริการ" },
  { href: "#works", label: "ผลงาน" },
  { href: "#contact", label: "ติดต่อ" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-void/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:h-20 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="relative">
            <span className="absolute -inset-1 animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(var(--color-volt-500),var(--color-orchid-500),var(--color-ember-500),var(--color-gold-400),var(--color-volt-500))] opacity-80 blur-[2px]" />
            <Image
              src="/images/logo.webp"
              alt=""
              width={44}
              height={44}
              preload
              className="relative size-10 rounded-full object-cover ring-2 ring-void sm:size-11"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-bold">KKT งานไฟฟ้า</span>
            <span className="label-mono block text-[9px]! tracking-[0.25em]! text-white/50!">
              Electronic World
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 rounded-full bg-white/[0.04] p-1 text-sm ring-1 ring-white/10 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={`tel:${shop.phone}`} className="btn-neon ml-auto px-5! py-2.5! text-sm md:ml-0">
          <Phone className="size-4" aria-hidden />
          <span className="hidden sm:inline">{shop.phoneDisplay}</span>
          <span className="sm:hidden">โทร</span>
        </a>
      </div>
      {/* Neon hairline under the header */}
      <div className="h-px animate-pan bg-[length:200%_auto] bg-[linear-gradient(90deg,transparent,var(--color-volt-500),var(--color-orchid-500),var(--color-ember-500),transparent)]" />
    </header>
  );
}
