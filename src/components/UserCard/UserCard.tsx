import React from "react";
import type { User } from "../../api/users";
import styles from "./UserCard.module.css";

interface UserCardProps {
  user: User;
  isSelected: boolean;
  onSelect: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  isSelected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.cardSelected : ""}`}
      onClick={onSelect}
    >
      <div className={styles.header}>
        <span className={styles.username}>@{user.username}</span>
        <span className={styles.name}>{user.name}</span>
      </div>

      <div className={styles.actions}>
        <span className={styles.showTodos}>Show TODOs</span>
      </div>
    </button>
  );
};

export default UserCard;
