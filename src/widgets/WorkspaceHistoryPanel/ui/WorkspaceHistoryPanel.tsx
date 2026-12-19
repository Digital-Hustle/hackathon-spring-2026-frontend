import { useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SourceStatus, useSourcesQuery } from "@/entities/Source";
import { useInfiniteHistoryQuery } from "@/entities/WorkspaceMessage";
import { RequestInput, useSendMessageMutation } from "@/features/send-workspace-request";
import { HistoryList } from "./HistoryList";
import { WorkspaceSubHeader } from "./WorkspaceSubHeader";

interface WorkspaceHistoryPanelProps {
  workspaceId: string;
  icon: string | null;
  title: string;
  canToggleStudio?: boolean;
  onTitleChange?: (newTitle: string) => void;
  onToggleSourcesPanel?: () => void;
  onToggleStudioPanel?: () => void;
}

export function WorkspaceHistoryPanel({
  workspaceId,
  icon,
  title,
  canToggleStudio,
  onTitleChange,
  onToggleSourcesPanel,
  onToggleStudioPanel,
}: WorkspaceHistoryPanelProps) {
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteHistoryQuery(workspaceId);
  const { data: sources = [] } = useSourcesQuery(workspaceId);
  const sendMessage = useSendMessageMutation(workspaceId);

  const messages = useMemo(() => {
    if (!data) return [];
    // Gateway returns newest-first pages, and newest-first messages in each page.
    return [...data.pages].reverse().flatMap((p) => [...p.items].reverse());
  }, [data]);

  const { t } = useTranslation("workspace");
  const readySources = sources.filter(
    (source) => source.status === SourceStatus.PROCESSED,
  );
  const selectedSourceCount = readySources.filter(
    (source) => source.includedInContext,
  ).length;
  const disabledReason =
    selectedSourceCount > 0
      ? undefined
      : t(sources.length === 0 ? "uploadAtLeastOneFile" : "selectReadySource");

  const handleSend = useCallback(
    (content: string) => {
      sendMessage.mutate({ content });
    },
    [sendMessage],
  );

  return (
    <div className="relative z-10 flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <WorkspaceSubHeader
        icon={icon}
        title={title}
        selectedSourceCount={selectedSourceCount}
        canToggleStudio={canToggleStudio}
        onTitleChange={onTitleChange}
        onToggleSourcesPanel={onToggleSourcesPanel}
        onToggleStudioPanel={onToggleStudioPanel}
      />

      <HistoryList
        messages={messages}
        isPending={sendMessage.isPending}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onLoadMore={() => fetchNextPage()}
      />

      <RequestInput
        onSend={handleSend}
        isPending={sendMessage.isPending}
        disabledReason={disabledReason}
      />
    </div>
  );
}
