import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { PaginatedResponse } from "@/shared/types/pagination";
import { workspaceApi } from "./api";
import { MOCK_WORKSPACE, getMockWorkspacesPage } from "../model/mocks/workspaceMocks";
import type { UpdateWorkspaceRequestDto } from "./dto";
import type { WorkSpaceSize } from "../model/consts/workSpace";
import type { Workspace } from "../model/types/workSpace";

const WORKSPACES_PAGE_SIZE = 6;

const workspaceKeys = {
  all: ["workspace"] as const,
  list: () => [...workspaceKeys.all, "list"] as const,
  detail: (id: string) => [...workspaceKeys.all, id] as const,
};

function mapWorkspaceDto(dto: {
  id: string;
  title: string;
  emoji: string;
  created_at: string;
  updated_at: string;
  favorite: boolean;
  size_type: string;
  tags: string[];
}): Workspace {
  return {
    id: dto.id,
    title: dto.title,
    emoji: dto.emoji,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    favorite: dto.favorite,
    sizeType: dto.size_type as WorkSpaceSize,
    tags: dto.tags,
  };
}

export function useWorkspacesQuery() {
  return useQuery({
    queryKey: workspaceKeys.list(),
    queryFn: async (): Promise<Workspace[]> => {
      const { data } = await workspaceApi.getWorkspaces();
      return data.items.map(mapWorkspaceDto);
    },
    retry: false,
  });
}

export function useInfiniteWorkspacesQuery() {
  return useInfiniteQuery({
    queryKey: [...workspaceKeys.list(), "infinite"],
    queryFn: async ({ pageParam }): Promise<PaginatedResponse<Workspace>> => {
      try {
        const { data } = await workspaceApi.getWorkspaces({
          page: pageParam,
          limit: WORKSPACES_PAGE_SIZE,
        });
        return {
          items: data.items.map(mapWorkspaceDto),
          total: data.total,
          page: data.page,
          limit: data.limit,
        };
      } catch {
        return getMockWorkspacesPage(pageParam, WORKSPACES_PAGE_SIZE);
      }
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
    initialData: MOCK_WORKSPACE,
    initialDataUpdatedAt: 0,
    retry: false,
  });
}

export function useCreateWorkspaceMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (): Promise<Workspace> => {
      const { data } = await workspaceApi.createWorkspace();
      return mapWorkspaceDto(data);
    },
    onSuccess: (workspace) => {
      qc.setQueryData<Workspace>(workspaceKeys.detail(workspace.id), workspace);
      qc.invalidateQueries({ queryKey: workspaceKeys.list() });
    },
  });
}

export function useUpdateWorkspaceMutation(id: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateWorkspaceRequestDto) =>
      workspaceApi.updateWorkspace(id, data),
    onMutate: async (data) => {
      await qc.cancelQueries({ queryKey: workspaceKeys.detail(id) });

      const previous = qc.getQueryData<Workspace>(workspaceKeys.detail(id));

      qc.setQueryData<Workspace>(workspaceKeys.detail(id), (old) =>
        old
          ? {
              ...old,
              ...(data.title !== undefined && { title: data.title }),
              ...(data.emoji !== undefined && { emoji: data.emoji }),
              updatedAt: new Date().toISOString(),
            }
          : old,
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(workspaceKeys.detail(id), context.previous);
      }
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: workspaceKeys.list() });
    },
  });
}
