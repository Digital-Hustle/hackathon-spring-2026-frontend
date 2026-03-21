import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { MessageBubble, MessageLoading } from "@/entities/WorkspaceMessage";
import type { WorkspaceMessage } from "@/entities/WorkspaceMessage";
import { useIntersectionObserver } from "@/shared/hooks/useIntersectionObserver";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { EmptyHistory } from "./EmptyHistory";

interface HistoryListProps {
  messages: WorkspaceMessage[];
  isPending: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
}

export function HistoryList({
  messages,
  isPending,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: HistoryListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef(0);
  const isInitialMount = useRef(true);
  const prevMessageCount = useRef(messages.length);

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      endRef.current?.scrollIntoView({ behavior: "instant" });
      isInitialMount.current = false;
      prevMessageCount.current = messages.length;
      return;
    }

    const isNewMessage = messages.length > prevMessageCount.current;
    const addedAtEnd = isNewMessage && !isFetchingNextPage;

    if (addedAtEnd || isPending) {
      scrollToBottom();
    }

    prevMessageCount.current = messages.length;
  }, [messages.length, isPending, isFetchingNextPage, scrollToBottom]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || !isFetchingNextPage) return;

    prevScrollHeightRef.current = container.scrollHeight;
  }, [isFetchingNextPage]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || isFetchingNextPage) return;

    if (prevScrollHeightRef.current > 0) {
      const diff = container.scrollHeight - prevScrollHeightRef.current;
      container.scrollTop += diff;
      prevScrollHeightRef.current = 0;
    }
  }, [messages.length, isFetchingNextPage]);

  const loadOlderRef = useIntersectionObserver(onLoadMore, {
    enabled: hasNextPage && !isFetchingNextPage,
    rootMargin: "100px",
  });

  return (
    <div
      ref={containerRef}
      className="hide-scrollbar min-h-0 flex-1 space-y-6 overflow-auto px-6 py-6 pb-44 lg:px-10"
    >
      {isFetchingNextPage && (
        <div className="flex justify-center py-3">
          <Spinner />
        </div>
      )}

      <div
        ref={loadOlderRef}
        className="h-1"
      />

      {messages.length === 0 && !isPending && <EmptyHistory />}

      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
        />
      ))}

      {isPending && <MessageLoading />}

      <div ref={endRef} />
    </div>
  );
}
