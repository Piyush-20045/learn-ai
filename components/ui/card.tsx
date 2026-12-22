import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-2xl border bg-card shadow-[0_2px_4px_#17211f04]",
        className,
      )}
      {...props}
    />
  );
}
