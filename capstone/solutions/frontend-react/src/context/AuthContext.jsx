import { createContext, useContext, useState } from 'react';
import { api } from '../api.js';

// "Context" lets ANY component read the logged-in user without passing props down many levels.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => JSON.parse(localStorage.getItem('fh_auth') || 'null'));

  const save = (value) => {
    setAuth(value);
    if (value) localStorage.setItem('fh_auth', JSON.stringify(value));
    else localStorage.removeItem('fh_auth');
  };

  const login = async (email, password) => save(await api('/auth/login', { method: 'POST', body: { email, password } }));
  const signup = async (name, email, password) => save(await api('/auth/signup', { method: 'POST', body: { name, email, password } }));
  const logout = () => save(null);

  return (
    <AuthContext.Provider value={{ user: auth?.user, token: auth?.token, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
