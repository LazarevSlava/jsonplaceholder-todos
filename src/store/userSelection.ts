import { create } from "zustand";

export interface UserSelectionState {
  selectedUserId: number | null;
  setUser: (id: number | null) => void;
}

export const useUserSelectionStore = create<UserSelectionState>((set) => {
  const stored = sessionStorage.getItem("selectedUserId");
  const initial = stored ? Number(stored) : null;

  return {
    selectedUserId: initial,
    setUser: (id: number | null) => {
      if (id === null) {
        sessionStorage.removeItem("selectedUserId");
      } else {
        sessionStorage.setItem("selectedUserId", String(id));
      }

      set({ selectedUserId: id });
    },
  };
});
