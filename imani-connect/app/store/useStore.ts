import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Announcement, Note } from '../types/models';

interface ImaniState {
  notes: Note[];
  announcements: Announcement[];
  addNote: (note: Note) => void;
  addAnnouncement: (a: Announcement) => void;
  clearAll: () => void;
}

export const useImaniStore = create<ImaniState>()(
  persist(
    (set, get) => ({
      notes: [],
      announcements: [],
      addNote: (note) => set({ notes: [note, ...get().notes] }),
      addAnnouncement: (a) => set({ announcements: [a, ...get().announcements] }),
      clearAll: () => set({ notes: [], announcements: [] }),
    }),
    {
      name: 'imani:store',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => ({ notes: state.notes, announcements: state.announcements }),
    }
  )
);