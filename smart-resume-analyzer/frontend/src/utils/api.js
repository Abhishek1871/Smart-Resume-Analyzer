/**
 * API helpers — backend is only available in local dev (Vite proxy).
 * Production Firebase Hosting serves static files only.
 */

export const isBackendAvailable = () => import.meta.env.DEV;

export const getBackendUrl = (path) => {
  if (!import.meta.env.DEV) return null;
  return path.startsWith('/') ? path : `/${path}`;
};

export const fetchBackend = async (path, options = {}) => {
  const url = getBackendUrl(path);
  if (!url) return null;

  try {
    const response = await fetch(url, options);
    if (!response.ok) return null;
    return response;
  } catch {
    return null;
  }
};

export const withTimeout = (promise, ms, label = 'Operation') =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out`)), ms)
    ),
  ]);
