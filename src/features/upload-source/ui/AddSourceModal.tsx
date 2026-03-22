import { AlertCircle, Upload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/ui/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/Dialog/Dialog";
import { useUploadSourceMutation } from "../api/mutations";

interface AddSourceModalProps {
  workspaceId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ALLOWED_EXTENSIONS = new Set(["pdf", "doc", "docx", "txt"]);
const MAX_FILE_SIZE_MB = 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

function validateFile(file: File): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return `Неподдерживаемый формат «.${ext}». Допустимые: PDF, DOC, DOCX, TXT.`;
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `Файл слишком большой (${(file.size / (1024 * 1024)).toFixed(1)} МБ). Максимум ${MAX_FILE_SIZE_MB} МБ.`;
  }

  if (file.size === 0) {
    return "Файл пустой. Выберите другой файл.";
  }

  return null;
}

export function AddSourceModal({ workspaceId, open, onOpenChange }: AddSourceModalProps) {
  const { t } = useTranslation("workspace");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useUploadSourceMutation(workspaceId);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const error = validateFile(file);
    if (error) {
      setValidationError(error);
      setSelectedFile(null);
      return;
    }

    setValidationError(null);
    setSelectedFile(file);
  }, []);

  const resetState = useCallback(() => {
    setSelectedFile(null);
    setValidationError(null);
    uploadMutation.reset();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [uploadMutation]);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next) resetState();
      onOpenChange(next);
    },
    [onOpenChange, resetState],
  );

  const handleClose = useCallback(() => {
    handleOpenChange(false);
  }, [handleOpenChange]);

  const handleSubmit = useCallback(() => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    uploadMutation.mutate(formData, {
      onSuccess: () => handleClose(),
    });
  }, [selectedFile, uploadMutation, handleClose]);

  const hasError = validationError || uploadMutation.isError;
  const errorMessage =
    validationError ?? (uploadMutation.isError ? t("uploadError") : null);

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("addSource")}</DialogTitle>
          <DialogDescription>
            {t("uploadDescription", { maxSize: MAX_FILE_SIZE_MB })}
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
              {selectedFile ? selectedFile.name : t("clickToSelectFile")}
            </span>
          </button>

          {hasError && errorMessage && (
            <div className="bg-destructive/10 mt-3 flex items-start gap-2 rounded-lg px-3 py-2">
              <AlertCircle className="text-destructive mt-0.5 h-4 w-4 shrink-0" />
              <p className="text-destructive text-xs">{errorMessage}</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
          >
            {t("cancel")}
          </Button>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={uploadMutation.isPending || !selectedFile || !!validationError}
            loading={uploadMutation.isPending}
          >
            {t("add")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
