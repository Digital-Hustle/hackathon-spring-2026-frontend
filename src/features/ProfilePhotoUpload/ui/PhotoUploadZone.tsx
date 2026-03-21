import { Camera, Loader2 } from "lucide-react";
import type { ChangeEvent, RefObject } from "react";

type PhotoUploadZoneProps = {
  isUploading: boolean;
  error?: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onPickFile: () => void;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function PhotoUploadZone(props: PhotoUploadZoneProps) {
  const { isUploading, error, fileInputRef, onPickFile, onFileChange } = props;

  return (
    <>
      <button
        type="button"
        onClick={onPickFile}
        disabled={isUploading}
        className="absolute inset-0 flex items-center justify-center rounded-[30px] bg-black/0 text-white/0 transition hover:bg-black/25 hover:text-white disabled:cursor-not-allowed"
      >
        {isUploading ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <Camera className="h-6 w-6" />
        )}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={onFileChange}
      />

      {error ? (
        <p className="text-destructive absolute -bottom-6 left-0 text-xs whitespace-nowrap">
          {error}
        </p>
      ) : null}
    </>
  );
}
