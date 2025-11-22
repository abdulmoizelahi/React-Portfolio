import React from "react";
import "./Titlebar.css";
import VSsearchBar from "./VSsearchBar";

const Titlebar = () => {
  return (
    <section className="titlebar">
      <img
        src="https://vscode-portfolio.vercel.app/logos/vscode_icon.svg"
        alt="VSCode Icon"
        loading="lazy"
        width="15"
        height="15"
        className="titlebar__icon"
      />

      <div className="titlebar__menu">
        <p>File</p>
        <p>Edit</p>
        <p>View</p>
        <p>Go</p>
        <p>Run</p>
        <p>Terminal</p>
        <p>Help</p>
      </div>

      {/* <p className="titlebar__title">Moiz Elahi - Visual Studio Code</p> */}
      <VSsearchBar />

      <div className="titlebar__window-buttons">
        <span className="titlebar__btn titlebar__btn--minimize"></span>
        <span className="titlebar__btn titlebar__btn--maximize"></span>
        <span className="titlebar__btn titlebar__btn--close"></span>
      </div>
    </section>
  );
};

export default Titlebar;
