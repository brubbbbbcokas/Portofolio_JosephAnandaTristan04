import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl space-y-3",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="font-editorial text-xs font-semibold uppercase tracking-[0.22em] text-electric">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-soft-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base leading-relaxed text-muted-gray sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}