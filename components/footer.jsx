import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className="container">
      <div className={styles.topSection}>
        <div className={styles.logoColumn}>
          <div className={styles.logo}>🌐 DigitalOcean</div>
          <p className={styles.logoSub}>Smart business</p>
          <p className={styles.logoSub}>Community</p>
        </div>

        <div className={styles.linksColumn}>
          <h4 className={styles.columnTitle}>Resources</h4>
          <ul className={styles.linkList}>
            <li>Start Business</li>
            <li>Digital Marketing</li>
            <li>Course Creation</li>
            <li>Business Accelerator</li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4 className={styles.columnTitle}>Mission</h4>
          <ul className={styles.linkList}>
            <li>About Digital Analyst</li>
            <li>Team</li>
            <li>Become a Partner</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4 className={styles.columnTitle}>Contact</h4>
          <ul className={styles.linkList}>
            <li>041-774073</li>
            <li>hello@digitalanalyst.org</li>
            <li>Contact Form</li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            © 2021 DigitalAnalyst.org. A 50 non-profit organization. EIN:
            -3410655
          </p>

          <div className={styles.rightSide}>
            <div className={styles.socials}>
              <span className={styles.socialIcon}>📘</span>
              <span className={styles.socialIcon}>🐦</span>
              <span className={styles.socialIcon}>📺</span>
              <span className={styles.socialIcon}>📸</span>
            </div>

            <button className={styles.signUpBtn}>Sign Up</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
