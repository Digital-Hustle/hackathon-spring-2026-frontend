import { useMemo } from "react";
import { StudioToolCard, getStudioTools } from "@/entities/StudioTool";

interface StudioToolsGridProps {
  workspaceId: string;
}

export function StudioToolsGrid({ workspaceId }: StudioToolsGridProps) {
  const tools = useMemo(() => getStudioTools(workspaceId), [workspaceId]);

  return (
    <div className="grid grid-cols-3 gap-2 p-3">
      {tools.map((tool) => (
        <StudioToolCard
          key={tool.id}
          tool={tool}
        />
      ))}
    </div>
  );
}
