const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("Не задан VITE_API_URL.");
}

export const API_URL = apiUrl;
