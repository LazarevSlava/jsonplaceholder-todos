import { useUserSelectionStore } from "../store/userSelection";

export function useUserSelection() {
  const selectedUserId = useUserSelectionStore((s) => s.selectedUserId);
  const setUser = useUserSelectionStore((s) => s.setUser);

  return {
    selectedUserId,
    setUser,
  };
}
