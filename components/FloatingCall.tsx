import { Phone } from "lucide-react";
import { shop } from "@/data/site";

// Mobile-only call button that stays in view while scrolling.
export default function FloatingCall() {
  return (
    <a
      href={`tel:${shop.phone}`}
      aria-label={`โทร ${shop.phoneDisplay}`}
      className="fixed right-5 bottom-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-ink text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/0.6)] sm:hidden"
    >
      <Phone className="size-5" aria-hidden />
    </a>
  );
}
