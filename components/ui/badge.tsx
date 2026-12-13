import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "border-border bg-card text-muted inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.7rem] tracking-wide",
        className,
      )}
      {...props}
    />
  );
}
