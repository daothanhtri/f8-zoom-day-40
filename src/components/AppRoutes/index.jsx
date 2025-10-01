import React from "react";
import { Routes, Route } from "react-router-dom";

import TaskListPage from "../../pages/TaskList";
import NewTaskPage from "../../pages/NewTask";
import EditTaskPage from "../../pages/EditTask";
import Home from "../../pages/Home";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tasks" element={<TaskListPage />} />{" "}
      <Route path="/tasks/new" element={<NewTaskPage />} />{" "}
      <Route path="/tasks/:id/edit" element={<EditTaskPage />} />{" "}
      <Route path="*" element={<h2>404 - Page Not Found</h2>} />
    </Routes>
  );
}

export default AppRoutes;
