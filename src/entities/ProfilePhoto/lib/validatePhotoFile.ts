const MAX_FILE_SIZE = 15 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validatePhotoFile(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Допустимые форматы: JPEG, PNG, WebP";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Максимальный размер файла — 15 МБ";
  }

  return null;
}
