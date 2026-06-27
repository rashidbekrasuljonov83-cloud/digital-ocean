import React from "react";
import Navbar from "./navbar";
import style from "./Header.module.css";
function Header() {
  return (
    <header className="container">
      <Navbar />
      <div className={style.www}>
        <div>
          <p className={style.smart}>Smart Business</p>
          <p className={style.connecting}>
            Connecting people is our{" "}
            <span className={style.business}>business</span>
          </p>
          <p className={style.text}>
            As a rule the organization settles on the inventive and media
            choices. Regularly it supplies supporting statistical.
          </p>

          <div className={style.eee}>
            <button className={style.btn}>get started</button>
            <button className={style.btn2}>Play Video</button>
          </div>
        </div>
        <div>
          <img src="odamlar.svg" alt="" />
        </div>
      </div>
    </header>
  );
}

export default Header;
