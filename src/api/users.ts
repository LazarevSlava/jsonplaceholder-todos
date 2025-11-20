export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export async function fetchUsers(): Promise<User[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    return res.json();
  } finally {
    clearTimeout(timeout);
  }
}
