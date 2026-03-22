import { WorkSpaceSize } from "../model/consts/workSpace";
import type { WorkspaceDto } from "../api/dto";
import type { Workspace } from "../model/types/workSpace";

const VALID_CARD_TYPES = new Set<string>(Object.values(WorkSpaceSize));

function isValidCardType(value: string): value is WorkSpaceSize {
  return VALID_CARD_TYPES.has(value);
}

export function mapWorkspaceDto(dto: WorkspaceDto): Workspace {
  return {
    id: dto.id,
    title: dto.title,
    cardType: isValidCardType(dto.cardType) ? dto.cardType : WorkSpaceSize.MEDIUM,
    icon: dto.icon ?? null,
    createdAt: dto.createdAt ?? new Date().toISOString(),
    isFavourite: dto.isFavourite ?? false,
    type: dto.type ?? null,
    tag: dto.tag ?? null,
  };
}

function isValidWorkspaceDto(item: unknown): item is WorkspaceDto {
  if (typeof item !== "object" || item === null) return false;
  const obj = item as Record<string, unknown>;
  return typeof obj.id === "string" && typeof obj.title === "string";
}

export function mapWorkspacesFromDto(
  content: (WorkspaceDto | null | undefined)[] | null | undefined,
): Workspace[] {
  if (!Array.isArray(content)) return [];
  return content.filter(isValidWorkspaceDto).map(mapWorkspaceDto);
}
