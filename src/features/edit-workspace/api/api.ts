import type { WorkspaceDto } from "@/entities/WorkSpace";
import { $test } from "@/shared/api/api";

const BASE = "workspace/api/v1/workspaces";

export interface UpdateWorkspacePutRequestDto {
  id: string;
  title: string;
  cardType: string;
  icon: string | null;
  type: string | null;
  isFavourite: string;
  createdAt: string;
}

export const editWorkspaceApi = {
  updateWorkspace: (id: string, data: UpdateWorkspacePutRequestDto) =>
    $test.put<WorkspaceDto>(`${BASE}/${id}`, data),
};
