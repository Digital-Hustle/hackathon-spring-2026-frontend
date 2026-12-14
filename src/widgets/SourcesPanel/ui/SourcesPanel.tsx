import { Database, PanelLeftClose, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { SourceListItem, SourceStatus, useSourcesQuery } from "@/entities/Source";
import { SourceSearchInput, filterSources } from "@/features/search-sources";
import {
  ToggleAllSourcesButton,
  useToggleSourceMutation,
  useToggleAllSourcesMutation,
} from "@/features/toggle-source-context";
import { AddSourceModal } from "@/features/upload-source";

interface SourcesPanelProps {
  workspaceId: string;
  onToggleCollapse?: () => void;
}

export function SourcesPanel({ workspaceId, onToggleCollapse }: SourcesPanelProps) {
  const { t } = useTranslation("workspace");
  const { data: sources = [] } = useSourcesQuery(workspaceId);
  const toggleSource = useToggleSourceMutation(workspaceId);
  const toggleAll = useToggleAllSourcesMutation(workspaceId);

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = useMemo(
    () => filterSources(sources, searchQuery),
    [sources, searchQuery],
  );

  const readySources = sources.filter(
    (source) => source.status === SourceStatus.PROCESSED,
  );
  const selectedCount = readySources.filter((source) => source.includedInContext).length;
  const allSelected = readySources.length > 0 && selectedCount === readySources.length;

  const handleToggleSource = (sourceId: string, isSelected: boolean) => {
    toggleSource.mutate({ sourceId, isSelected });
  };

  const handleToggleAll = (isSelected: boolean) => {
    toggleAll.mutate({
      sourceIds: readySources.map((source) => source.id),
      isSelected,
    });
  };

  return (
    <>
      <aside className="bg-card flex h-full min-w-0 flex-col border-r">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="relative flex items-center gap-2">
            <div className="bg-primary/20 flex h-8 w-8 items-center justify-center rounded-xl">
              <Database className="text-primary h-4 w-4" />
            </div>
            <h2 className="text-sm font-semibold">{t("sources")}</h2>
          </div>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="text-muted-foreground hover:bg-muted hover:text-foreground shrink-0 rounded-full p-1.5 transition-colors"
            aria-label={t("hideSourcesPanel")}
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>

        <SourceSearchInput
          value={searchQuery}
          onChange={setSearchQuery}
        />

        {readySources.length > 0 && (
          <ToggleAllSourcesButton
            selectedCount={selectedCount}
            totalCount={readySources.length}
            allSelected={allSelected}
            onToggleAll={handleToggleAll}
          />
        )}

        <div className="hide-scrollbar flex-1 space-y-2 overflow-auto px-3 py-3">
          {filtered.length === 0 && (
            <div className="text-muted-foreground/40 py-8 text-center text-xs">
              {searchQuery ? t("nothingFound") : t("noSourcesYet")}
            </div>
          )}
          {filtered.map((source) => (
            <SourceListItem
              key={source.id}
              source={source}
              onToggle={handleToggleSource}
            />
          ))}
        </div>

        <div className="border-border/50 border-t p-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="border-border/60 bg-muted/20 text-muted-foreground hover:border-primary/30 hover:bg-muted/30 hover:text-foreground flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-2.5 text-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            {t("addSource")}
          </button>
        </div>
      </aside>

      <AddSourceModal
        workspaceId={workspaceId}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}
