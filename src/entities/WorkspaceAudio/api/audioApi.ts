import { $api } from "@/shared/api/api";
import type {
  CreateWorkspaceAudioRequestDto,
  CreateWorkspaceAudioResponseDto,
  GetWorkspaceAudioResponseDto,
} from "./dto";

export const audioApi = {
  getAudio: (workspaceId: string) =>
    $api.get<GetWorkspaceAudioResponseDto>(`/workspaces/${workspaceId}/audio`),

  createAudio: (workspaceId: string, data: CreateWorkspaceAudioRequestDto) =>
    $api.post<CreateWorkspaceAudioResponseDto>(`/workspaces/${workspaceId}/audio`, data),

  regenerateAudio: (workspaceId: string, data: CreateWorkspaceAudioRequestDto) =>
    $api.post<CreateWorkspaceAudioResponseDto>(
      `/workspaces/${workspaceId}/audio/regenerate`,
      data,
    ),
};
