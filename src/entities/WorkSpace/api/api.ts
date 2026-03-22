import { $test } from "@/shared/api/api";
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
    $test.get<GetWorkspacesResponseDto>(BASE, { params }),

  getWorkspace: (id: string) => $test.get<WorkspaceDto>(`${BASE}/${id}`),

  createWorkspace: () => $test.post<CreateWorkspaceResponseDto>(BASE),

  updateWorkspace: (id: string, data: UpdateWorkspaceRequestDto) =>
    $test.patch<CreateWorkspaceResponseDto>(`${BASE}/${id}`, data),
};
