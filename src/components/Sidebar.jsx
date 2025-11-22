import React from "react";
import "./Sidebar.css";
import { VscFiles } from "react-icons/vsc";
import { TfiSearch } from "react-icons/tfi";
import { VscSourceControl } from "react-icons/vsc";
import { VscDebugAlt } from "react-icons/vsc";
import { VscExtensions } from "react-icons/vsc";
import { VscAccount } from "react-icons/vsc";
import { VscSettingsGear } from "react-icons/vsc";
import { VscWarning } from "react-icons/vsc";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* Top Icons */}
      <div className="sidebar__top">
        <a href="/" className="sidebar__icon-link">
          <div className="sidebar__icon-container">
            <VscFiles className="sidebar__icon" />
          </div>
        </a>

        <a href="/github" className="sidebar__icon-link">
          <div className="sidebar__icon-container">
            <TfiSearch className="sidebar__icon" />
          </div>
        </a>

        <a href="/projects" className="sidebar__icon-link">
          <div className="sidebar__icon-container">
            <VscSourceControl className="sidebar__icon" />
          </div>
        </a>

        <a href="/articles" className="sidebar__icon-link">
          <div className="sidebar__icon-container">
            <VscDebugAlt className="sidebar__icon" />
          </div>
        </a>

        <a href="/contact" className="sidebar__icon-link">
          <div className="sidebar__icon-container sidebar__icon-container--active">
            <VscExtensions className="sidebar__icon" />
            <span className="warning-icon-span">
              <VscWarning className="warning-icon" />
            </span>
          </div>
        </a>
      </div>

      {/* Bottom Icons */}
      <div className="sidebar__bottom">
        <div className="sidebar__icon-container">
          <a href="/about">
            <VscAccount className="sidebar__icon" />
          </a>
        </div>

        <div className="sidebar__icon-container">
          <a href="/settings">
            <VscSettingsGear className="sidebar__icon" />
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
