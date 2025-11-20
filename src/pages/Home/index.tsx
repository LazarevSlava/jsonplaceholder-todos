import React from "react";
import styles from "./Home.module.css";
import { useUsers } from "../../hooks/useUsers";
import { useUserSelection } from "../../hooks/useUserSelection";
import { UserCard } from "../../components/UserCard/UserCard";
import { TodoPanel } from "../../components/Todo/Todo";

export const HomePage: React.FC = () => {
  const { users, loading, error } = useUsers();
  const { selectedUserId, setUser } = useUserSelection();

  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <h1 className={styles.title}>JSONPlaceholder TODOs</h1>
        <p className={styles.subtitle}>
          Select a user to view and filter their TODO list.
        </p>
      </header>

      <section className={styles.content}>
        <div className={styles.column}>
          <h2 className={styles.columnTitle}>Users</h2>

          {loading && <div className={styles.spinner}></div>}

          {error && <p className={styles.error}>Failed to load users.</p>}

          {!loading && !error && (!users || users.length === 0) && (
            <p>No users found.</p>
          )}

          {!loading && !error && users && users.length > 0 && (
            <div>
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isSelected={user.id === selectedUserId}
                  onSelect={() => setUser(user.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className={styles.column}>
          <TodoPanel />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
