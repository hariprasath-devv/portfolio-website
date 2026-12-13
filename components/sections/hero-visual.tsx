import { Check } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { TechIcon } from "@/components/ui/tech-icon";
import type { IconKey, TechIcon as TechIconData } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Outline icons mixed in between the brand logos (accent-tinted). */
const OUTLINE: IconKey[] = [
  "code",
  "database",
  "cloud",
  "terminal",
  "layers",
  "git",
  "zap",
  "server",
];
const COUNT = 18;

/** Deterministic pseudo-random (same on server and client → no hydration mismatch). */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

type Item = { kind: "logo"; icon: TechIconData } | { kind: "outline"; icon: IconKey };

/**
 * Hero visual: fine grid + tech icons drifting upward (fade in/out, gentle sway)
 * + floating glass chips. Pure CSS animation — no client JS.
 * Part 2 may replace this with Three.js (see PROJECT_NOTES.md).
 */
export function HeroVisual({ chips, icons }: { chips: string[]; icons: TechIconData[] }) {
  const items: Item[] = Array.from({ length: COUNT }, (_, i) =>
    icons.length && i % 3 !== 2
      ? { kind: "logo", icon: icons[i % icons.length] }
      : { kind: "outline", icon: OUTLINE[i % OUTLINE.length] },
  );

  return (
    <div className="[container-type:size] relative size-full overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_60%_50%,black_30%,transparent_75%)] bg-[size:64px_64px]" />
      <div className="glow bg-accent top-1/3 right-1/4 size-[26rem]" />
      <div className="glow bg-accent-secondary right-0 bottom-0 size-[20rem]" />

      {/* Rising icons */}
      {items.map((item, i) => {
        const left = 4 + rand(i + 1) * 88; // %
        const size = 22 + Math.round(rand(i + 7) * 20); // px
        const duration = 16 + rand(i + 13) * 14; // s
        const delay = -rand(i + 19) * duration; // start mid-flight
        const opacity = 0.35 + rand(i + 23) * 0.45;
        const rotate = Math.round((rand(i + 29) - 0.5) * 60);
        const tile = i % 4 === 0;
        return (
          <div
            key={i}
            className="rise-item absolute"
            style={
              {
                left: `${left}%`,
                "--o": opacity,
                "--r": `${rotate}deg`,
                "--y": `${10 + rand(i + 31) * 80}%`,
                "--s": `${size}px`,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
              } as React.CSSProperties
            }
          >
            <div className="animate-sway" style={{ animationDuration: `${4 + rand(i + 37) * 4}s` }}>
              <div
                className={cn(
                  "grid place-items-center [&_img]:size-[var(--s)] [&_svg]:size-[var(--s)]",
                  tile && "glass rounded-2xl p-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]",
                )}
              >
                {item.kind === "logo" ? (
                  <TechIcon icon={item.icon} className="shrink-0" />
                ) : (
                  <Icon name={item.icon} className="text-accent shrink-0" />
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Floating chips */}
      {chips.slice(0, 3).map((label, i) => (
        <div
          key={label}
          className={cn(
            "absolute z-10",
            ["top-[18%] right-[10%]", "bottom-[26%] left-[34%]", "right-[18%] bottom-[12%]"][i],
          )}
        >
          <div
            className="glass animate-float flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-[0_16px_40px_-18px_var(--accent)]"
            style={{ animationDelay: `${-i * 1.7}s`, animationDuration: `${6 + i}s` }}
          >
            {label}
            <Check className="text-accent size-4" aria-hidden="true" />
          </div>
        </div>
      ))}
    </div>
  );
}
