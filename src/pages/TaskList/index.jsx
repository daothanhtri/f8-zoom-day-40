import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "../../libs/react-redux.jsx";
import {
  SET_TASKS,
  DELETE_TASK,
  SET_LOADING,
  SET_ERROR,
} from "../../store/reducers/taskReducer";
import TaskItem from "../../components/TaskItem";
import Loading from "../../components/Loading";
import styles from "./TaskList.module.scss";

const API_BASE_URL = "http://localhost:3000/tasks";

function TaskListPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { tasks, loading, error } = useSelector((state) => state);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  useEffect(() => {
    console.log("TaskListPage rendered or re-rendered.");
  });

  useEffect(() => {
    console.log("Fetching tasks...");
    dispatch({ type: SET_LOADING, payload: true });
    fetch(API_BASE_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }
        return response.json();
      })
      .then((data) => {
        dispatch({ type: SET_TASKS, payload: data });
      })
      .catch((err) => {
        console.error("Error fetching tasks:", err);
        dispatch({ type: SET_ERROR, payload: err.message });
      });
  }, [dispatch]);

  const handleDeleteTask = async (id) => {
    setDeletingTaskId(id);
    console.log(`Attempting to delete task ${id}...`);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete task");
      }
      dispatch({ type: DELETE_TASK, payload: id });
      console.log(`Task ${id} deleted successfully.`);
    } catch (err) {
      console.error("Error deleting task:", err);
      dispatch({ type: SET_ERROR, payload: err.message });
    } finally {
      setDeletingTaskId(null);
    }
  };

  const handleCreateNewTask = () => {
    navigate("/tasks/new");
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className={styles.taskListContainer}>
      <h2>Task List</h2>

      <div className={styles.actionButtons}>
        <button onClick={handleBackToHome} className={styles.backButton}>
          Back to Home
        </button>
        <button
          onClick={handleCreateNewTask}
          className={styles.createTaskButton}
        >
          Create New Task
        </button>
      </div>

      {loading && <Loading />}
      {error && (
        <p className={`${styles.message} ${styles.errorMessage}`}>
          Error: {error}
        </p>
      )}

      {!loading && !error && tasks.length === 0 && (
        <p className={styles.message}>Chưa có task nào</p>
      )}

      {!loading && !error && tasks.length > 0 && (
        <ul className={styles.taskList}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={handleDeleteTask}
              isDeleting={deletingTaskId === task.id}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskListPage;
