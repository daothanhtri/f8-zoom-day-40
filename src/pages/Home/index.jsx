import React from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.scss";
import { FaTasks, FaVial } from "react-icons/fa";

function Home() {
  const reduxDemoPath = `${import.meta.env.BASE_URL || "/"}redux.html`;

  return (
    <div className={styles.homeContainer}>
      <h2 className={styles.homeTitle}>Redux Core & React-Redux Integration</h2>
      <div className={styles.cardGrid}>
        <Link to="/tasks" className={styles.card}>
          <FaTasks className={styles.cardIcon} />
          <h3>Todo App</h3>
          <p>Manage todo tasks with Redux.</p>
        </Link>
        <a
          href={reduxDemoPath}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.card}
        >
          <FaVial className={styles.cardIcon} />
          <h3>Redux Demo</h3>
          <p>Counter demo in public folder.</p>
        </a>
      </div>
    </div>
  );
}

export default Home;
