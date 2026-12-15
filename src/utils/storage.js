/**
 * Safe browser storage helpers with JSON error recovery.
 */

function getDefaultStorage() {
  return typeof globalThis !== 'undefined' && globalThis.localStorage
    ? globalThis.localStorage
    : null;
}

/**
 * Reads and parses a JSON value from storage, returning fallback on missing or corrupt data.
 */
export function readStorageJson(key, fallback, storage = getDefaultStorage()) {
  if (!storage || typeof storage.getItem !== 'function') return fallback;
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined || raw === '') return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Serializes and writes a JSON value to storage safely without throwing on quota errors.
 */
export function writeStorageJson(key, value, storage = getDefaultStorage()) {
  if (!storage || typeof storage.setItem !== 'function') return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
