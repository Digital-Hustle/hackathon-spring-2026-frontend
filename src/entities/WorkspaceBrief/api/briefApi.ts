import { $test } from "@/shared/api/api";
import type { CreateReportRequestDto, ReportResponseDto } from "./dto";

const BASE = "api/v1/report";

export const briefApi = {
  getReport: (workspaceId: string) =>
    $test.get<ReportResponseDto>(`${BASE}/${workspaceId}`),

  createReport: (data: CreateReportRequestDto) =>
    $test.post<ReportResponseDto>(BASE, data),
};
