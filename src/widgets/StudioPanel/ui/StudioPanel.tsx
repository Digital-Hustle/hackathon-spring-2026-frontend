import { ChevronLeft, PanelRightClose, Plus, StickyNote, Zap } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { NoteListItem, useWorkspaceNotesQuery } from "@/entities/WorkspaceNote";
import { WorkspaceNoteEditor } from "@/features/edit-workspace-note";
import {
  useCreateNoteMutation,
  useDeleteNoteMutation,
} from "@/features/manage-workspace-notes";
import { StudioToolsGrid } from "./StudioToolsGrid";

interface StudioPanelProps {
  workspaceId: string;
  onToggleCollapse?: () => void;
}

export function StudioPanel({ workspaceId, onToggleCollapse }: StudioPanelProps) {
  const { t } = useTranslation("workspace");
  const { data: notes = [] } = useWorkspaceNotesQuery(workspaceId);
  const createNote = useCreateNoteMutation(workspaceId);
  const deleteNote = useDeleteNoteMutation(workspaceId);

  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  const openNote = notes.find((n) => n.id === openNoteId);

  const handleCreate = useCallback(() => {
    const emptyContent = {
      type: "doc" as const,
      content: [{ type: "paragraph" as const }],
    };
    createNote.mutate(emptyContent, {
      onSuccess: (res) => {
        setOpenNoteId(res.data.id);
      },
    });
  }, [createNote]);

  const handleDelete = useCallback(
    (noteId: string) => {
      deleteNote.mutate(noteId);
      if (openNoteId === noteId) setOpenNoteId(null);
    },
    [deleteNote, openNoteId],
  );

  return (
    <aside className="border-border/50 bg-card/30 flex h-full min-w-0 flex-col border-l backdrop-blur-2xl">
      <div className="border-border/50 relative overflow-hidden border-b p-4">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-yellow-500/6 to-transparent" />
        <div className="relative flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-yellow-500/20">
            <Zap className="h-4 w-4 text-yellow-400" />
          </div>
          <div>
            <span className="text-foreground/90 text-sm font-bold">{t("studio")}</span>
            <p className="text-muted-foreground/50 text-[10px]">{t("contentTools")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="text-muted-foreground hover:bg-muted hover:text-foreground shrink-0 rounded-full p-1.5 transition-colors"
          aria-label={t("hideStudioPanel")}
        >
          <PanelRightClose className="h-4 w-4" />
        </button>
      </div>

      <div className="hide-scrollbar flex-1 overflow-auto">
        <StudioToolsGrid workspaceId={workspaceId} />

        <div className="border-border/50 mx-3 border-t" />

        <div className="p-3">
          {openNoteId && openNote ? (
            <>
              <div className="mb-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOpenNoteId(null)}
                  className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1 transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <StickyNote className="text-muted-foreground/50 h-3.5 w-3.5" />
                <span className="text-muted-foreground min-w-0 flex-1 truncate text-xs font-semibold">
                  {openNote.title}
                </span>
              </div>
              <WorkspaceNoteEditor
                key={openNoteId}
                workspaceId={workspaceId}
                noteId={openNoteId}
              />
            </>
          ) : (
            <>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <StickyNote className="text-muted-foreground/50 h-3.5 w-3.5" />
                  <span className="text-muted-foreground text-xs font-semibold">
                    {t("notes")}
                  </span>
                  <span className="bg-muted text-muted-foreground rounded-full px-1.5 py-0.5 text-[10px]">
                    {notes.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCreate}
                  className="bg-primary/12 hover:bg-primary/20 text-primary rounded-lg p-1.5 transition-colors"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              <div className="space-y-1.5">
                {notes.length === 0 && (
                  <p className="text-muted-foreground/30 py-4 text-center text-[11px]">
                    {t("noNotesYet")}
                  </p>
                )}
                {notes.map((note) => (
                  <NoteListItem
                    key={note.id}
                    note={note}
                    onOpen={setOpenNoteId}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
