import React from "react";
import styles from "./How_We_Work.module.css";
function How_We_Work() {
  return (
    <div className="container">
      <div>
        <p className={styles.text}>How We Work</p>
      </div>

      <div className={styles.yyy}>
        <div className={styles.ttt}>
          <img src="samalyot.svg" alt="" />
          <p className={styles.start}>Start Design </p>
          <p className={styles.text2}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
            suscipit adipiscing elit.
          </p>
        </div>
        <div className={styles.ttt}>
          <img src="icon2.svg" alt="" />
          <p className={styles.start}>Go to Code </p>
          <p className={styles.text2}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
            suscipit adipiscing elit.
          </p>
        </div>
        <div className={styles.ttt}>
          <img src="icon3.svg" alt="" />
          <p className={styles.start}>Final Deliverd</p>
          <p className={styles.text2}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
            suscipit adipiscing elit.
          </p>
        </div>
      </div>
    </div>
  );
}

export default How_We_Work;
