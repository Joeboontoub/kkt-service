import { MessageCircle, Phone } from "lucide-react";
import { shop } from "@/data/site";
import FacebookIcon from "./FacebookIcon";
import SectionTitle from "./SectionTitle";

const linkClass =
  "font-medium text-gold-400 underline-offset-4 hover:text-gold-300 hover:underline";

export default function Contact() {
  const items = [
    {
      icon: Phone,
      label: "โทร",
      value: (
        <a href={`tel:${shop.phone}`} className={linkClass}>
          {shop.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      label: "Line",
      // No LINE URL is known yet, so the ID is shown as text (it was not a
      // working link on the old site either).
      value: <span className="font-medium text-gold-400">{shop.lineId}</span>,
    },
    {
      icon: FacebookIcon,
      label: "Facebook",
      value: (
        <a href={shop.facebookUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {shop.facebookName}
        </a>
      ),
    },
  ];

  return (
    <section id="contact" className="panel bg-gradient-to-br from-volt-400 via-volt-500 to-volt-700 text-white">
      <div className="absolute -bottom-20 -right-20 size-64 rounded-full bg-gold-400/20 blur-3xl" />
      <SectionTitle emoji="📞" title={`ติดต่อ..${shop.technician}`} />
      <ul className="relative grid gap-4 sm:grid-cols-3">
        {items.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-white/75">{label}</p>
              <div className="break-words">{value}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
