import { useInfiniteQuery } from "@tanstack/react-query";
import type { PaginatedResponse } from "@/shared/types/pagination";
import { messageApi } from "./messageApi";
import { mapMessageDto } from "../lib/mapMessageDto";
import type { MessagesPageDto } from "./dto";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";

const MESSAGES_PAGE_SIZE = 10;

export const messageKeys = {
  all: ["workspace-messages"] as const,
  history: (workspaceId: string) => [...messageKeys.all, workspaceId] as const,
};

function mapSpringPageToPaginated(
  page: MessagesPageDto,
): PaginatedResponse<WorkspaceMessage> {
  return {
    items: page.content.map(mapMessageDto),
    total: page.totalElements,
    page: page.number + 1,
    limit: page.size,
  };
}

export function useInfiniteHistoryQuery(workspaceId: string) {
  return useInfiniteQuery({
    queryKey: messageKeys.history(workspaceId),
    queryFn: async ({ pageParam }): Promise<PaginatedResponse<WorkspaceMessage>> => {
      const { data } = await messageApi.getMessages(workspaceId, {
        page: pageParam - 1,
        size: MESSAGES_PAGE_SIZE,
      });
      return mapSpringPageToPaginated(data.messages);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.limit < lastPage.total ? lastPage.page + 1 : undefined,
    enabled: !!workspaceId,
  });
}
