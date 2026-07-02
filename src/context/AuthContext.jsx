import { createContext, useContext, useMemo, useState } from 'react';
import { authService } from '../services/authService.js';

const AuthContext = createContext(null);

const readUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem('edgetwin_user'));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);
  const [token, setToken] = useState(() => sessionStorage.getItem('edgetwin_token'));

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    sessionStorage.setItem('edgetwin_token', response.token);
    sessionStorage.setItem('edgetwin_user', JSON.stringify(response.user));
    setToken(response.token);
    setUser(response.user);
    return response;
  };

  const logout = () => {
    sessionStorage.removeItem('edgetwin_token');
    sessionStorage.removeItem('edgetwin_user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, isAuthenticated: Boolean(token), login, logout }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
