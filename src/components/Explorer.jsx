import ExpDropdown from "./ExpDropdown";
import "./Explorer.css";
import { VscEllipsis } from "react-icons/vsc";

const Explorer = () => {
  return (
    <div className="explorer-sidebar-wrap">
      <div className="exp-title-icon-wrap">
        <p className="explorer-title">Explorer</p>
        <VscEllipsis className="ellipses-icon" />
      </div>
      <ExpDropdown></ExpDropdown>
    </div>
  );
};

export default Explorer;
