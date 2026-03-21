export interface GetWorkspaceAudioResponseDto {
  id: string;
  workspace_id: string;
  audio_url: string;
  duration_seconds: number;
}

export interface CreateWorkspaceAudioRequestDto {
  source_ids: string[];
}

export interface CreateWorkspaceAudioResponseDto {
  id: string;
  workspace_id: string;
  audio_url: string;
  duration_seconds: number;
}
