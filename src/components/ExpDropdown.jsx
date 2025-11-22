import "./ExpDropdown.css";
import { VscChevronRight } from "react-icons/vsc";
import { DiReact } from "react-icons/di";
import { BiCode } from "react-icons/bi";
import { BsHash } from "react-icons/bs";
import { VscJson } from "react-icons/vsc";
import { DiGit } from "react-icons/di";

const ExpDropdown = () => {
  return (
    <>
      <div className="chevronI-title-wrap">
        <span>
          <VscChevronRight className="ChevronR-icon" />
          <p className="exp-portfolio-title">Portfolio</p>
        </span>
      </div>

      <div className="dropdown-menu-wrap">
        <div className="menu-file-wrap">
          <a href="/">
            <span>
              <DiReact className="ddmenu-icon react-icon" />
              <p className="exp-portfolio-file">Home.jsx</p>
            </span>
          </a>
        </div>

        <div className="menu-file-wrap">
          <a href="/">
            <span>
              <BiCode className="ddmenu-icon html-icon" />
              <p className="exp-portfolio-file">About.html</p>
            </span>
          </a>
        </div>

        <div className="menu-file-wrap">
          <a href="/">
            <span>
              <BsHash className="ddmenu-icon css-icon" />
              <p className="exp-portfolio-file">Contact.css</p>
            </span>
          </a>
        </div>

        <div className="menu-file-wrap">
          <a href="/">
            <span>
              <VscJson className="ddmenu-icon json-icon" />
              <p className="exp-portfolio-file">Projects.json</p>
            </span>
          </a>
        </div>

        <div className="menu-file-wrap">
          <a href="/">
            <span>
              <DiGit className="ddmenu-icon git-icon" />
              <p className="exp-portfolio-file">Github.git</p>
            </span>
          </a>
        </div>
      </div>
    </>
  );
};

export default ExpDropdown;
