interface SpringSortDto {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface WorkspaceDto {
  id: string;
  title: string;
  cardType: string;
  icon: string | null;
  type: string | null;
  createdAt?: string;
  isFavourite?: boolean;
  tag?: string | null;
}

export interface WorkspacesPageDto {
  content: (WorkspaceDto | null)[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: SpringSortDto;
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  sort: SpringSortDto;
}

export interface GetWorkspacesResponseDto {
  workspacesPage: WorkspacesPageDto;
}

export type CreateWorkspaceResponseDto = WorkspaceDto;

export interface UpdateWorkspaceRequestDto {
  title?: string;
  emoji?: string;
  isFavourite?: boolean;
}

export interface WorkspaceListQueryParams {
  page?: number;
  size?: number;
}
