const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function loginRequest(username: string, password: string): Promise<string> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    throw new Error('Invalid credentials');
  }
  const data = (await res.json()) as { token: string };
  return data.token;
}
