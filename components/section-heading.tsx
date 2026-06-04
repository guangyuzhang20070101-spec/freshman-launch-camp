import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-3", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <Badge variant="outline">{eyebrow}</Badge> : null}
      <h2 className="text-3xl font-semibold tracking-normal text-white md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-7 text-slate-400 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
