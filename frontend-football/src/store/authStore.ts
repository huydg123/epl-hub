import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, name: string, role?: 'user' | 'admin') => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (email, name, role = 'user') => {
        const dummyToken = 'mock_jwt_token_' + Math.random().toString(36).substring(7);
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', dummyToken);
        }
        set({
          user: { id: 'u1', email, name, role },
          token: dummyToken,
          isAuthenticated: true,
        });
      },
      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
        }
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'footballhub-auth',
    }
  )
);
