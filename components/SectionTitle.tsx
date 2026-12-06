import Reveal from "./Reveal";

type Props = {
  /** Short Latin label, e.g. "01 / Brands" (monospace, so keep it Latin). */
  label: string;
  title: string;
  aside?: string;
};

export default function SectionTitle({ label, title, aside }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[1fr_22rem] lg:items-end">
      <div>
        <p className="label-mono flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-volt-500 to-orchid-500" />
          {label}
        </p>
        <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h2>
      </div>
      {aside && <p className="font-light text-white/55">{aside}</p>}
    </Reveal>
  );
}
