import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div
      className={cn("bg-background text-foreground flex min-h-dvh flex-col", className)}
    >
      {children}
    </div>
  );
}
