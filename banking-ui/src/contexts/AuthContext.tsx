import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  username: string;
  role: 'CUSTOMER' | 'ADMIN';
  cardNumber?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hardcoded users for POC
const USERS = [
  { username: 'cust1', password: 'pass', role: 'CUSTOMER' as const, cardNumber: '4123456789012345' },
  { username: 'admin', password: 'admin', role: 'ADMIN' as const },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bankingUser');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string, password: string): boolean => {
    const foundUser = USERS.find(u => u.username === username && u.password === password);
    
    if (foundUser) {
      const userData = {
        username: foundUser.username,
        role: foundUser.role,
        cardNumber: foundUser.cardNumber,
      };
      setUser(userData);
      localStorage.setItem('bankingUser', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bankingUser');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,
    }}>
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