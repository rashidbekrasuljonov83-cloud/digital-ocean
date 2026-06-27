  import React from "react";
  import styles from "./Navbar.module.css";
  function Navbar() {
    return (
      <>
        <nav className={styles.navbar}>
          <img src="./degital-ocean.svg" alt="" />
          <div className={styles.menu}>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Reviews</a>
          </div>
          <button className={styles.btn1}>Get Started </button>
        </nav>
      </>
    );
  }

  export default Navbar;
