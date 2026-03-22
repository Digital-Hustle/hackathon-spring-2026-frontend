import type { WorkSpaceSize } from "../consts/workSpace";

export interface Workspace {
  id: string;
  title: string;
  icon: string | null;
  createdAt: string;
  isFavourite: boolean;
  cardType: WorkSpaceSize;
  type: string | null;
  tag: string | null;
}
