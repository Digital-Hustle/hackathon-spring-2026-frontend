import type { GlassCardColorScheme } from "@/shared/ui/GlassCard/GlassCard";
import type { LucideIcon } from "lucide-react";

export interface StudioTool {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  colorScheme: GlassCardColorScheme;
  comingSoon?: boolean;
}
