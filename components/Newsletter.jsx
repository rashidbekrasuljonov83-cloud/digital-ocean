import React from "react";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  return (
    <div className="container">
      <div className={styles.ppp}>
        <h2 className={styles.title}>Sign Up to Our Newsletter</h2>
        <p className={styles.subtitle}>Yours could be one of them.</p>

        <div className={styles.formWrapper}>
          <div className={styles.icon} style={{ fontSize: "18px" }}>
            ✉️
          </div>

          <input
            type="email"
            placeholder="Enter your email"
            className={styles.input}
          />

          <button className={styles.button}>Send</button>
        </div>
      </div>
    </div>
  );
}
