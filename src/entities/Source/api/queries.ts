import { useQuery } from "@tanstack/react-query";
import { sourceApi } from "./sourceApi";
import { mapSourceDto } from "../lib/mapSourceDto";
import { SourceStatus } from "../model/types/source";
import type { Source } from "../model/types/source";

const POLLING_INTERVAL_MS = 5000;

export const sourceKeys = {
  all: ["sources"] as const,
  list: (workspaceId: string) => [...sourceKeys.all, workspaceId] as const,
};

export function useSourcesQuery(workspaceId: string) {
  return useQuery({
    queryKey: sourceKeys.list(workspaceId),
    queryFn: async (): Promise<Source[]> => {
      const { data } = await sourceApi.getSources(workspaceId);
      return data.documents.map(mapSourceDto);
    },
    enabled: !!workspaceId,
    retry: false,
    refetchInterval: (query) => {
      const hasPending = query.state.data?.some((s) => s.status === SourceStatus.PENDING);
      return hasPending ? POLLING_INTERVAL_MS : false;
    },
  });
}
