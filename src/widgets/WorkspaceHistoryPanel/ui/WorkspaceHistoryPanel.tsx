import { useCallback, useMemo } from "react";
import { useSourcesQuery } from "@/entities/Source";
import {
  useInfiniteHistoryQuery,
  useSendRequestMutation,
} from "@/entities/WorkspaceMessage";
import { RequestInput } from "@/features/send-workspace-request";
import { HistoryList } from "./HistoryList";
import { WorkspaceSubHeader } from "./WorkspaceSubHeader";

interface WorkspaceHistoryPanelProps {
  workspaceId: string;
  emoji: string;
  title: string;
  updatedAt: string;
  onTitleChange?: (newTitle: string) => void;
}

export function WorkspaceHistoryPanel({
  workspaceId,
  emoji,
  title,
  updatedAt,
  onTitleChange,
}: WorkspaceHistoryPanelProps) {
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteHistoryQuery(workspaceId);
  const { data: sources = [] } = useSourcesQuery(workspaceId);
  const sendRequest = useSendRequestMutation(workspaceId);

  const messages = useMemo(() => {
    if (!data) return [];
    return [...data.pages].reverse().flatMap((p) => p.items);
  }, [data]);

  const selectedSourceIds = sources.filter((s) => s.includedInContext).map((s) => s.id);

  const handleSend = useCallback(
    (content: string) => {
      sendRequest.mutate({
        content,
        source_ids: selectedSourceIds,
      });
    },
    [sendRequest, selectedSourceIds],
  );

  return (
    <div className="relative z-10 flex min-w-0 flex-1 flex-col">
      <WorkspaceSubHeader
        emoji={emoji}
        title={title}
        updatedAt={updatedAt}
        selectedSourceCount={selectedSourceIds.length}
        onTitleChange={onTitleChange}
      />

      <HistoryList
        messages={messages}
        isPending={sendRequest.isPending}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={() => fetchNextPage()}
      />

      <RequestInput
        onSend={handleSend}
        isPending={sendRequest.isPending}
      />
    </div>
  );
}
