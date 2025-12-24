
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

// Predefined users for testing purposes
export const MOCK_USERS: User[] = [
  {
    name: 'Admin User',
    email: 'admin@aguardi.com',
    role: 'admin',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmm7cIuMjD8wmISQHZ8n5-m-Fkivgxxb93a9KVMNuou-M7L2c-LS5Gzl8SHWUAV5HwNGtrstIoULBo133Ft4MXz0gfsEMO0cCsiK39ZED5wFkQ-1EILl59qwUzgBBdS2Nufr0kFChvukBFkJQkNf9SxzTonStD-sD6b5z0us3xKLE58eBQE-l3s2r4zZU9NfI-RWroAdZBfJb1mIbYbaxZy2ZW-JY2qXHQ-DCrj-GaBq8bVQWluig3NaR6ysD89QxgSNPyCGu_2XE7'
  },
  {
    name: 'Maria Garcia',
    email: 'maria.garcia@gmail.com',
    role: 'client',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcDRkGdYGvjHeLL75p2bVXzk77bHlT1Xv_F7o82Ez1enQazgkqJdekS7bnvDXYFjPMaT3VPcMv3TKiNGbMG40koLovgkd3gXAbP5artP5QqndGseb80ajcys2fMlDm7YXbGVMVhfB1IS1yHhZ3KsDrWKASmPB4e_kdIPKeASW2vnLkPHU6Zr3mnYZvrlgs9rm-fjEE3NwoKmBdgV6wFNQoVUWANaRfcZEsSwp3p6wTYGFX0397fIhWl-G4OUlARag3n-cDTY0qu9lP'
  },
  {
    name: 'Juan Perez',
    email: 'juan.perez@hotmail.com',
    role: 'client',
    avatar: undefined // No avatar for testing default icon
  }
];

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('aguardi_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // 1. Check if it matches a mock user
    const mockUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    let newUser: User;

    if (mockUser) {
      newUser = mockUser;
    } else {
      // 2. Fallback logic for random emails
      if (email.includes('admin') || email.includes('aguardi')) {
        newUser = {
          name: 'Admin User',
          email: email,
          role: 'admin',
          avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmm7cIuMjD8wmISQHZ8n5-m-Fkivgxxb93a9KVMNuou-M7L2c-LS5Gzl8SHWUAV5HwNGtrstIoULBo133Ft4MXz0gfsEMO0cCsiK39ZED5wFkQ-1EILl59qwUzgBBdS2Nufr0kFChvukBFkJQkNf9SxzTonStD-sD6b5z0us3xKLE58eBQE-l3s2r4zZU9NfI-RWroAdZBfJb1mIbYbaxZy2ZW-JY2qXHQ-DCrj-GaBq8bVQWluig3NaR6ysD89QxgSNPyCGu_2XE7'
        };
      } else {
        newUser = {
          name: email.split('@')[0],
          email: email,
          role: 'client',
        };
      }
    }

    setUser(newUser);
    localStorage.setItem('aguardi_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aguardi_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
