export type { WorkspaceAudio } from "./model/types/workspaceAudio";
export {
  useWorkspaceAudioQuery,
  useCreateAudioMutation,
  useRegenerateAudioMutation,
} from "./api/queries";
export type {
  GetWorkspaceAudioResponseDto,
  CreateWorkspaceAudioRequestDto,
  CreateWorkspaceAudioResponseDto,
} from "./api/dto";
