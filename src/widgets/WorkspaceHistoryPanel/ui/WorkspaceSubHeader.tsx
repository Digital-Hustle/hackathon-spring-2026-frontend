import { Check, ChevronLeft, Pencil } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getRouteMain } from "@/shared/const/router";

interface WorkspaceSubHeaderProps {
  emoji: string;
  title: string;
  updatedAt: string;
  selectedSourceCount: number;
  onTitleChange?: (newTitle: string) => void;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function WorkspaceSubHeader({
  emoji,
  title,
  updatedAt,
  selectedSourceCount,
  onTitleChange,
}: WorkspaceSubHeaderProps) {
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
          <span className="text-xl leading-none">{emoji || "📝"}</span>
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
                  {title || "Новое пространство"}
                </h1>
                <Pencil className="text-muted-foreground/30 group-hover:text-muted-foreground h-3 w-3 transition-colors" />
              </button>
            )}
            <p className="text-muted-foreground/50 text-[10px]">
              {formatDate(updatedAt)}
            </p>
          </div>
        </div>

        {selectedSourceCount > 0 && (
          <div className="bg-primary/10 border-primary/20 text-primary flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold">
            <span className="bg-primary h-1.5 w-1.5 animate-pulse rounded-full" />
            {selectedSourceCount} источников
          </div>
        )}
      </div>

      <Link
        to={getRouteMain()}
        className="text-muted-foreground hover:bg-muted/30 hover:text-foreground flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs transition-colors"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Дашборд
      </Link>
    </div>
  );
}
