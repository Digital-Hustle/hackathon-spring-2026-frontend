import { SourceStatus, SourceType } from "../model/types/source";
import type { SourceDto } from "../api/dto";
import type { Source } from "../model/types/source";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

const MIME_TO_SOURCE_TYPE: Record<string, SourceType> = {
  "application/pdf": SourceType.PDF,
  "application/msword": SourceType.DOC,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    SourceType.DOCX,
  "text/plain": SourceType.TXT,
};

function resolveSourceType(contentType: string): SourceType {
  return MIME_TO_SOURCE_TYPE[contentType] ?? SourceType.TXT;
}

const VALID_STATUSES = new Set<string>(Object.values(SourceStatus));

function mapStatus(raw?: string): SourceStatus {
  if (raw && VALID_STATUSES.has(raw)) return raw as SourceStatus;
  return SourceStatus.PROCESSED;
}

export function mapSourceDto(dto: SourceDto): Source {
  return {
    id: dto.id,
    title: dto.originalName,
    type: resolveSourceType(dto.contentType),
    size: dto.size ? formatFileSize(dto.size) : null,
    status: mapStatus(dto.status),
    includedInContext: dto.isActive ?? true,
    createdAt: dto.createdAt,
  };
}
