// src/store/useUIStore.ts
import { create } from 'zustand';

interface DialogOptions {
  title: string;
  message: string;
  type?: 'info' | 'confirm' | 'danger' | 'success';
  onConfirm?: () => void;
}

interface UIState {
  isOpen: boolean;
  options: DialogOptions;
  showDialog: (opts: DialogOptions) => void;
  closeDialog: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isOpen: false,
  options: { title: '', message: '' },
  showDialog: (opts) => set({ isOpen: true, options: opts }),
  closeDialog: () => set({ isOpen: false }),
}));