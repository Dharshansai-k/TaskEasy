import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import authService from '../services/authService.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const acceptSession = useCallback(({ token, user: nextUser }) => {
    localStorage.setItem('TaskEasy_token', token);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('TaskEasy_token');
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;
    if (!localStorage.getItem('TaskEasy_token')) {
      setLoading(false);
      return () => { active = false; };
    }

    authService.me()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('TaskEasy_token');
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    login: async (credentials) => acceptSession(await authService.login(credentials)),
    register: async (details) => acceptSession(await authService.register(details)),
    logout
  }), [user, loading, acceptSession, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
