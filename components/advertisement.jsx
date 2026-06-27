import React from "react";
import styles from "./advertisement.module.css";
function advertisement() {
  return (
    <div className="container">
      <div className={styles.rrr}>
        <div>
          <img src="Image.svg" alt="" />
        </div>
        <div>
          <p className={styles.about}>About us</p>
          <p className={styles.platform}>Platform Dedicated To Promoting </p>
          <p className={styles.text}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
            vestibulum sagittis ultrices consectetur adipiscing elit. fringilla
            quisque pulvinar..
          </p>
          <div>
            <button className={styles.btn}>What we do? </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default advertisement;
