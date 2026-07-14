import { create } from "zustand";
import type { FoodEntry } from "../types/FoodEntry";
import type { FoodLog } from "../types/FoodLog";

interface FoodLogStore {
  foodLogList: FoodLog[];
  foodLog: FoodLog;
  addEntry: (entry: FoodEntry) => void;
  removeEntry: (id: number) => void;
  incrementEntry: (id: number) => void;
  decrementEntry: (id: number) => void;
  clearEntries: () => void;
}

export const useFoodLogStore = create<FoodLogStore>()((set) => ({
  foodLogList: [],
  foodLog: { id: 1, entries: [], date: "29-06-2026" },
  // Adds a new entry. If the entry already exists then increment it by one.

  addEntry: (newEntry: FoodEntry) =>
    set((state) => {
      let updatedEntries;

      // Check if an entry with the same ID exists.
      const exists = state.foodLog.entries.some(
        (entry) =>
          entry.food.id === newEntry.food.id &&
          entry.timeStamp === newEntry.timeStamp,
      );

      // Increase the quantity by one if so
      if (exists) {
        updatedEntries = state.foodLog.entries.map((entry) =>
          entry.food.id === newEntry.food.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      } else {
        updatedEntries = [...state.foodLog.entries, newEntry];
      }

      // const updatedEntries = [...state.foodLog.entries, entry];

      return { foodLog: { ...state.foodLog, entries: updatedEntries } };
    }),

  // Removes an entry
  removeEntry: (id: number) =>
    set((state) => {
      const updatedEntries = state.foodLog.entries.filter(
        (entry) => entry.food.id !== id,
      );

      return { foodLog: { ...state.foodLog, entries: updatedEntries } };
    }),
  incrementEntry: (id: number) =>
    set((state) => {
      const updatedEntries = state.foodLog.entries.map((entry) =>
        entry.food.id === id
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry,
      );

      return { foodLog: { ...state.foodLog, entries: updatedEntries } };
    }),
  // Decrements an entry and completely removes the entry from the list if it reaches zero or less.
  decrementEntry: (id: number) =>
    set((state) => {
      const updatedEntries = state.foodLog.entries
        .map((entry) =>
          entry.food.id === id
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry,
        )
        .filter((entry) => entry.quantity > 0);

      return { foodLog: { ...state.foodLog, entries: updatedEntries } };
    }),
  clearEntries: () => set((state) => state),

  // clearFoodLog: ()
}));
