import { $testaudio } from "@/shared/api/api";
import type { AudioResponseDto, CreateAudioRequestDto } from "./dto";

const BASE = "workspace-processor/api/v1/audio";

export const audioApi = {
  getAudio: (workspaceId: string) =>
    $testaudio.get<AudioResponseDto>(`${BASE}/${workspaceId}`),

  createAudio: (data: CreateAudioRequestDto) =>
    $testaudio.post<AudioResponseDto>(BASE, data),
};
