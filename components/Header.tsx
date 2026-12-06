import Image from "next/image";
import { Phone } from "lucide-react";
import { shop } from "@/data/site";

const nav = [
  { href: "#brands", label: "แบรนด์แอร์" },
  { href: "#services", label: "บริการและผลงาน" },
  { href: "#contact", label: "ติดต่อ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:h-20 sm:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo.webp"
            alt=""
            width={40}
            height={40}
            preload
            className="size-9 rounded-full object-cover sm:size-10"
          />
          <span className="text-lg leading-none font-bold tracking-tight">KKT งานไฟฟ้า</span>
        </a>

        <nav className="mx-auto hidden items-center gap-10 text-sm text-ink/70 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <a href={`tel:${shop.phone}`} className="btn-outline ml-auto md:ml-0">
          <Phone className="size-4" aria-hidden />
          <span className="hidden sm:inline">{shop.phoneDisplay}</span>
          <span className="sm:hidden">โทร</span>
        </a>
      </div>
    </header>
  );
}
