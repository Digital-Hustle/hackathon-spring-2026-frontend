import { type InfiniteData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import type { PaginatedResponse } from "@/shared/types/pagination";
import { workspaceApi } from "./api";
import { mapWorkspaceDto, mapWorkspacesFromDto } from "../lib/mappers";
import type { WorkspacesPageDto } from "./dto";
import type { Workspace } from "../model/types/workSpace";

const WORKSPACES_PAGE_SIZE = 6;

export const workspaceKeys = {
  all: ["workspace"] as const,
  list: () => [...workspaceKeys.all, "list"] as const,
  detail: (id: string) => [...workspaceKeys.all, id] as const,
};

export const infiniteListKey = [...workspaceKeys.list(), "infinite"];

export type InfiniteWorkspaces = InfiniteData<PaginatedResponse<Workspace>>;

function mapSpringPageToPaginated(page: WorkspacesPageDto): PaginatedResponse<Workspace> {
  return {
    items: mapWorkspacesFromDto(page.content),
    total: page.totalElements,
    page: page.number + 1,
    limit: page.size,
  };
}

export function updateWorkspaceInPages(
  old: InfiniteWorkspaces | undefined,
  id: string,
  updater: (ws: Workspace) => Workspace,
): InfiniteWorkspaces | undefined {
  if (!old) return old;
  return {
    ...old,
    pages: old.pages.map((page) => ({
      ...page,
      items: page.items.map((ws) => (ws.id === id ? updater(ws) : ws)),
    })),
  };
}

export function useWorkspacesQuery() {
  return useQuery({
    queryKey: workspaceKeys.list(),
    queryFn: async (): Promise<Workspace[]> => {
      const { data } = await workspaceApi.getWorkspaces();
      return mapWorkspacesFromDto(data.workspacesPage.content);
    },
    retry: false,
  });
}

export function useInfiniteWorkspacesQuery() {
  return useInfiniteQuery({
    queryKey: infiniteListKey,
    queryFn: async ({ pageParam }): Promise<PaginatedResponse<Workspace>> => {
      const { data } = await workspaceApi.getWorkspaces({
        page: pageParam - 1,
        size: WORKSPACES_PAGE_SIZE,
      });
      return mapSpringPageToPaginated(data.workspacesPage);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.limit < lastPage.total ? lastPage.page + 1 : undefined,
  });
}

export function useWorkspaceQuery(id: string) {
  return useQuery({
    queryKey: workspaceKeys.detail(id),
    queryFn: async (): Promise<Workspace> => {
      const { data } = await workspaceApi.getWorkspace(id);
      return mapWorkspaceDto(data);
    },
    enabled: !!id,
    retry: false,
  });
}
