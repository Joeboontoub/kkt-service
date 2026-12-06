type Props = {
  emoji: string;
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ emoji, title, subtitle }: Props) {
  return (
    <div className="relative mb-8">
      <h2 className="flex items-center gap-3 text-2xl font-bold drop-shadow sm:text-3xl">
        <span
          aria-hidden
          className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/20 text-xl ring-1 ring-white/30"
        >
          {emoji}
        </span>
        {title}
      </h2>
      {subtitle && <p className="mt-2 font-light opacity-85">{subtitle}</p>}
    </div>
  );
}
