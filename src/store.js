import { defaultState, normalize } from './model.js';

export const STORAGE_KEY = 'zenko-asbest-portal-v1';

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return normalize(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function save(state) {
  state.meta = { ...(state.meta || {}), updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return { ok: false, fejl: 'Kunne ikke gemme i browseren. Eksportér JSON, så data ikke går tabt.' };
  }
}

export function resetStore() {
  localStorage.removeItem(STORAGE_KEY);
}
