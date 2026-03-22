export interface CreateReportRequestDto {
  workspaceId: string;
}

export interface ReportResponseDto {
  id: string;
  workspaceId: string;
  text: string;
}
