import React from "react";
import styles from "./Error.module.css";

export const ErrorPage: React.FC = () => {
  return (
    <main className={styles.root}>
      <div className={styles.card}>
        <h1 className={styles.title}>Something went wrong</h1>
        <p className={styles.message}>
          An unexpected error occurred. Please try again later.
        </p>
      </div>
    </main>
  );
};

export default ErrorPage;
