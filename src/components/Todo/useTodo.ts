import { useEffect, useState } from "react";
import { fetchTodosByUser } from "../../api/todos";
import type { Todo } from "../../api/todos";
import { useUserSelectionStore } from "../../store/userSelection";

export function useTodo() {
  const selectedUserId = useUserSelectionStore((s) => s.selectedUserId);

  const [todos, setTodos] = useState<Todo[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [hideCompleted, setHideCompleted] = useState(() => {
    return sessionStorage.getItem("hideCompleted") === "true";
  });

  const toggleHideCompleted = () => {
    const next = !hideCompleted;
    sessionStorage.setItem("hideCompleted", String(next));
    setHideCompleted(next);
  };

  useEffect(() => {
    setHideCompleted(false);
    sessionStorage.setItem("hideCompleted", "false");
  }, [selectedUserId]);

  useEffect(() => {
    const id = selectedUserId;

    if (typeof id !== "number" || Number.isNaN(id)) {
      setTodos(null);
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchTodosByUser(id);

        if (!cancelled) {
          setTodos(data);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Failed to load todos";
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [selectedUserId]);

  const filteredTodos = hideCompleted
    ? (todos?.filter((t) => !t.completed) ?? null)
    : todos;

  return {
    userId: selectedUserId,
    todos: filteredTodos,
    rawTodos: todos,
    loading,
    error,
    hideCompleted,
    toggleHideCompleted,
  };
}
