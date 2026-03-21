import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { sourceApi } from "./sourceApi";
import { mapSourceDto } from "../lib/mapSourceDto";
import { MOCK_SOURCES } from "../model/mocks/sourceMocks";
import type { Source } from "../model/types/source";

const sourceKeys = {
  all: ["sources"] as const,
  list: (workspaceId: string) => [...sourceKeys.all, workspaceId] as const,
};

export function useSourcesQuery(workspaceId: string) {
  return useQuery({
    queryKey: sourceKeys.list(workspaceId),
    queryFn: async (): Promise<Source[]> => {
      const { data } = await sourceApi.getSources(workspaceId);
      return data.items.map(mapSourceDto);
    },
    enabled: !!workspaceId,
    initialData: MOCK_SOURCES,
    initialDataUpdatedAt: 0,
    retry: false,
  });
}

export function useUploadSourceMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => sourceApi.uploadSource(workspaceId, formData),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: sourceKeys.list(workspaceId) });
    },
  });
}

export function useToggleSourceMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    // TODO: убрать .catch когда бэкенд будет готов
    mutationFn: ({ sourceId, isSelected }: { sourceId: string; isSelected: boolean }) =>
      sourceApi
        .updateSourceContext(workspaceId, sourceId, {
          is_selected: isSelected,
        })
        .catch(() => {}),
    onMutate: async ({ sourceId, isSelected }) => {
      await qc.cancelQueries({ queryKey: sourceKeys.list(workspaceId) });

      const previous = qc.getQueryData<Source[]>(sourceKeys.list(workspaceId));

      qc.setQueryData<Source[]>(sourceKeys.list(workspaceId), (old) =>
        old?.map((s) =>
          s.id === sourceId ? { ...s, includedInContext: isSelected } : s,
        ),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(sourceKeys.list(workspaceId), context.previous);
      }
    },
  });
}

export function useToggleAllSourcesMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    // TODO: убрать .catch когда бэкенд будет готов
    mutationFn: ({
      sourceIds,
      isSelected,
    }: {
      sourceIds: string[];
      isSelected: boolean;
    }) =>
      sourceApi
        .bulkUpdateSourceContext(workspaceId, {
          source_ids: sourceIds,
          is_selected: isSelected,
        })
        .catch(() => {}),
    onMutate: async ({ isSelected }) => {
      await qc.cancelQueries({ queryKey: sourceKeys.list(workspaceId) });

      const previous = qc.getQueryData<Source[]>(sourceKeys.list(workspaceId));

      qc.setQueryData<Source[]>(sourceKeys.list(workspaceId), (old) =>
        old?.map((s) => ({ ...s, includedInContext: isSelected })),
      );

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(sourceKeys.list(workspaceId), context.previous);
      }
    },
  });
}
