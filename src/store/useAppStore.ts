// src/store/useGameStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GameState {
  xp: number;
  level: number;
  isFocusing: boolean;
  addXP: (amount: number) => void;
  setFocusing: (status: boolean) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      level: 1,
      isFocusing: false,

      addXP: (amount) => {
        const currentXP = get().xp + amount;
        const currentLevel = get().level;
        
        // Rumus sederhana: Level naik setiap 100 XP * Level saat ini
        const xpNeeded = currentLevel * 100;

        if (currentXP >= xpNeeded) {
          set({ 
            xp: currentXP - xpNeeded, 
            level: currentLevel + 1 
          });
          // Bisa tambahkan efek suara level up nanti di sini
          alert(`🎉 Level Up! Anda sekarang Level ${currentLevel + 1}`);
        } else {
          set({ xp: currentXP });
        }
      },

      setFocusing: (status) => set({ isFocusing: status }),
    }),
    {
      name: 'atlas-game-storage', // Simpan di LocalStorage
    }
  )
);