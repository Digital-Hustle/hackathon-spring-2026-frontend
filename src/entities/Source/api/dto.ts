export interface SourceDto {
  id: string;
  title: string;
  type: string;
  size: number | null;
  is_selected: boolean;
  created_at: string;
}

export interface GetSourcesResponseDto {
  items: SourceDto[];
}

export interface UploadSourceRequestDto {
  file?: File;
  url?: string;
  type: string;
}

export interface UploadSourceResponseDto {
  id: string;
  title: string;
  type: string;
  size: number | null;
  created_at: string;
}

export interface UpdateSourceContextDto {
  is_selected: boolean;
}

export interface BulkUpdateSourceContextDto {
  is_selected: boolean;
  source_ids: string[];
}
