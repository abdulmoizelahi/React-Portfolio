import "./Tabsbar.css";
import { Link } from "react-router-dom";
import { DiReact } from "react-icons/di";
import { BiCode } from "react-icons/bi";
import { BsHash } from "react-icons/bs";
import { VscJson } from "react-icons/vsc";
import { DiGit } from "react-icons/di";

const Tabsbar = () => {
  return (
    <>
      <div className="tabsbar-tabs">
        <div className="tabs-file-wrap">
          <Link to="/">
            <span>
              <DiReact className="tabs-icon react-icon" />
              <p className="tabs-portfolio-file">Home.jsx</p>
            </span>
          </Link>
        </div>

        <div className="tabs-file-wrap">
          <Link to="/about">
            <span>
              <BiCode className="tabs-icon html-icon" />
              <p className="tabs-portfolio-file">About.html</p>
            </span>
          </Link>
        </div>

        <div className="tabs-file-wrap">
          <Link to="/contact">
            <span>
              <BsHash className="tabs-icon css-icon" />
              <p className="tabs-portfolio-file">Contact.css</p>
            </span>
          </Link>
        </div>

        <div className="tabs-file-wrap">
          <Link to="/projects">
            <span>
              <VscJson className="tabs-icon json-icon" />
              <p className="tabs-portfolio-file">Projects.json</p>
            </span>
          </Link>
        </div>

        <div className="tabs-file-wrap">
          <Link to="/github">
            <span>
              <DiGit className="tabs-icon git-icon" />
              <p className="tabs-portfolio-file">Github.git</p>
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Tabsbar;
