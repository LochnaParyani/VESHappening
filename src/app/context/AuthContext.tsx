import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../data/api';

// Adjusted User interface to match backend
export interface User {
  _id?: string;
  name: string;
  email: string;
  role: 'Student' | 'Council' | 'Faculty' | 'Admin';
  department?: string;
  year?: string;
  rollNo?: string;
  token?: string;
  avatar?: string;
}

export type UserRole = 'Student' | 'Council' | 'Faculty' | 'Admin';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on initial render
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<User | null> => {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      const loggedInUser: User = response.data;
      
      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      return loggedInUser;
    } catch (error) {
      console.error("Login failed:", error);
      alert('Invalid email or password. Please try again.');
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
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
