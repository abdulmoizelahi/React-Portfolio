import { Link } from "react-router-dom";
import React from "react";
import "./HomePageInfo.css";

const HomePageInfo = () => {
  return (
    <div className="homepage-info-container">
      <div className="homepage-info-card">
        <h1 className="infopage-developer-name">
          <span className="fname"> Moiz</span>{" "}
          <span className="lname">Elahi</span>
        </h1>

        <div className="infopage-developer-role">
          <p>Front-End Web Developer</p>
        </div>

        <div className="developer-bio-desc">
          <p>
            I build elegant, responsive web applications with modern
            technologies, focused on clean code, performance, and intuitive user
            experiences.
          </p>
        </div>

        <div className="infopage-action-link">
          <Link to="/projects" aria-label="View my projects">
            <span className="cursor">▶</span> View Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePageInfo;
