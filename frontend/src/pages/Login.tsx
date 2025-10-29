import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setToken } from '@/auth/auth';
import { loginRequest } from '@/api/authApi';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await loginRequest(username.trim(), password.trim());
      setToken(token);
      window.location.href = '/';
    } catch (err) {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-surface border border-border rounded-2xl p-6 shadow-xl">
        <h1 className="text-2xl font-semibold text-text-primary mb-1">Вход</h1>
        <p className="text-sm text-text-secondary mb-6">Используйте admin / admin</p>
        {error && (
          <div className="mb-4 text-sm text-destructive bg-destructive-bg rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="w-full rounded-lg bg-background border border-border px-3 py-2 text-text-primary placeholder-text-tertiary focus:outline-none focus:border-border-hover"
            placeholder="Логин"
            value={username}
            onChange={e => setUsername(e.target.value)}
            autoFocus
          />
          <input
            className="w-full rounded-lg bg-background border border-border px-3 py-2 text-text-primary placeholder-text-terтиary focus:outline-none focus:border-border-hover"
            placeholder="Пароль"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-white text-black font-semibold rounded-lg py-2 hover:opacity-90 transition"
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
