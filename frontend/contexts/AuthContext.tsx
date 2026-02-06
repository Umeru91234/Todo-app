'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getToken } from '@/lib/auth-client';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  updateAuthState: (newToken: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const storedToken = getToken();
      if (storedToken) {
        setIsAuthenticated(true);
        setToken(storedToken);
      } else {
        setIsAuthenticated(false);
        setToken(null);
      }
      setIsLoading(false);
    };

    checkAuth();

    // Listen for storage events to update auth state across tabs
    const handleStorageChange = () => {
      const newToken = getToken();
      if (newToken) {
        setIsAuthenticated(true);
        setToken(newToken);
      } else {
        setIsAuthenticated(false);
        setToken(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const updateAuthState = (newToken: string | null) => {
    if (newToken) {
      setIsAuthenticated(true);
      setToken(newToken);
    } else {
      setIsAuthenticated(false);
      setToken(null);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, token, updateAuthState }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}