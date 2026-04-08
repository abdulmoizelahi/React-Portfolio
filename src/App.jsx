import "./App.css";
import { Routes, Route } from "react-router-dom";
import Editor from "./components/Editor";
import Explorer from "./components/Explorer";
import Sidebar from "./components/Sidebar";
import Titlebar from "./components/Titlebar";
import Footer from "./components/ui/Footer";

function App() {
  return (
    <>
      <Titlebar />

      <div className="Layout_main">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Explorer />} />
          <Route path="/about" element={<Explorer />} />
          <Route path="/contact" element={<Explorer />} />
          <Route path="/projects" element={<Explorer />} />
          <Route path="/github" element={<Explorer />} />
        </Routes>

        <Routes>
          <Route path="/" element={<Editor />} />
          <Route path="/about" element={<Editor />} />
          <Route path="/contact" element={<Editor />} />
          <Route path="/projects" element={<Editor />} />
          <Route path="/github" element={<Editor />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}

export default App;
