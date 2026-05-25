import { cn } from "@/lib/utils";
import { FadeInUp } from "./motion";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <FadeInUp
      className={cn(
        "mx-auto max-w-2xl space-y-3 sm:space-y-4",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-medium tracking-wide text-primary uppercase sm:text-sm">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
          {description}
        </p>
      ) : null}
    </FadeInUp>
  );
}
