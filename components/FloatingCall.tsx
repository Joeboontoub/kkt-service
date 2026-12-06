import { Phone } from "lucide-react";
import { shop } from "@/data/site";

// Mobile-only call button that stays in view while scrolling.
export default function FloatingCall() {
  return (
    <a
      href={`tel:${shop.phone}`}
      aria-label={`โทร ${shop.phoneDisplay}`}
      className="fixed right-5 bottom-5 z-50 inline-flex size-15 animate-float items-center justify-center rounded-full bg-ember-500 text-white shadow-[0_12px_30px_-6px_rgb(238_93_56/0.8)] ring-1 ring-white/30 sm:hidden"
    >
      <Phone className="size-6" aria-hidden />
    </a>
  );
}
