import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { memo } from "react";

import { useTheme } from "@/app/providers/ThemeProvider/lib/useTheme";
import { cn } from "@/shared/lib/utils";

import { MindMapNode } from "./MindMapNode";
import {
  MOCK_EDGES,
  MOCK_NODES,
  type MindMapFlowEdge,
  type MindMapFlowNode,
} from "../lib/mockGraph";

const nodeTypes = { mindmap: MindMapNode };

interface MindMapCanvasProps {
  className?: string;
}

export const MindMapCanvas = memo(({ className }: MindMapCanvasProps) => {
  const { themeMode } = useTheme();
  const [nodes, , onNodesChange] = useNodesState<MindMapFlowNode>(MOCK_NODES);
  const [edges, , onEdgesChange] = useEdgesState<MindMapFlowEdge>(MOCK_EDGES);

  return (
    <div className={cn("h-full w-full", className)}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        colorMode={themeMode}
        fitView
        fitViewOptions={{ padding: 0.3 }}
      >
        <MiniMap />
        <Controls />
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
        />
      </ReactFlow>
    </div>
  );
});
