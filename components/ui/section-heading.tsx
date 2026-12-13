import type { IconKey } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import { Reveal } from "./reveal";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
  /** Optional index shown before the eyebrow, e.g. "02". */
  index?: string;
  /** Optional icon shown beside the title. */
  icon?: IconKey;
}

export function SectionHeading({ eyebrow, title, description, className, id, index, icon }: Props) {
  return (
    <Reveal className={cn("mb-12 max-w-3xl md:mb-16", className)}>
      <p className="label mb-4 flex items-center gap-3">
        {index ? <span className="text-accent">{index}</span> : null}
        <span className="bg-accent h-px w-8" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className={cn("text-section", icon && "flex items-start gap-4 md:gap-5")}>
        {icon ? (
          <Icon
            name={icon}
            className="text-accent mt-[0.12em] size-[0.7em] shrink-0 stroke-[1.5]"
          />
        ) : null}
        <span>{title}</span>
      </h2>
      <div className="mt-6 flex items-center gap-2" aria-hidden="true">
        <span className="from-accent to-accent-secondary h-[3px] w-14 rounded-full bg-gradient-to-r" />
        <span className="bg-accent-secondary/60 h-[3px] w-3 rounded-full" />
        <span className="bg-accent-secondary/30 h-[3px] w-1.5 rounded-full" />
      </div>
      {description ? <p className="text-muted mt-6 text-lg">{description}</p> : null}
    </Reveal>
  );
}
