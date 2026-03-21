import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { PaginatedResponse } from "@/shared/types/pagination";
import { messageApi } from "./messageApi";
import { mapMessageDto } from "../lib/mapMessageDto";
import { getMockMessagesPage } from "../model/mocks/messageMocks";
import { MessageRole, MessageStatus } from "../model/types/workspaceMessage";
import type { SendWorkspaceRequestDto } from "./dto";
import type { WorkspaceMessage } from "../model/types/workspaceMessage";
import type { InfiniteData } from "@tanstack/react-query";

const MESSAGES_PAGE_SIZE = 10;

const messageKeys = {
  all: ["workspace-messages"] as const,
  history: (workspaceId: string) => [...messageKeys.all, workspaceId] as const,
};

type MessagesInfiniteData = InfiniteData<PaginatedResponse<WorkspaceMessage>, number>;

export function useInfiniteHistoryQuery(workspaceId: string) {
  return useInfiniteQuery({
    queryKey: messageKeys.history(workspaceId),
    queryFn: async ({ pageParam }): Promise<PaginatedResponse<WorkspaceMessage>> => {
      try {
        const { data } = await messageApi.getHistory(workspaceId, {
          page: pageParam,
          limit: MESSAGES_PAGE_SIZE,
        });
        return {
          items: data.items.map(mapMessageDto),
          total: data.total,
          page: data.page,
          limit: data.limit,
        };
      } catch {
        return getMockMessagesPage(pageParam, MESSAGES_PAGE_SIZE);
      }
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.limit < lastPage.total ? lastPage.page + 1 : undefined,
    enabled: !!workspaceId,
  });
}

export function useSendRequestMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: SendWorkspaceRequestDto) =>
      messageApi.sendRequest(workspaceId, data),
    onMutate: async (data) => {
      await qc.cancelQueries({
        queryKey: messageKeys.history(workspaceId),
      });

      const previous = qc.getQueryData<MessagesInfiniteData>(
        messageKeys.history(workspaceId),
      );

      const optimisticUserMessage: WorkspaceMessage = {
        id: `temp-${Date.now()}`,
        role: MessageRole.USER,
        content: data.content,
        createdAt: new Date().toISOString(),
        sourceReferences: [],
        status: MessageStatus.PENDING,
      };

      qc.setQueryData<MessagesInfiniteData>(messageKeys.history(workspaceId), (old) => {
        if (!old) return old;

        const firstPage = old.pages[0];
        if (!firstPage) return old;

        return {
          ...old,
          pages: [
            {
              ...firstPage,
              items: [...firstPage.items, optimisticUserMessage],
              total: firstPage.total + 1,
            },
            ...old.pages.slice(1),
          ],
        };
      });

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(messageKeys.history(workspaceId), context.previous);
      }
    },
    onSettled: () => {
      void qc.invalidateQueries({
        queryKey: messageKeys.history(workspaceId),
      });
    },
  });
}
