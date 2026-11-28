/**
 * Central API configuration and URL resolution helpers.
 *
 * Requirements:
 * 1. Uses `import.meta.env.VITE_API_URL` (stripping trailing slashes) as the base URL in production.
 * 2. Works whether VITE_API_URL is set with or without `/api` at the end:
 *    - "https://your-server.vercel.app"     -> API base: "https://your-server.vercel.app/api"
 *    - "https://your-server.vercel.app/api" -> API base: "https://your-server.vercel.app/api"
 * 3. Falls back to `/api` (via Vite proxy to http://localhost:5000) or 'http://localhost:5000/api' in local dev.
 */

/**
 * Returns the base URL for API endpoints.
 * Guaranteed to end with `/api` when an external origin is configured, or be `/api` in dev.
 */
export function getApiBaseUrl() {
  const raw = (import.meta.env.VITE_API_URL || '').trim();
  if (raw) {
    const clean = raw.replace(/\/+$/, '');
    return clean.endsWith('/api') ? clean : `${clean}/api`;
  }
  // Local development fallback — routed via Vite dev proxy to localhost:5000
  return '/api';
}

/**
 * Returns the root origin of the backend server (without trailing `/api`).
 * Useful for resolving relative uploaded asset paths (e.g., `/uploads/...`).
 */
export function getServerBaseUrl() {
  const raw = (import.meta.env.VITE_API_URL || '').trim();
  if (raw) {
    const clean = raw.replace(/\/+$/, '');
    return clean.endsWith('/api') ? clean.slice(0, -4) : clean;
  }
  return '';
}

/**
 * Resolves any endpoint string into a fully qualified API URL.
 * Handles endpoints with or without leading `/api`.
 *
 * @example
 * // If VITE_API_URL="https://server.vercel.app":
 * buildApiUrl('/api/auth/login')         // => "https://server.vercel.app/api/auth/login"
 * buildApiUrl('/auth/login')             // => "https://server.vercel.app/api/auth/login"
 * buildApiUrl('auth/login')              // => "https://server.vercel.app/api/auth/login"
 * buildApiUrl('/api/materials/proxy/1')  // => "https://server.vercel.app/api/materials/proxy/1"
 *
 * // If in local dev (VITE_API_URL not set):
 * buildApiUrl('/api/auth/login')         // => "/api/auth/login"
 * buildApiUrl('/auth/login')             // => "/api/auth/login"
 */
export function buildApiUrl(endpoint = '') {
  if (!endpoint) return getApiBaseUrl();

  // If already an absolute URL (e.g. external CDN or full URL), return untouched
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }

  const base = getApiBaseUrl();
  const normalized = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  if (base === '/api') {
    if (normalized.startsWith('/api/')) return normalized;
    if (normalized === '/api') return '/api';
    return `/api${normalized}`;
  }

  // Base is absolute: e.g. "https://server.vercel.app/api"
  if (normalized.startsWith('/api/')) {
    // Strip duplicate '/api' prefix so we don't end up with /api/api/...
    return `${base}${normalized.slice(4)}`;
  }
  if (normalized === '/api') {
    return base;
  }
  return `${base}${normalized}`;
}

/**
 * Resolves uploaded file URLs (Cloudinary CDN or local disk /uploads fallback).
 */
export function buildFileUrl(fileUrl, fallbackFilename = '', subfolder = 'materials') {
  if (fileUrl) {
    if (/^https?:\/\//i.test(fileUrl)) return fileUrl;
    const serverBase = getServerBaseUrl();
    const cleanPath = fileUrl.startsWith('/') ? fileUrl : `/${fileUrl}`;
    return serverBase ? `${serverBase}${cleanPath}` : cleanPath;
  }
  if (fallbackFilename) {
    const serverBase = getServerBaseUrl();
    const cleanPath = `/uploads/${subfolder}/${fallbackFilename}`;
    return serverBase ? `${serverBase}${cleanPath}` : cleanPath;
  }
  return '';
}
