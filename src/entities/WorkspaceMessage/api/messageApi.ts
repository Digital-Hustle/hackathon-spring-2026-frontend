import { $api } from "@/shared/api/api";
import type { GetMessagesResponseDto, SendMessageRequestDto } from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const messageApi = {
  getMessages: (workspaceId: string, params?: { page?: number; size?: number }) =>
    $api.get<GetMessagesResponseDto>(`${BASE}/${workspaceId}/chat`, { params }),

  sendMessage: (workspaceId: string, data: SendMessageRequestDto) =>
    $api.post(`${BASE}/${workspaceId}/chat`, data),
};
