import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('plp_user'));
    } catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem('plp_user', JSON.stringify(user));
    else localStorage.removeItem('plp_user');
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
};

export const useAuth = () => useContext(AuthContext);
