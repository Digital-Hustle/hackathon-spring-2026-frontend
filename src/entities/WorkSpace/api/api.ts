import { $api } from "@/shared/api/api";
import type { PaginationParams } from "@/shared/types/pagination";
import type {
  CreateWorkspaceResponseDto,
  GetWorkspaceResponseDto,
  GetWorkspacesResponseDto,
  UpdateWorkspaceRequestDto,
} from "./dto";

export const workspaceApi = {
  getWorkspaces: (params?: PaginationParams) =>
    $api.get<GetWorkspacesResponseDto>("/workspaces", { params }),

  getWorkspace: (id: string) => $api.get<GetWorkspaceResponseDto>(`/workspaces/${id}`),

  createWorkspace: () => $api.post<CreateWorkspaceResponseDto>("/workspaces"),

  updateWorkspace: (id: string, data: UpdateWorkspaceRequestDto) =>
    $api.patch<GetWorkspaceResponseDto>(`/workspaces/${id}`, data),
};
