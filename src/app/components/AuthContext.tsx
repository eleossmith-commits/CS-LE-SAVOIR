import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'parent' | 'teacher' | 'admin' | 'visitor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Données de démonstration
const mockUsers: User[] = [
  { id: '1', name: 'Marie Dupont', email: 'eleve@ecole.fr', role: 'student' },
  { id: '2', name: 'Jean Martin', email: 'parent@ecole.fr', role: 'parent' },
  { id: '3', name: 'Sophie Bernard', email: 'prof@ecole.fr', role: 'teacher' },
  { id: '4', name: 'Pierre Admin', email: 'admin@ecole.fr', role: 'admin' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    // Simulation de connexion
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
