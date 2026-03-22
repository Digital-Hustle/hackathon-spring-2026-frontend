import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { briefApi } from "./briefApi";
import type { WorkspaceBrief } from "../model/types/workspaceBrief";

export const briefKeys = {
  all: ["workspace-brief"] as const,
  detail: (workspaceId: string) => [...briefKeys.all, workspaceId] as const,
};

export function useWorkspaceBriefQuery(workspaceId: string) {
  return useQuery({
    queryKey: briefKeys.detail(workspaceId),
    queryFn: async (): Promise<WorkspaceBrief | null> => {
      try {
        const { data } = await briefApi.getReport(workspaceId);
        return data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
    enabled: !!workspaceId,
    retry: false,
  });
}
