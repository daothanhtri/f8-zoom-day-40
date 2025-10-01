import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "./libs/react-redux.jsx";
import store from "./store";
import AppRoutes from "./components/AppRoutes";

import "./App.scss";

function App() {
  return (
    <Provider store={store}>
      <Router basename={import.meta.env.BASE_URL}>
        <div className="app-container">
          <header className="app-header"></header>
          <main className="app-main">
            <AppRoutes />
          </main>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
