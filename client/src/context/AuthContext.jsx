import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('cx_token'));
  const [loading, setLoading] = useState(true);

  // On mount: re-hydrate user from stored token
  useEffect(() => {
    const stored = localStorage.getItem('cx_token');
    if (!stored) {
      setLoading(false);
      return;
    }

    fetch(buildApiUrl('/auth/me'), {
      headers: { Authorization: `Bearer ${stored}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Invalid token');
        return res.json();
      })
      .then((data) => {
        setUser(data.user);
        setToken(stored);
      })
      .catch(() => {
        localStorage.removeItem('cx_token');
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await fetch(buildApiUrl('/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');

    localStorage.setItem('cx_token', data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('cx_token');
    setToken(null);
    setUser(null);
  }, []);

  const authFetch = useCallback(
    async (url, options = {}) => {
      const fullUrl = buildApiUrl(url);
      const res = await fetch(fullUrl, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401) {
        logout();
        throw new Error('Session expired');
      }
      return res;
    },
    [token, logout]
  );

  const isAdmin = user?.role === 'admin';
  const isTeamLead = user?.role === 'team_lead';
  const isAdminOrLead = isAdmin || isTeamLead;

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, authFetch, isAdmin, isTeamLead, isAdminOrLead }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
