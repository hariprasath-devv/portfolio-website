import { cn } from "@/lib/utils";

/** Seamless CSS marquee (content duplicated, track translates -50%). Pauses on hover. */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
  label,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "marquee relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
      aria-label={label}
      role={label ? "region" : undefined}
    >
      <div
        className={cn(
          "marquee-track flex w-max shrink-0",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
