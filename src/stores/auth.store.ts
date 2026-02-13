import { create } from 'zustand';
import { User, UserRole } from '@/types/user';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  activeRole: UserRole;

  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  activeRole: 'creator',

  setUser: (user) => set({
    user,
    isAuthenticated: !!user,
    isLoading: false,
    activeRole: user?.role ?? 'creator',
  }),
  setLoading: (isLoading) => set({ isLoading }),
  switchRole: (activeRole) => set({ activeRole }),
  logout: () => set({
    user: null,
    isAuthenticated: false,
    activeRole: 'creator',
  }),
}));
