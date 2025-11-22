import Tabsbar from "./Tabsbar";
import "./Editor.css";
import Home from "./pages/Home";

const Editor = () => {
  return (
    <>
      <div className="tabsbar-and-editor-wrapp">
        <Tabsbar></Tabsbar>
        <Home></Home>
      </div>
    </>
  );
};

export default Editor;
