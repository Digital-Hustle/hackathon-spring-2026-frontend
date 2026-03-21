export interface GetWorkspaceResponseDto {
  id: string;
  title: string;
  emoji: string;
  created_at: string;
  updated_at: string;
  favorite: boolean;
  size_type: string;
  tags: string[];
}

export interface GetWorkspacesResponseDto {
  items: GetWorkspaceResponseDto[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateWorkspaceResponseDto {
  id: string;
  title: string;
  emoji: string;
  created_at: string;
  updated_at: string;
  favorite: boolean;
  size_type: string;
  tags: string[];
}

export interface UpdateWorkspaceRequestDto {
  title?: string;
  emoji?: string;
}
