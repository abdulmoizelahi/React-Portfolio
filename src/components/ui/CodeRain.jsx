import React, { useEffect, useState } from "react";
import "./CodeRain.css";

const syntaxColors = {
  keyword: "#569CD6",
  string: "#CE9178",
  number: "#B5CEA8",
  operator: "#D4D4D4",
  function: "#DCDCAA",
  comment: "#6A9955",
};

const symbols = [
  { text: "const", type: "keyword" },
  { text: "let", type: "keyword" },
  { text: "return", type: "keyword" },
  { text: "import", type: "keyword" },
  { text: "=>", type: "operator" },
  { text: "{}", type: "operator" },
  { text: "[]", type: "operator" },
  { text: "()", type: "operator" },
  { text: '"Hello"', type: "string" },
  { text: "42", type: "number" },
  { text: "console", type: "function" },
  { text: "// comment", type: "comment" },
];

const CodeRain = ({
  count = 50,
  desktopLeft = 150,
  laptopLeft = 120,
  tabletLeft = 80,
  mobileLeft = 40,
  topOffset = 50,
}) => {
  const [drops, setDrops] = useState([]);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [leftOffset, setLeftOffset] = useState(desktopLeft);

  // Responsive offsets (desktop, laptop, tablet, mobile)
  useEffect(() => {
    const updateOffsets = () => {
      const width = window.innerWidth;
      let newLeft = desktopLeft;

      if (width < 1200 && width >= 992) newLeft = laptopLeft;
      else if (width < 992 && width >= 768) newLeft = tabletLeft;
      else if (width < 768) newLeft = mobileLeft;

      setLeftOffset(newLeft);
      setWindowSize({
        width: window.innerWidth - newLeft,
        height: window.innerHeight - topOffset,
      });
    };

    updateOffsets();
    window.addEventListener("resize", updateOffsets);
    return () => window.removeEventListener("resize", updateOffsets);
  }, [desktopLeft, laptopLeft, tabletLeft, mobileLeft, topOffset]);

  // Initialize drops
  useEffect(() => {
    if (windowSize.width && windowSize.height) {
      const initialDrops = Array.from({ length: count }, () => {
        const symbol = symbols[Math.floor(Math.random() * symbols.length)];
        return {
          ...symbol,
          x: leftOffset + Math.random() * windowSize.width,
          y: topOffset + Math.random() * windowSize.height,
          speed: 0.5 + Math.random() * 1.5,
          size: 10 + Math.random() * 10,
          sway: Math.random() * 2,
        };
      });
      setDrops(initialDrops);
    }
  }, [windowSize, count, topOffset, leftOffset]);

  // Animate drops
  useEffect(() => {
    const interval = setInterval(() => {
      setDrops((prev) =>
        prev.map((drop) => {
          let newY = drop.y + drop.speed;
          let newX = drop.x + Math.sin(newY / 50) * drop.sway;

          // Reset drop when it exits bottom boundary
          if (newY > windowSize.height + topOffset) {
            newY = topOffset;
            newX = leftOffset + Math.random() * windowSize.width;
          }

          // Keep within bounds
          if (newX < leftOffset) newX = leftOffset;
          if (newX > windowSize.width + leftOffset)
            newX = windowSize.width + leftOffset;

          return { ...drop, x: newX, y: newY };
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, [windowSize, topOffset, leftOffset]);

  return (
    <div
      style={{
        position: "absolute",
        top: `${topOffset}px`,
        left: `${leftOffset}px`,
        width: `calc(100vw - ${leftOffset}px)`,
        height: `calc(100vh - ${topOffset}px)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {drops.map((drop, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            top: `${drop.y}px`,
            left: `${drop.x}px`,
            fontSize: `${drop.size}px`,
            color: syntaxColors[drop.type] || "#d4d4d4",
            whiteSpace: "pre",
            userSelect: "none",
            fontFamily: "monospace",
          }}
        >
          {drop.text}
        </span>
      ))}
    </div>
  );
};

export default CodeRain;
