export { WorkSpaceSize, WorkSpaceView } from "./model/consts/workSpace";
export type { Workspace } from "./model/types/workSpace";
export type { WorkspaceDto } from "./api/dto";
export { mapWorkspaceDto, mapWorkspacesFromDto } from "./lib/mappers";

export { WorkSpaceList } from "./ui/WorkSpaceList";
export { WorkSpaceListItem } from "./ui/WorkSpaceListItem";
export { WorkSpaceListItemSkeleton } from "./ui/WorkSpaceListItemSkeleton";

export {
  workspaceKeys,
  infiniteListKey,
  updateWorkspaceInPages,
  useWorkspacesQuery,
  useInfiniteWorkspacesQuery,
  useWorkspaceQuery,
} from "./api/queries";
export type { InfiniteWorkspaces } from "./api/queries";
export { workspaceApi } from "./api/api";
