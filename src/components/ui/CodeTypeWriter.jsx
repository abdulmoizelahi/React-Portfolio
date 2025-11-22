import "./CodeTypeWriter.css";

const CodeTypeWriter = () => {
  const lineSyntaxColors = {
    function: "#c586c0",
    string: "#9cdcfe",
    number: "#ce9178",
    operator: "#4ec9b0",
    keyword: "#DCDCAA",
    comment: "#808080",
  };

  const lineNumbers = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
  ];

  const codeLine = [
    { lineOfCode: "const HomePage = () => {", type: "function" },
    {
      lineOfCode: "  const [isLoaded, setIsLoaded] = useState(true);",
      type: "string",
    },
    { lineOfCode: "  const developerInfo = {", type: "string" },
    { lineOfCode: "    name: 'Moiz Elahi',", type: "number" },
    { lineOfCode: "    role: 'Front-End Web Developer',", type: "number" },
    {
      lineOfCode: "    bio: 'Building modern web experiences'",
      type: "number",
    },
    { lineOfCode: "  };", type: "keyword" },
    { lineOfCode: " " },
    { lineOfCode: "  useEffect(() => {", type: "function" },
    {
      lineOfCode: "    document.title = `${developerInfo.name} | Portfolio`;",
      type: "keyword",
    },
    { lineOfCode: "    setIsLoaded(true);", type: "operator" },
    { lineOfCode: "  }, []);", type: "comment" },
    { lineOfCode: " " },
    { lineOfCode: "  return (", type: "string" },
    { lineOfCode: `   <main className="hero-container">`, type: "keyword" },
    { lineOfCode: "    <h1>{developerInfo.name}</h1>", type: "keyword" },
    { lineOfCode: "    <p>{developerInfo.role}</p>", type: "keyword" },
    { lineOfCode: `    <div className="cta">`, type: "keyword" },
    {
      lineOfCode: `        <Link href="/projects">View Projects</Link>`,
      type: "keyword",
    },
    { lineOfCode: "    </div>", type: "keyword" },
    { lineOfCode: "   </main>", type: "keyword" },
    { lineOfCode: "  );", type: "comment" },
    { lineOfCode: "};", type: "comment" },
    { lineOfCode: " " },
    { lineOfCode: `export default HomePage;`, type: "operator" },
  ];

  return (
    <>
      <div className="codeeditor-wrap-main">
        <div className="code-editor-wrap">
          <div className="editor-line-col-wrap">
            <div className="lines-numbers-wrap">
              {lineNumbers.map((EachLine) => (
                <div className="editor-linenumber" key={`line-${EachLine}`}>
                  {EachLine}
                </div>
              ))}
            </div>
            <div className="code-editor">
              {codeLine.map((EachLineOfCode, index) => (
                <div
                  className="code-line"
                  key={`code-${index}`}
                  style={{ color: lineSyntaxColors[EachLineOfCode.type] }}
                >
                  {EachLineOfCode.lineOfCode}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CodeTypeWriter;
