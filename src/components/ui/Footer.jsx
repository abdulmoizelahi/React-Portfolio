import "./Footer.css";
import { VscSourceControl } from "react-icons/vsc";
import { VscError } from "react-icons/vsc";
import { VscWarning } from "react-icons/vsc";
import { VscSymbolNamespace } from "react-icons/vsc";
import { VscCheck } from "react-icons/vsc";
import { VscBell } from "react-icons/vsc";

const Footer = () => {
  return (
    <footer className="footer-bar">
      {/* Left Section */}
      <div className="footer-group">
        <a
          href="https://github.com/itsnitinr/vscode-portfolio"
          target="_blank"
          rel="noreferrer noopener"
          className="footer-item"
        >
          <span className="footer-icons-flex">
            <VscSourceControl className="icons" />
            <p>Main</p>
          </span>
        </a>

        <div className="footer-item">
          <span className="footer-icons-flex">
            <VscError className="icons" />
            <p>0</p>
          </span>

          <span className="footer-icons-flex">
            <VscWarning className="icons" />
            <p>0</p>
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="footer-group">
        <div className="footer-item">
          <span className="footer-icons-flex">
            <VscSymbolNamespace className="icons" />
            <p>JavaScript JSX</p>
          </span>
        </div>

        <div className="footer-item">
          <span className="footer-icons-flex">
            <VscCheck className="icons" />
            <p>Prettier</p>
          </span>
        </div>

        <div className="footer-item">
          <span className="footer-icons-flex">
            <VscBell className="icons" />
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
