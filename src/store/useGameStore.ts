// src/store/useGameStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GameState {
  // Gamification Data
  xp: number;
  level: number;
  isFocusing: boolean;
  totalTasksCompleted: number;
  totalFocusMinutes: number;
  
  // Profile Data (Baru)
  userName: string;
  userTitle: string; // Misal: "Computer Science Student"
  university: string;
  
  // Actions
  addXP: (amount: number) => void;
  setFocusing: (status: boolean) => void;
  incrementTaskCount: () => void;
  addFocusMinutes: (minutes: number) => void;
  updateProfile: (name: string, title: string, uni: string) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Defaults
      xp: 0,
      level: 1,
      isFocusing: false,
      totalTasksCompleted: 0,
      totalFocusMinutes: 0,
      
      // Default Profile
      userName: "Mahasiswa",
      userTitle: "Level 1 Learner",
      university: "Universitas Atlas",

      addXP: (amount) => {
        const currentXP = get().xp + amount;
        const currentLevel = get().level;
        const xpNeeded = currentLevel * 100;

        if (currentXP >= xpNeeded) {
          set({ xp: currentXP - xpNeeded, level: currentLevel + 1 });
          alert(`🎉 Level Up! Anda sekarang Level ${currentLevel + 1}`);
        } else {
          set({ xp: currentXP });
        }
      },

      setFocusing: (status) => set({ isFocusing: status }),
      incrementTaskCount: () => set((state) => ({ totalTasksCompleted: state.totalTasksCompleted + 1 })),
      addFocusMinutes: (minutes) => set((state) => ({ totalFocusMinutes: state.totalFocusMinutes + minutes })),
      
      // Action Update Profile
      updateProfile: (name, title, uni) => set({ userName: name, userTitle: title, university: uni }),
    }),
    {
      name: 'atlas-game-storage',
    }
  )
);