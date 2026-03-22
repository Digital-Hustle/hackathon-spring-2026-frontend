import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useWorkspaceNoteQuery } from "@/entities/WorkspaceNote";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { EditorToolbar } from "./EditorToolbar";
import { useUpdateNoteMutation } from "../api/mutations";
import type { JSONContent } from "@tiptap/react";

const AUTOSAVE_DELAY = 2000;

interface WorkspaceNoteEditorProps {
  workspaceId: string;
  noteId: string;
}

export function WorkspaceNoteEditor({ workspaceId, noteId }: WorkspaceNoteEditorProps) {
  const { t } = useTranslation("workspace");
  const { data: note, isLoading } = useWorkspaceNoteQuery(workspaceId, noteId);
  const updateNote = useUpdateNoteMutation(workspaceId, noteId);

  const handleSave = useCallback(
    (json: JSONContent) => {
      updateNote.mutate(json);
    },
    [updateNote],
  );

  const debouncedSave = useDebounce(handleSave, AUTOSAVE_DELAY);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: t("startWritingNote"),
      }),
    ],
    content: note?.contentJson ?? {
      type: "doc",
      content: [{ type: "paragraph" }],
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[200px] px-3 py-3 text-sm",
      },
    },
    onUpdate: ({ editor: e }) => {
      debouncedSave(e.getJSON());
    },
  });

  useEffect(() => {
    if (editor && note?.contentJson && !editor.isFocused) {
      editor.commands.setContent(note.contentJson);
    }
  }, [editor, note?.contentJson]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center px-3 py-8">
        <span className="text-muted-foreground/40 text-xs">{t("loadingNote")}</span>
      </div>
    );
  }

  return (
    <div className="border-border/50 bg-muted/20 overflow-hidden rounded-xl border">
      {editor && <EditorToolbar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}
