import type { MindMapNodeData } from "@/entities/MindMap";
import type { Edge, Node } from "@xyflow/react";

export type MindMapFlowNode = Node<MindMapNodeData, "mindmap">;
export type MindMapFlowEdge = Edge;

export const MOCK_NODES: MindMapFlowNode[] = [
  {
    id: "root",
    type: "mindmap",
    position: { x: 250, y: 0 },
    data: { label: "Тема" },
  },
  {
    id: "a",
    type: "mindmap",
    position: { x: 50, y: 180 },
    data: { label: "Подтема A" },
  },
  {
    id: "b",
    type: "mindmap",
    position: { x: 450, y: 180 },
    data: { label: "Подтема B" },
  },
  {
    id: "a1",
    type: "mindmap",
    position: { x: -50, y: 360 },
    data: { label: "Идея 1" },
  },
  {
    id: "a2",
    type: "mindmap",
    position: { x: 150, y: 360 },
    data: { label: "Идея 2" },
  },
];

export const MOCK_EDGES: MindMapFlowEdge[] = [
  { id: "e-root-a", source: "root", target: "a", animated: true },
  { id: "e-root-b", source: "root", target: "b", animated: true },
  { id: "e-a-a1", source: "a", target: "a1", animated: true },
  { id: "e-a-a2", source: "a", target: "a2", animated: true },
];
