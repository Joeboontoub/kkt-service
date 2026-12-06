import { Phone } from "lucide-react";
import { shop } from "@/data/site";

// Mobile-only call button that stays in view while scrolling.
export default function FloatingCall() {
  return (
    <a
      href={`tel:${shop.phone}`}
      aria-label={`โทร ${shop.phoneDisplay}`}
      className="btn-neon fixed right-5 bottom-5 z-50 size-15 justify-center p-0! sm:hidden"
    >
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-volt-500" aria-hidden />
      <Phone className="relative size-6" aria-hidden />
    </a>
  );
}
