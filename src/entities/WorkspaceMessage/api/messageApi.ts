import { $api } from "@/shared/api/api";
import type { PaginationParams } from "@/shared/types/pagination";
import type {
  GetWorkspaceHistoryResponseDto,
  SendWorkspaceRequestDto,
  SendWorkspaceRequestResponseDto,
} from "./dto";

export const messageApi = {
  getHistory: (workspaceId: string, params?: PaginationParams) =>
    $api.get<GetWorkspaceHistoryResponseDto>(`/workspaces/${workspaceId}/history`, {
      params,
    }),

  sendRequest: (workspaceId: string, data: SendWorkspaceRequestDto) =>
    $api.post<SendWorkspaceRequestResponseDto>(
      `/workspaces/${workspaceId}/requests`,
      data,
    ),
};
