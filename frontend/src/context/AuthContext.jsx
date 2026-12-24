import { createContext, useContext, useState } from 'react';
import api from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const clearSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const saveSession = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const login = async (email, password) => {
    clearSession(); // don't send an old token with the login request
    const response = await api.post('/auth/login', {
      email: email.trim(),
      password,
    });
    return saveSession(response.data);
  };

  const register = async (userData) => {
    clearSession();
    const response = await api.post('/auth/register', userData);
    return saveSession(response.data);
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}