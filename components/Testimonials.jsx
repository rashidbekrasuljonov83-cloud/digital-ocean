import React from "react";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className="container">
      <div className={styles.header}>
        <h2 className={styles.title}>What Our Customers are Saying.</h2>
        <div className={styles.navigation}>
          <button className={styles.navBtn}>&lt;</button>
          <button className={styles.navBtn}>&gt;</button>
        </div>
      </div>

      <div className={styles.cardsContainer}>
        <div className={styles.card}>
          <div className={styles.sidebar}>
            <div className={styles.avatarWrapper}>
              <img src="odam.svg" alt="Leo Aminoff" className={styles.avatar} />
            </div>
          </div>
          <div className={styles.content}>
            <p className={styles.quote}>
              I recently concluded a complete messaging revamp for an exciting
              com
            </p>
            <div className={styles.authorInfo}>
              <h4 className={styles.name}>Leo Aminoff</h4>
              <span className={styles.role}>Product Designer</span>
            </div>
          </div>
        </div>

      
        <div className={styles.card}>
          <div className={styles.sidebar}>
            <div className={styles.avatarWrapper}>
              <img src="odam2.svg" alt="Carla Dias" className={styles.avatar} />
            </div>
          </div>
          <div className={styles.content}>
            <p className={styles.quote}>
              I recently concluded a complete messaging revamp for an excitin
              company
            </p>
            <div className={styles.authorInfo}>
              <h4 className={styles.name}>Carla Dias</h4>
              <span className={styles.role}>Product Designer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
