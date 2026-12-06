import { Phone } from "lucide-react";
import { shop } from "@/data/site";

// Mobile-only call button that stays in view while scrolling.
export default function FloatingCall() {
  return (
    <a
      href={`tel:${shop.phone}`}
      aria-label={`โทร ${shop.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-50 inline-flex size-16 animate-float items-center justify-center rounded-full bg-gradient-to-br from-ember-400 to-orchid-500 text-white shadow-[0_12px_30px_-6px_rgb(0_0_0/0.6)] ring-4 ring-white/70 sm:hidden"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-ember-400/40" aria-hidden />
      <Phone className="relative size-7" aria-hidden />
    </a>
  );
}
