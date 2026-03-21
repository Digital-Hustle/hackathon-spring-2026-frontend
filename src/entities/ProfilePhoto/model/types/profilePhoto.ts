export interface ProfilePhoto {
  id: string;
  originalFileName: string;
  url: string;
}

export interface ProfilePhotoUploadResponse {
  id: string;
  originalFileName: string;
  extension: string;
  fileSize: number;
  contentType: string;
}
