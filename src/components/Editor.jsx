import Tabsbar from "./Tabsbar";
import "./Editor.css";

const Editor = ({ page }) => {
  return (
    <div className="tabsbar-and-editor-wrapp">
      <Tabsbar />
      {page} {/* Ye dynamically render karega page */}
    </div>
  );
};

export default Editor;
