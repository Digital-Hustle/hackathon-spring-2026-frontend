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
        "bg-muted text-muted-foreground inline-flex rounded-md px-2 py-1 text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
