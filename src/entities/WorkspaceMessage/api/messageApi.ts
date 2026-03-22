import { $test } from "@/shared/api/api";
import type { GetMessagesResponseDto, SendMessageRequestDto } from "./dto";

const BASE = "workspace/api/v1/workspaces";

export const messageApi = {
  getMessages: (workspaceId: string, params?: { page?: number; size?: number }) =>
    $test.get<GetMessagesResponseDto>(`${BASE}/${workspaceId}/chat`, { params }),

  sendMessage: (workspaceId: string, data: SendMessageRequestDto) =>
    $test.post(`${BASE}/${workspaceId}/chat`, data),
};
