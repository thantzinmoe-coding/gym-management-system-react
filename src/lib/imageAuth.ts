import Cookies from 'js-cookie';

/**
 * Request options for downloading a picture.
 * Pictures kept on our own backend need the login token; pictures on another host (Cloudinary)
 * are public, and sending our token there would leak it and fail the browser's CORS check.
 */
const API_BASE = String(import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');
const LOCAL_HTTP_URL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i;

export function resolveImageUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1' &&
    LOCAL_HTTP_URL.test(trimmed)
  ) {
    // Legacy localhost URLs saved during local development cannot be fetched from HTTPS production.
    return null;
  }
  return trimmed;
}

export function imageFetchInit(url: string, token?: string): RequestInit {
  const ownBackend = !!API_BASE && url.startsWith(API_BASE);
  return ownBackend && token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}

export async function fetchImageBlobUrl(
  url?: string | null,
  token: string | undefined = Cookies.get('token'),
): Promise<string | null> {
  const safeUrl = resolveImageUrl(url);
  if (!safeUrl) return null;
  try {
    const response = await fetch(safeUrl, imageFetchInit(safeUrl, token));
    if (!response.ok) return null;
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}
