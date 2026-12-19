// Either connect directly to an explicitly configured origin or use the
// local web server's same-origin proxy in dev, preview and the Docker image.
export const API_URL = import.meta.env.VITE_API_URL?.trim() || "/api";
