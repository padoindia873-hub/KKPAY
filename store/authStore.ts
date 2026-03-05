// store/authStore.ts
import { create } from 'zustand';
import { authService } from '@/services/authService';

type AuthState = {
  isAuthenticated: boolean;
  user: { phone?: string; name?: string } | null;
  isLoading: boolean;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true, // start true

  login: async (phone, otp) => {
    set({ isLoading: true });
    try {
      const response = await authService.verifyOtp(phone, otp);
      if (response.success) {
        set({ isAuthenticated: true, user: response.user, isLoading: false });
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch {
      set({ isLoading: false });
      return false;
    }
  },

  logout: () => {
    set({ isAuthenticated: false, user: null, isLoading: false });
  },

  checkAuth: async () => {
    set({ isLoading: true });
    // Mock delay (real mein storage check karoge)
    await new Promise(r => setTimeout(r, 800));
    set({ isLoading: false });
  },
}));