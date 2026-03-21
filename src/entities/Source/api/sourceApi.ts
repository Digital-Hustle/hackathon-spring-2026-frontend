import { $api } from "@/shared/api/api";
import type {
  BulkUpdateSourceContextDto,
  GetSourcesResponseDto,
  UpdateSourceContextDto,
  UploadSourceResponseDto,
} from "./dto";

export const sourceApi = {
  getSources: (workspaceId: string) =>
    $api.get<GetSourcesResponseDto>(`/workspaces/${workspaceId}/sources`),

  uploadSource: (workspaceId: string, formData: FormData) =>
    $api.post<UploadSourceResponseDto>(`/workspaces/${workspaceId}/sources`, formData),

  updateSourceContext: (
    workspaceId: string,
    sourceId: string,
    data: UpdateSourceContextDto,
  ) => $api.patch(`/workspaces/${workspaceId}/sources/${sourceId}`, data),

  bulkUpdateSourceContext: (workspaceId: string, data: BulkUpdateSourceContextDto) =>
    $api.patch(`/workspaces/${workspaceId}/sources/bulk`, data),
};
