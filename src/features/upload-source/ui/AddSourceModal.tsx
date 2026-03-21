import { Upload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useUploadSourceMutation } from "@/entities/Source";
import { Button } from "@/shared/ui/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/Dialog/Dialog";

interface AddSourceModalProps {
  workspaceId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddSourceModal({ workspaceId, open, onOpenChange }: AddSourceModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useUploadSourceMutation(workspaceId);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setSelectedFile(file);
  }, []);

  const handleClose = useCallback(() => {
    onOpenChange(false);
    setSelectedFile(null);
  }, [onOpenChange]);

  const handleSubmit = useCallback(() => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    const ext = selectedFile.name.split(".").pop()?.toLowerCase() ?? "";
    const typeMap: Record<string, string> = {
      pdf: "pdf",
      doc: "doc",
      docx: "docx",
      txt: "txt",
    };
    formData.append("type", typeMap[ext] ?? "pdf");

    uploadMutation.mutate(formData, {
      onSuccess: () => handleClose(),
    });
  }, [selectedFile, uploadMutation, handleClose]);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Добавить источник</DialogTitle>
          <DialogDescription>
            Загрузите файл для анализа (PDF, DOC, DOCX, TXT)
          </DialogDescription>
        </DialogHeader>

        <div>
          <input
            ref={fileInputRef}
            id="source-file-upload"
            name="source-file"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="border-border/60 text-muted-foreground hover:border-primary/30 hover:bg-muted/30 flex w-full flex-col items-center gap-3 rounded-xl border-2 border-dashed px-4 py-8 transition-colors"
          >
            <Upload className="text-muted-foreground/50 h-8 w-8" />
            <span className="text-xs">
              {selectedFile ? selectedFile.name : "Нажмите для выбора файла"}
            </span>
          </button>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
          >
            Отмена
          </Button>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={uploadMutation.isPending || !selectedFile}
            loading={uploadMutation.isPending}
          >
            Добавить
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
