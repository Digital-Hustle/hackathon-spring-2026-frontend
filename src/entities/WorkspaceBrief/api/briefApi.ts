import { $api } from "@/shared/api/api";
import type { CreateReportRequestDto, ReportResponseDto } from "./dto";

const BASE = "api/v1/report";

export const briefApi = {
  getReport: (workspaceId: string) =>
    $api.get<ReportResponseDto>(`${BASE}/${workspaceId}`),

  createReport: (data: CreateReportRequestDto) =>
    $api.post<ReportResponseDto>(BASE, data),
};
