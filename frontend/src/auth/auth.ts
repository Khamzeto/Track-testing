const STORAGE_KEY = 'tm_is_authed';
const TOKEN_KEY = 'tm_token';

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(STORAGE_KEY, '1');
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthed(): boolean {
  return localStorage.getItem(STORAGE_KEY) === '1';
}

export function getToken(): string | undefined {
  return localStorage.getItem(TOKEN_KEY) || undefined;
}
