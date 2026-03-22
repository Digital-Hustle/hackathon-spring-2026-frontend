import { Check, ChevronLeft, PanelLeft, PanelRight, Pencil } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getRouteMain } from "@/shared/const/router";

interface WorkspaceSubHeaderProps {
  icon: string | null;
  title: string;
  selectedSourceCount: number;
  canToggleStudio?: boolean;
  onTitleChange?: (newTitle: string) => void;
  onToggleSourcesPanel?: () => void;
  onToggleStudioPanel?: () => void;
}

export function WorkspaceSubHeader({
  icon,
  title,
  selectedSourceCount,
  canToggleStudio = true,
  onTitleChange,
  onToggleSourcesPanel,
  onToggleStudioPanel,
}: WorkspaceSubHeaderProps) {
  const { t } = useTranslation("workspace");
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(title);
  }, [title]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleSave = useCallback(() => {
    const trimmed = draft.trim();
    setIsEditing(false);

    if (!trimmed || trimmed === title) {
      setDraft(title);
      return;
    }

    onTitleChange?.(trimmed);
  }, [draft, title, onTitleChange]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSave();
      }
      if (e.key === "Escape") {
        setDraft(title);
        setIsEditing(false);
      }
    },
    [handleSave, title],
  );

  return (
    <div className="border-border/50 bg-card/30 flex h-14 flex-shrink-0 items-center justify-between border-b px-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xl leading-none">{icon ?? "📝"}</span>
          <div>
            {isEditing ? (
              <div className="flex items-center gap-1.5">
                <input
                  ref={inputRef}
                  id="workspace-title-edit"
                  name="workspace-title"
                  autoComplete="off"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={handleSave}
                  onKeyDown={handleKeyDown}
                  className="text-foreground/90 bg-muted/50 border-border h-7 rounded-lg border px-2 text-sm font-bold focus:outline-none"
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleSave}
                  className="text-primary hover:bg-primary/10 rounded-md p-1 transition-colors"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="group flex items-center gap-1.5"
              >
                <h1 className="text-foreground/90 text-sm leading-tight font-bold">
                  {title || t("newWorkspace")}
                </h1>
                <Pencil className="text-muted-foreground/30 group-hover:text-muted-foreground h-3 w-3 transition-colors" />
              </button>
            )}
          </div>
        </div>

        {selectedSourceCount > 0 && (
          <div className="bg-primary/10 border-primary/20 text-primary flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold">
            <span className="bg-primary h-1.5 w-1.5 animate-pulse rounded-full" />
            {t("sourcesCount", { count: selectedSourceCount })}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleSourcesPanel}
          className="text-muted-foreground hover:bg-muted/30 hover:text-foreground inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
          aria-label={t("toggleLeftPanel")}
        >
          <PanelLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggleStudioPanel}
          disabled={!canToggleStudio}
          className="text-muted-foreground hover:bg-muted/30 hover:text-foreground inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-30"
          aria-label={t("toggleRightPanel")}
          title={canToggleStudio ? undefined : t("uploadAtLeastOneFile")}
        >
          <PanelRight className="h-4 w-4" />
        </button>

        <Link
          to={getRouteMain()}
          className="text-muted-foreground hover:bg-muted/30 hover:text-foreground flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          {t("dashboard")}
        </Link>
      </div>
    </div>
  );
}
