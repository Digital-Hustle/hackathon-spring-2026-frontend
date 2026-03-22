import { $api } from "@/shared/api/api";
import type {
  CreateWorkspaceResponseDto,
  GetWorkspacesResponseDto,
  WorkspaceDto,
  UpdateWorkspaceRequestDto,
  WorkspaceListQueryParams,
} from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const workspaceApi = {
  getWorkspaces: (params?: WorkspaceListQueryParams) =>
    $api.get<GetWorkspacesResponseDto>(BASE, { params }),

  getWorkspace: (id: string) => $api.get<WorkspaceDto>(`${BASE}/${id}`),

  createWorkspace: () => $api.post<CreateWorkspaceResponseDto>(BASE),

  updateWorkspace: (id: string, data: UpdateWorkspaceRequestDto) =>
    $api.patch<CreateWorkspaceResponseDto>(`${BASE}/${id}`, data),
};
