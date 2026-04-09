import "./App.css";
import { Routes, Route } from "react-router-dom";
import Editor from "./components/Editor";
import Explorer from "./components/Explorer";
import Sidebar from "./components/Sidebar";
import Titlebar from "./components/Titlebar";
import Footer from "./components/ui/Footer";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Projects from "./components/pages/Projects";
import Github from "./components/pages/Github";

function App() {
  return (
    <>
      <Titlebar />
      <div className="Layout_main">
        <Sidebar />
        <Explorer />

        <Routes>
          <Route path="/" element={<Editor page={<Home />} />} />
          <Route path="/about" element={<Editor page={<About />} />} />
          <Route path="/contact" element={<Editor page={<Contact />} />} />
          <Route path="/projects" element={<Editor page={<Projects />} />} />
          <Route path="/github" element={<Editor page={<Github />} />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
