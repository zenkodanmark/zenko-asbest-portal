export const GATE_KEY = 'zenko-asbest-gate';
export const HASH_KEY = 'zenko-asbest-kodeord';

export async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function hasPassword() {
  try {
    return Boolean(localStorage.getItem(HASH_KEY));
  } catch {
    return false;
  }
}

export async function savePassword(password) {
  const hash = await sha256(password);
  localStorage.setItem(HASH_KEY, hash);
}

export async function passwordMatches(password) {
  const stored = localStorage.getItem(HASH_KEY);
  if (!stored) return false;
  const hash = await sha256(password);
  return hash === stored;
}

export function clearPassword() {
  localStorage.removeItem(HASH_KEY);
}
