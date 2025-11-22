import "./App.css";
import { Routes, Route } from "react-router-dom";
import Editor from "./components/Editor";
import Explorer from "./components/Explorer";
import Sidebar from "./components/Sidebar";
import Titlebar from "./components/Titlebar";

function App() {
  return (
    <>
      <Titlebar />

      <div className="Layout_main">
        <Sidebar />
        <Explorer />

        <Routes>
          <Route path="/" element={<Editor />} />
          <Route path="/about" element={<Editor />} />
          <Route path="/contact" element={<Editor />} />
          <Route path="/projects" element={<Editor />} />
          <Route path="/github" element={<Editor />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
