// src/store/useAcademyStore.ts
import { create } from 'zustand';

// WAJIB ADA kata kunci 'export' di sini
export interface Subject {
  id: string;
  title: string;
  color: string;
  lecturer?: string;
  room?: string;
  schedule?: string;
}

// WAJIB ADA kata kunci 'export' di sini juga
export interface Container {
  id: string;
  title: string;
  type: string;
  subjects: Subject[];
}

interface AcademyState {
  containers: Container[];
  isLoading: boolean;
  fetchContainers: () => Promise<void>;
  addContainer: (title: string) => Promise<void>;
  addSubject: (containerId: string, title: string) => Promise<void>;
}

export const useAcademyStore = create<AcademyState>((set, get) => ({
  containers: [],
  isLoading: false,

  fetchContainers: async () => {
    set({ isLoading: true });
    try {
      // Cek apakah API tersedia
      if (!window.api || !window.api.getContainers) {
        console.warn("API belum siap.");
        set({ isLoading: false });
        return;
      }
      const data = await window.api.getContainers();
      set({ containers: data || [] });
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      set({ containers: [] });
    } finally {
      set({ isLoading: false });
    }
  },

  addContainer: async (title: string) => {
    try {
      if (!window.api) return;
      await window.api.createContainer(title);
      await get().fetchContainers();
    } catch (error) {
      console.error("Gagal membuat semester:", error);
    }
  },

  addSubject: async (containerId: string, title: string) => {
    try {
      if (!window.api) return;
      await window.api.createSubject(containerId, title);
      await get().fetchContainers();
    } catch (error) {
      console.error("Gagal membuat subject:", error);
    }
  }
}));