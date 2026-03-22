export interface SourceDto {
  id: string;
  originalName: string;
  contentType: string;
  size: number;
  status: string;
  workspaceId: string;
  createdAt: string;
}

export interface GetSourcesResponseDto {
  documents: SourceDto[];
}

export interface UploadSourceResponseDto {
  id: string;
  originalName: string;
  size: number | null;
  status: string;
  workspaceId: string;
  createdAt: string;
}
