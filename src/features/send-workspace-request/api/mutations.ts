import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { messageKeys, MessageRole, MessageStatus } from "@/entities/WorkspaceMessage";
import type { WorkspaceMessage } from "@/entities/WorkspaceMessage";
import type { SendMessageRequestDto } from "@/entities/WorkspaceMessage/api/dto";
import { messageApi } from "@/entities/WorkspaceMessage/api/messageApi";
import type { PaginatedResponse } from "@/shared/types/pagination";
import type { InfiniteData } from "@tanstack/react-query";

type MessagesInfiniteData = InfiniteData<PaginatedResponse<WorkspaceMessage>, number>;

export function useSendMessageMutation(workspaceId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: SendMessageRequestDto) =>
      messageApi.sendMessage(workspaceId, data),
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
      toast.error("Не удалось отправить сообщение");
    },
    onSettled: () => {
      void qc.invalidateQueries({
        queryKey: messageKeys.history(workspaceId),
      });
    },
  });
}
