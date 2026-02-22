import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Gift } from "../types";

interface GiftsState {
  gifts: Gift[];
  addGift: (gift: Gift) => void;
  updateGiftStatus: (id: string, status: Gift["status"]) => void;
  getRecentGifts: (count?: number) => Gift[];
  clearGifts: () => void;
}

export const useGiftsStore = create<GiftsState>()(
  persist(
    (set, get) => ({
      gifts: [],

      addGift: (gift) =>
        set((state) => ({
          gifts: [gift, ...state.gifts],
        })),

      updateGiftStatus: (id, status) =>
        set((state) => ({
          gifts: state.gifts.map((g) => (g.id === id ? { ...g, status } : g)),
        })),

      getRecentGifts: (count = 5) => get().gifts.slice(0, count),

      clearGifts: () => set({ gifts: [] }),
    }),
    {
      name: "gift-history",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
