export type MindMapNodeData = {
  label: string;
};

export interface MindMapGraphDTO {
  nodes: Array<{
    id: string;
    type: string;
    data: MindMapNodeData;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    type: string;
  }>;
}
