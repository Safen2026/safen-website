interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2
        id={id}
        className="font-display text-2xl font-extrabold tracking-tight text-safen-ink sm:text-3xl lg:text-[2.15rem]"
      >
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-safen-muted sm:text-base">{subtitle}</p>
    </div>
  );
}
