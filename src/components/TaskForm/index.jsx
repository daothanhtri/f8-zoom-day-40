import React, { useState, useEffect, useRef } from "react";
import styles from "./TaskForm.module.scss";

function TaskForm({
  initialData = { title: "" },
  onSubmit,
  submitText,
  isLoading,
  error,
}) {
  const [title, setTitle] = useState(initialData.title);
  const [validationError, setValidationError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    setTitle(initialData.title);
  }, [initialData.title]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setValidationError("Title cannot be empty.");
      return;
    }
    setValidationError("");
    onSubmit({ title: trimmedTitle });
  };

  return (
    <form className={styles.taskForm} onSubmit={handleSubmit}>
      {validationError && <p className={styles.error}>{validationError}</p>}
      {error && <p className={styles.error}>Error: {error}</p>}
      <div className={styles.formGroup}>
        <label htmlFor="title">Task Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
          ref={inputRef}
          className={styles.inputField}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className={styles.submitButton}
      >
        {isLoading ? "Processing..." : submitText}
      </button>
    </form>
  );
}

export default TaskForm;
