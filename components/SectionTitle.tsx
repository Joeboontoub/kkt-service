import Reveal from "./Reveal";

type Props = {
  title: string;
  aside?: string;
};

export default function SectionTitle({ title, aside }: Props) {
  return (
    <Reveal className="mb-10 grid gap-5 sm:mb-14 lg:grid-cols-[1fr_22rem] lg:items-end">
      <h2 className="max-w-2xl text-3xl leading-tight font-light tracking-tight sm:text-5xl">{title}</h2>
      {aside && <p className="text-sm leading-relaxed font-light text-muted">{aside}</p>}
    </Reveal>
  );
}
