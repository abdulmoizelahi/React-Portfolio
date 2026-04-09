import React, { useState, useEffect } from "react";
import "./About.css";

/**
 * About Component - Portfolio About Page
 * Concept: Tab-based section navigation with smooth transitions
 * Design: VS Code-inspired dark theme with clean, modern aesthetics
 */
const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const education = [
    {
      year: "Aug 2025 – Present",
      title: "ILMA University",
      description: "Associate Degree Program (ADP), Computer Science",
    },
    {
      year: "2022 – 2024",
      title: "Hamdard Intermediate College",
      description: "Computer Science",
    },
    {
      year: "2020 – 2022",
      title: "Computer Collegiate",
      description:
        "Focus: HTML, CSS, JavaScript, React.js, and responsive design principles",
    },
  ];

  const tabs = [
    { id: 0, label: "About Me", icon: "👤" },
    { id: 1, label: "Philosophy", icon: "💭" },
    { id: 2, label: "Education", icon: "🎓" },
  ];

  const handleTabClick = (index) => {
    setActiveSection(index);
  };

  return (
    <div className={`about-wrapper ${isVisible ? "visible" : ""}`}>
      <div className="about-container">
        {/* Header with Terminal Prompt */}
        <div className="about-header">
          <div className="terminal-line">
            <span className="terminal-prompt">$</span>
            <span className="terminal-command">cat</span>
            <span className="terminal-file">about.html</span>
          </div>
          <div className="header-divider"></div>
        </div>

        {/* Tab Navigation */}
        <nav className="tab-navigation">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`tab-button ${
                activeSection === index ? "active" : ""
              }`}
              onClick={() => handleTabClick(index)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
              <span className="tab-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
          <div
            className="tab-indicator"
            style={{
              transform: `translateX(${activeSection * 100}%)`,
            }}
          ></div>
        </nav>

        {/* Content Sections */}
        <div className="sections-container">
          {/* Section 01: About Me */}
          <section
            className={`content-section ${activeSection === 0 ? "active" : ""}`}
          >
            <div className="section-inner">
              <div className="section-label">
                <span className="label-number">01</span>
                <span className="label-text">ABOUT ME</span>
              </div>

              <div className="intro-content">
                <p className="intro-text">
                  I'm a frontend developer who believes that great user
                  interfaces are born at the intersection of{" "}
                  <span className="highlight">beautiful design</span> and
                  <span className="highlight"> clean code</span>. My journey in
                  web development started with curiosity and evolved into a
                  passion for creating experiences that are both visually
                  compelling and functionally robust.
                </p>
                <p className="intro-text">
                  With a strong foundation in modern JavaScript frameworks and a
                  keen eye for design details, I specialize in transforming
                  ideas into pixel-perfect, performant web applications. Every
                  project is an opportunity to push boundaries and learn
                  something new.
                </p>

                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-value">5+</div>
                    <div className="stat-label">Projects Completed</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">6+</div>
                    <div className="stat-label">Months Experience</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">∞</div>
                    <div className="stat-label">Learning Mindset</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 02: Philosophy */}
          <section
            className={`content-section ${activeSection === 1 ? "active" : ""}`}
          >
            <div className="section-inner">
              <div className="section-label">
                <span className="label-number">02</span>
                <span className="label-text">DEVELOPER PHILOSOPHY</span>
              </div>

              <div className="philosophy-content">
                <div className="quote-container">
                  <div className="quote-symbol">"</div>
                  <blockquote className="quote-text">
                    Code is poetry written for both machines and humans. It
                    should be elegant, maintainable, and tell a story. Every
                    function has a purpose, every component has a reason, and
                    every pixel has intention.
                  </blockquote>
                </div>
              </div>
            </div>
          </section>

          {/* Section 03: Education */}
          <section
            className={`content-section ${activeSection === 2 ? "active" : ""}`}
          >
            <div className="section-inner">
              <div className="section-label">
                <span className="label-number">03</span>
                <span className="label-text">EDUCATION</span>
              </div>

              <div className="education-timeline">
                {education.map((item, index) => (
                  <div key={index} className="timeline-entry">
                    <div className="timeline-line"></div>
                    <div className="timeline-dot"></div>
                    <div className="timeline-card">
                      <div className="timeline-year">{item.year}</div>
                      <h3 className="timeline-title">{item.title}</h3>
                      <p className="timeline-description">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Navigation Controls */}
        <div className="bottom-controls">
          <button
            className="control-button prev"
            onClick={() => setActiveSection(Math.max(0, activeSection - 1))}
            disabled={activeSection === 0}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Previous</span>
          </button>

          <div className="progress-indicator">
            <span className="progress-text">
              {activeSection + 1} / {tabs.length}
            </span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((activeSection + 1) / tabs.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <button
            className="control-button next"
            onClick={() =>
              setActiveSection(Math.min(tabs.length - 1, activeSection + 1))
            }
            disabled={activeSection === tabs.length - 1}
          >
            <span>Next</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
