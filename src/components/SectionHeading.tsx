
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? "text-center" : "text-left"} mx-auto max-w-3xl`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d6ad62]">
          {eyebrow}
        </p>
      )}

      <h2 className="font-[var(--font-playfair)] text-3xl font-semibold leading-tight text-[#f3e4ca] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-[#a99a83] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
