import { usePathname, useRouter } from 'expo-router';
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Simulate a slight delay to allow layout to mount
    const timeout = setTimeout(() => {
      setIsReady(true);
    }, 100); // short delay

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    if (!user && pathname !== '/login') {
      router.replace('/login');
    }

    if (user && pathname === '/login') {
      router.replace('/(tabs)/home');
    }
  }, [user, isReady]);

  const login = () => setUser({ name: 'Demo' });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
