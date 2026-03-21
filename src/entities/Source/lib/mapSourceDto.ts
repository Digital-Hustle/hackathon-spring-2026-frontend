import type { SourceDto } from "../api/dto";
import type { Source, SourceType } from "../model/types/source";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

export function mapSourceDto(dto: SourceDto): Source {
  return {
    id: dto.id,
    title: dto.title,
    type: dto.type as SourceType,
    size: dto.size !== null ? formatFileSize(dto.size) : null,
    includedInContext: dto.is_selected,
    createdAt: dto.created_at,
  };
}
