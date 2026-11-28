import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h2" | "h3";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className="font-serif text-2xl font-semibold leading-tight text-navy sm:text-3xl">
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
