import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

function Badge(props: BadgeProps) {
  const { children, className } = props;

  return (
    <span
      className={cn(
        "relative inline-flex overflow-hidden rounded-full border px-4 py-2 text-sm font-semibold",
        "border-emerald-500/25 bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
        "dark:text-primary-foreground dark:border-emerald-300/20 dark:bg-white/10",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 animate-[tagShine_5.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/85 to-transparent opacity-90 dark:via-white/25" />
    </span>
  );
}

export default Badge;
