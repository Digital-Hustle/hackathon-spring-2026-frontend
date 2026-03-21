export interface MessageDto {
  id: string;
  is_user: boolean;
  content: string;
  created_at: string;
  source_references: number[];
}

export interface GetWorkspaceHistoryResponseDto {
  items: MessageDto[];
  total: number;
  page: number;
  limit: number;
}

export interface SendWorkspaceRequestDto {
  content: string;
  source_ids: string[];
}

export interface SendWorkspaceRequestResponseDto {
  id: string;
  content: string;
  is_user: boolean;
  created_at: string;
  source_references: number[];
}
