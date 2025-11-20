import React from 'react';
import styles from './styles';
import { useTodo } from './useTodo';

export const TodoPanel: React.FC = () => {
    const {
        userId,
        todos,
        loading,
        error,
        hideCompleted,
        toggleHideCompleted,
    } = useTodo();

    if (!userId) {
        return (
            <section className={styles.root}>
                <p className={styles.status}>
                    Select a user to view their TODOs.
                </p>
            </section>
        );
    }

    return (
        <section className={styles.root}>
            <header className={styles.header}>
                <h2 className={styles.title}>TODOs</h2>
                <label className={styles.filter}>
                    <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={hideCompleted}
                        onChange={toggleHideCompleted}
                    />
                    Hide completed
                </label>
            </header>
            {loading && (
                <p className={styles.status}>
                    Loading TODOs for selected user…
                </p>
            )}

            {error && (
                <p className={`${styles.status} ${styles.error}`}>{error}</p>
            )}

            {!loading && !error && (!todos || todos.length === 0) && (
                <p className={styles.status}>No TODOs found for this user.</p>
            )}

            {!loading && !error && todos && todos.length > 0 && (
                <ul className={styles.list}>
                    {todos.map((todo) => (
                        <li key={todo.id} className={styles.item}>
                            <input
                                type="checkbox"
                                className={styles.itemCheckbox}
                                checked={todo.completed}
                                readOnly
                            />
                            <span
                                className={`${styles.itemTitle} ${
                                    todo.completed ? styles.itemCompleted : ''
                                }`}
                            >
                                {todo.title}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default TodoPanel;
