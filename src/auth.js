export const PASS_HASH = '6f4f3174be233de44ed1dbf6c8825d21e3bca86df0d61f5f09ce6cb6207c82a9';
export const GATE_KEY = 'zenko-asbest-gate';

export async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function passwordMatches(password) {
  const hash = await sha256(password);
  return hash === PASS_HASH;
}
