import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "../../libs/react-redux.jsx";
import { UPDATE_TASK, SET_ERROR } from "../../store/reducers/taskReducer";
import TaskForm from "../../components/TaskForm";
import Loading from "../../components/Loading";
import styles from "./EditTask.module.scss";

const API_BASE_URL = "http://localhost:3000/tasks";

function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const tasksInStore = useSelector((state) => state.tasks);
  const [initialTask, setInitialTask] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    console.log("EditTaskPage rendered or re-rendered.");
  });

  useEffect(() => {
    const taskFromStore = tasksInStore.find((t) => t.id === id);

    if (taskFromStore) {
      setInitialTask(taskFromStore);
      setFetchError(null);
    } else {
      setIsLoading(true);
      setFetchError(null);
      fetch(`${API_BASE_URL}/${id}`)
        .then((response) => {
          if (response.status === 404) {
            navigate("/tasks");
            throw new Error("Task not found (404)");
          }
          if (!response.ok) {
            throw new Error("Failed to fetch task details");
          }
          return response.json();
        })
        .then((data) => {
          setInitialTask(data);
        })
        .catch((err) => {
          console.error("Error fetching task for edit:", err);
          setFetchError(err.message);
        })
        .finally(() => setIsLoading(false));
    }
  }, [id, tasksInStore, navigate]);

  const handleSubmit = async (taskData) => {
    setIsLoading(true);
    setError(null);
    console.log(`Updating task ${id} with data:`, taskData);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, ...taskData }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();
      dispatch({ type: UPDATE_TASK, payload: updatedTask });
      console.log("Task updated:", updatedTask);
      navigate("/tasks");
    } catch (err) {
      console.error("Error updating task:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/tasks");
  };

  if (isLoading && !initialTask && !fetchError) {
    return <Loading />;
  }

  if (fetchError) {
    return (
      <p className={`${styles.message} ${styles.errorMessage}`}>
        Error loading task: {fetchError}.
      </p>
    );
  }

  if (!initialTask) {
    return (
      <p className={`${styles.message} ${styles.errorMessage}`}>
        Task not found.
      </p>
    );
  }

  return (
    <div className={styles.editTaskContainer}>
      <h2>Edit Task</h2>
      <TaskForm
        initialData={initialTask}
        onSubmit={handleSubmit}
        submitText="Update Task"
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

export default EditTaskPage;
