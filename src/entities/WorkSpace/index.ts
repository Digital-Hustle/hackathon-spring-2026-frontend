export { WorkSpaceSize, WorkSpaceView } from "./model/consts/workSpace";
export type { Workspace } from "./model/types/workSpace";

export { WorkSpaceList } from "./ui/WorkSpaceList";
export { WorkSpaceListItem } from "./ui/WorkSpaceListItem";
export { WorkSpaceListItemSkeleton } from "./ui/WorkSpaceListItemSkeleton";

export {
  useWorkspacesQuery,
  useInfiniteWorkspacesQuery,
  useWorkspaceQuery,
  useCreateWorkspaceMutation,
  useUpdateWorkspaceMutation,
} from "./api/queries";
export type {
  GetWorkspaceResponseDto,
  GetWorkspacesResponseDto,
  CreateWorkspaceResponseDto,
  UpdateWorkspaceRequestDto,
} from "./api/dto";
