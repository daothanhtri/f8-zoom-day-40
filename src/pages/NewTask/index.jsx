import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "../../libs/react-redux.jsx";
import { ADD_TASK, SET_ERROR } from "../../store/reducers/taskReducer";
import TaskForm from "../../components/TaskForm";
import styles from "./NewTask.module.scss";

const API_BASE_URL = "http://localhost:3000/tasks";

function NewTaskPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("NewTaskPage rendered or re-rendered.");
  });

  const handleSubmit = async (taskData) => {
    setIsLoading(true);
    setError(null);
    console.log("Creating new task:", taskData);
    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      const newTask = await response.json();
      dispatch({ type: ADD_TASK, payload: newTask });
      console.log("New task created:", newTask);
      navigate("/tasks");
    } catch (err) {
      console.error("Error creating task:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/tasks");
  };

  return (
    <div className={styles.newTaskContainer}>
      <h2>Create New Task</h2>
      <TaskForm
        onSubmit={handleSubmit}
        submitText="Create Task"
        isLoading={isLoading}
        error={error}
      />
      <button
        onClick={handleCancel}
        disabled={isLoading}
        className={styles.cancelButton}
      >
        Cancel
      </button>
    </div>
  );
}

export default NewTaskPage;
