import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  aside?: string;
};

export default function SectionTitle({ eyebrow, title, aside }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[1fr_22rem] lg:items-end">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h2>
      </div>
      {aside && <p className="font-light text-white/60">{aside}</p>}
    </Reveal>
  );
}
