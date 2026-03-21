import { GlassCard } from "@/shared/ui/GlassCard/GlassCard";
import type { StudioTool } from "../model/types/studioTool";

interface StudioToolCardProps {
  tool: StudioTool;
}

export function StudioToolCard({ tool }: StudioToolCardProps) {
  const Icon = tool.icon;

  return (
    <GlassCard
      icon={<Icon className="h-5 w-5" />}
      label={tool.title}
      colorScheme={tool.colorScheme}
      href={tool.href}
      comingSoon={tool.comingSoon}
    />
  );
}
