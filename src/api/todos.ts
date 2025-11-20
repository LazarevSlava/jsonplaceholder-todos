export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export async function fetchTodosByUser(userId: number | null): Promise<Todo[]> {
  if (userId === null) {
    return [];
  }

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos?userId=${userId}`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
}
