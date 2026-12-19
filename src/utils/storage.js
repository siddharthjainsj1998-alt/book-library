const STORAGE_KEY = 'bookheart_library_v4';

export function loadLibrary(fallbackBooks) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackBooks;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return fallbackBooks;
  } catch {
    return fallbackBooks;
  }
}

export function saveLibrary(books) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch {
    // Gracefully ignore storage quota issues
  }
}

export function resetLibrary() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
