import { Handle, Position } from "@xyflow/react";
import { memo } from "react";

import type { MindMapNodeData } from "@/entities/MindMap";
import { BaseNode, BaseNodeContent } from "@/shared/ui/BaseNode/BaseNode";

type MindMapNodeProps = { data: MindMapNodeData };

export const MindMapNode = memo(({ data }: MindMapNodeProps) => {
  return (
    <BaseNode>
      <Handle
        type="target"
        position={Position.Top}
      />
      <BaseNodeContent>{data.label}</BaseNodeContent>
      <Handle
        type="source"
        position={Position.Bottom}
      />
    </BaseNode>
  );
});

MindMapNode.displayName = "MindMapNode";
