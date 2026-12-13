export const AUTH_TOKEN_KEY = 'habitflow-token';
export const SESSION_EXPIRED_EVENT = 'habitflow:session-expired';

let expirationSignaled = false;

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setAuthToken(token) {
  if (typeof token !== 'string' || !token.trim()) {
    throw new Error('The authentication response did not include a session token.');
  }
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  expirationSignaled = false;
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function expireAuthSession() {
  clearAuthToken();
  if (expirationSignaled) return;
  expirationSignaled = true;
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}
