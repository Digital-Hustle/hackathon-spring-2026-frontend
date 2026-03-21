import { StickyNote, Trash2 } from "lucide-react";
import type { WorkspaceNoteSummary } from "../model/types/workspaceNote";

interface NoteListItemProps {
  note: WorkspaceNoteSummary;
  onOpen: (noteId: string) => void;
  onDelete: (noteId: string) => void;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
}

export function NoteListItem({ note, onOpen, onDelete }: NoteListItemProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(note.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(note.id);
        }
      }}
      className="border-border/50 bg-muted/20 hover:bg-muted/50 hover:border-border group flex w-full cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition-all"
    >
      <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-yellow-500/15">
        <StickyNote className="h-3 w-3 text-yellow-400" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-foreground/90 truncate text-xs leading-snug font-medium">
          {note.title}
        </p>
        <p className="text-muted-foreground/50 mt-0.5 text-[10px]">
          {formatDate(note.updatedAt)}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(note.id);
        }}
        className="text-muted-foreground/30 hover:text-destructive flex-shrink-0 rounded-md p-1 opacity-0 transition-all group-hover:opacity-100"
      >
        <Trash2 className="h-3 w-3" />
      </button>
    </div>
  );
}
