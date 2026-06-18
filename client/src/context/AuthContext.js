import React, { createContext, useContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getProfile().then((res) => setUser(res.data)).catch(() => { localStorage.removeItem('token'); }).finally(() => setLoading(false));
    } else setLoading(false);
  }, []);

  const signin = async (creds) => {
    try {
      const res = await authService.login(creds);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Logged in');
      return res;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  const signup = async (data) => {
    try {
      const res = await authService.register(data);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Registered');
      return res;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  const signout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
