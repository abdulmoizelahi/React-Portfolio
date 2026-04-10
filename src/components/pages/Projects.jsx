import React, { useEffect, useState } from "react";
import "./Projects.css";
import { FaReact, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiJquery,
  SiTypescript,
  SiTailwindcss,
  SiShadcnui,
} from "react-icons/si";

// ─── Tech icon definitions with brand colors ───────────────────────────────
const TECH_ICONS = {
  HTML: { icon: SiHtml5, color: "#E34F26", label: "HTML5" },
  CSS: { icon: SiCss3, color: "#1572B6", label: "CSS3" },
  React: { icon: FaReact, color: "#61DAFB", label: "React" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E", label: "JavaScript" },
  jQuery: { icon: SiJquery, color: "#0769AD", label: "jQuery" },
  TypeScript: { icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  Tailwind: { icon: SiTailwindcss, color: "#06B6D4", label: "Tailwind CSS" },
  ShadcnUI: { icon: SiShadcnui, color: "#ffffff", label: "shadcn/ui" },
};

// ─── Project data ──────────────────────────────────────────────────────────
const PROJECTS = [
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built with React to showcase skills, projects, and experience with a modern, responsive UI.",
    tech: ["HTML", "CSS", "React", "JavaScript"],
    live: "https://moiz-elahi-portfolio.vercel.app/",
    github: "https://github.com/abdulmoizelahi/React-Portfolio.git",
  },
  {
    title: "Clothing E-Commerce",
    description:
      "Feature-rich online store with product listings, cart functionality, and smooth UI interactions powered by jQuery.",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
    live: "https://abdulmoizelahi.github.io/Denim-Clone-Project/",
    github: "https://github.com/abdulmoizelahi/Denim-Clone-Project.git",
  },
  {
    title: "Digital Solutions Agency",
    description:
      "Professional agency website with animated sections, service showcases, and a polished jQuery-powered experience.",
    tech: ["HTML", "CSS", "JavaScript", "jQuery"],
    live: "https://abdulmoizelahi.github.io/CodeBrand/",
    github: "https://github.com/abdulmoizelahi/CodeBrand.git",
  },
  {
    title: "Marketing & Advertising Agency",
    description:
      "High-impact marketing agency landing page with engaging visuals, campaign sections, and smooth vanilla JS interactions.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://abdulmoizelahi.github.io/APEXX-ENTERPRISES/",
    github: "https://github.com/abdulmoizelahi/APEXX-ENTERPRISES",
  },
  {
    title: "Construction Web App",
    description:
      "A scalable construction management app built with TypeScript and React, featuring a component library via shadcn/ui and utility-first Tailwind CSS styling.",
    tech: ["TypeScript", "React", "ShadcnUI", "Tailwind"],
    live: "https://digital-build.vercel.app/",
    github: "https://github.com/abdulmoizelahi/smart-design-pad.git",
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────

/** Renders a single tech icon with its brand color and a staggered float animation */
const TechIcon = ({ techKey, index }) => {
  const entry = TECH_ICONS[techKey];
  if (!entry) return null;
  const { icon: Icon, color, label } = entry;

  return (
    <span
      className="tech-icon"
      title={label}
      style={{
        color,
        animationDelay: `${index * 0.15}s`,
      }}
      aria-label={label}
    >
      <Icon />
    </span>
  );
};

/** Renders a single project card */
const ProjectCard = ({ project, index }) => (
  <article
    className="project-card"
    style={{ animationDelay: `${index * 0.12}s` }}
  >
    <div className="card-glow" aria-hidden="true" />

    <h2 className="project-title">{project.title}</h2>
    <p className="project-description">{project.description}</p>

    <div className="project-tech" aria-label="Tech stack">
      {project.tech.map((techKey, i) => (
        <TechIcon key={techKey} techKey={techKey} index={i} />
      ))}
    </div>

    <div className="project-links">
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`${project.title} live demo`}
      >
        Live <FaExternalLinkAlt className="link-icon" aria-hidden="true" />
      </a>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`${project.title} GitHub repository`}
      >
        GitHub <FaGithub className="link-icon" aria-hidden="true" />
      </a>
    </div>
  </article>
);

// ─── Main component ────────────────────────────────────────────────────────
const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Defer to next frame so CSS transition actually runs
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className={`projects-wrapper${isVisible ? " visible" : ""}`}>
      <header className="projects-header">
        <h1 className="projects-heading">My Projects</h1>
        <p className="projects-intro">
          A selection of real-world projects spanning front-end interfaces,
          e-commerce, agency sites, and scalable web applications.
        </p>
      </header>

      <div className="projects-grid">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
