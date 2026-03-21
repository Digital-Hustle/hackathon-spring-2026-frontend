import type { WorkSpaceSize } from "../consts/workSpace";

export interface Workspace {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  sizeType: WorkSpaceSize;
  tags: string[];
  emoji: string;
}
