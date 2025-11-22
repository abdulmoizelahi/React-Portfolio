import "./HomeTerminal.css";

import React, { useEffect, useState } from "react";

const HomeTerminal = () => {
  const [lines, setLines] = useState([]);
  const allLines = [
    "$ npm run portfolio",
    "> Building portfolio...",
    "> Optimizing assets...",
    "> Starting development server...",
    "> Listening on http://localhost:3000",
    "✔ Successfully launched!",
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < allLines.length) {
        setLines((prev) => [...prev, allLines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <div className="terminal-wrap">
          <span className="terminal-title">TERMINAL</span>
        </div>
      </div>

      <div className="terminal-body">
        {lines.map((line, index) => (
          <div key={index} className="terminal-line">
            {line}
          </div>
        ))}
        <div className="terminal-cursor">▮</div>
      </div>
    </div>
  );
};

export default HomeTerminal;
