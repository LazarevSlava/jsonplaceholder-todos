import React from "react";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

export const NotFoundPage: React.FC = () => {
  return (
    <main className={styles.root}>
      <div className={styles.card}>
        <h1 className={styles.title}>404 — Page not found</h1>
        <p className={styles.message}>
          The page you are looking for does not exist.
        </p>
        <Link to="/" className={styles.link}>
          Go back home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
