import { cn } from "@/shared/lib/utils";
import { PageLayout } from "@/shared/ui/PageLayout/PageLayout";
import { Navbar } from "@/widgets/Navbar";
import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

export function AppShell({ children, className }: AppShellProps) {
  return (
    <PageLayout>
      <Navbar />
      <main className={cn("flex-1", className)}>{children}</main>
    </PageLayout>
  );
}
