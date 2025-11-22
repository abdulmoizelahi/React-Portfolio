import "./VSsearchBar.css";
import { TfiSearch } from "react-icons/tfi";

const VSsearchBar = () => {
  return (
    <>
      <div className="vs-search-bar">
        <TfiSearch className="vs-search-icon" />
        <span className="vs-search-text">Moiz Elahi Portfolio</span>
      </div>
    </>
  );
};

export default VSsearchBar;
