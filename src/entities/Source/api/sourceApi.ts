import { $api } from "@/shared/api/api";
import type { GetSourcesResponseDto, UploadSourceResponseDto } from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const sourceApi = {
  getSources: (workspaceId: string) =>
    $api.get<GetSourcesResponseDto>(`${BASE}/${workspaceId}/documents`),

  uploadSource: (workspaceId: string, formData: FormData) =>
    $api.post<UploadSourceResponseDto>(`${BASE}/${workspaceId}/documents`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  toggleDocumentActivity: (
    workspaceId: string,
    documentId: string,
    data: { isActive: boolean },
  ) => $api.patch(`${BASE}/${workspaceId}/documents/${documentId}`, data),
};
