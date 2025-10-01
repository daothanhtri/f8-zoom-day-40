import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./TaskItem.module.scss";

function TaskItem({ task, onDelete, isDeleting }) {
  const navigate = useNavigate();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const handleEdit = () => {
    navigate(`/${task.id}/edit`);
  };

  const handleDeleteClick = () => {
    if (isConfirmingDelete) {
      onDelete(task.id);
      setIsConfirmingDelete(false);
    } else {
      setIsConfirmingDelete(true);

      setTimeout(() => setIsConfirmingDelete(false), 5000);
    }
  };

  return (
    <li className={styles.taskItem}>
      <span className={styles.taskTitle}>{task.title}</span>
      <div className={styles.buttons}>
        <button
          onClick={handleEdit}
          disabled={isDeleting}
          className={`${styles.button} ${styles.editButton}`}
          title="Edit Task"
        >
          Edit
        </button>
        {isConfirmingDelete ? (
          <button
            onClick={handleDeleteClick}
            disabled={isDeleting}
            className={`${styles.button} ${styles.confirmDeleteButton}`}
            title="Click again to confirm deletion"
          >
            Confirm Delete?
          </button>
        ) : (
          <button
            onClick={handleDeleteClick}
            disabled={isDeleting}
            className={`${styles.button} ${styles.deleteButton}`}
            title="Delete Task"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
