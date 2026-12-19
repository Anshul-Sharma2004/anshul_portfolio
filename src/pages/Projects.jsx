import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  Sparkles,
  ChevronDown,
  ArrowUpRight,
  Filter,
  RotateCcw,
  SearchX,
  Layers,
} from "lucide-react";
import {
  SiSpringboot,
  SiNodedotjs,
  SiReact,
  SiJavascript,
  SiPhp,
  SiLaravel,
  SiPython,
  SiPostgresql,
  SiSpring,
  SiHibernate,
  SiMysql,
  SiFlask,
  SiTailwindcss,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import { GrOracle } from "react-icons/gr";
import {
  FaJava,
  FaCode,
  FaDatabase,
  FaPlug,
  FaLayerGroup,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
} from "react-icons/fa";

const COLORS = {
  background: "var(--color-ivory)",      // #FAF5E9
  surface: "var(--color-surface)",       // #FFFFFF
  elevated: "#F3EDE0",                   // Soft Warm Ivory/Gold Tint
  muted: "var(--color-border)",          // #DFD8C8
  secondary: "var(--color-muted-text)",  // #475569
  text: "var(--color-blue)",             // #002349 (Royal Blue)
  accent: "var(--color-gold)",           // #957C3D (Classic Gold)
  accentSoft: "var(--color-gold-soft)",  // #FBF8F1
};

const technologyColors = {
  All: "#002349",
  Java: "#D97706",
  "Java 17": "#D97706",
  "Spring Boot": "#16A34A",
  "Spring Data JPA": "#16A34A",
  "Spring AI": "#16A34A",
  Hibernate: "#57534E",
  "Node.js": "#15803D",
  "React.js": "#0284C7",
  JavaScript: "#CA8A04",
  PHP: "#4F46E5",
  Laravel: "#DC2626",
  MySQL: "#1D4ED8",
  HTML: "#EA580C",
  HTML5: "#EA580C",
  CSS: "#2563EB",
  CSS3: "#2563EB",
  "Tailwind CSS": "#0891B2",
  "C#": "#15803D",
  "ASP.NET MVC": "#6D28D9",
  "SQL Server": "#DC2626",
  Python: "#2563EB",
  Flask: "#18181B",
  "Oracle APEX": "#DC2626",
  "Oracle SQL": "#DC2626",
  "PL/SQL": "#DC2626",
  PostgreSQL: "#1D4ED8",
  "REST APIs": "#0D9488",
  "JUnit 5": "#16A34A",
  Mockito: "#15803D",
  JSON: "#B45309",
  "Interactive Reports": "#475569",
  "Interactive Grids": "#475569",
};

const projects = [
  {
    title: "Enterprise Retail Inventory & AI Insights Platform",
    category: "Full Stack Development | AI Integration",
    description:
      "Built an inventory management platform using Java 17 and Spring Boot, with PostgreSQL for data persistence and Spring AI for natural-language interaction with inventory and sales data. Designed transactional workflows, reporting capabilities, and AI-assisted insights for inventory operations.",
    tech: [
      "Java 17",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "Spring AI",
      "REST APIs",
      "JUnit 5",
      "Mockito",
    ],
    github: "",
    demo: "",
  },
  {
    title: "Expense Tracker & Personal Finance Management",
    category: "Full Stack Development",
    description:
      "Developed a personal finance application using PHP and Laravel to help users track income, monitor expenses, and manage transactions. Implemented category-based expense organization, transaction history, MySQL integration, and interactive interfaces using JavaScript.",
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "HTML", "CSS", "REST APIs"],
    github: "",
    demo: "",
  },
  {
    title: "Task Scheduling & Management System",
    category: "Full Stack Development",
    description:
      "Developed a task management application using C# and ASP.NET MVC to support task creation, assignment, scheduling, and progress tracking. Integrated SQL Server for structured data storage and organized task workflows.",
    tech: ["C#", "ASP.NET MVC", "SQL Server", "HTML", "CSS", "JavaScript"],
    github: "",
    demo: "",
  },
  {
    title: "Library Management System",
    category: "Python Development",
    description:
      "Developed a library management application using Python to manage book inventory, issue and return transactions, and borrowing records. Implemented structured data handling to track book availability and simplify routine library operations.",
    tech: ["Python", "Flask", "SQL", "HTML", "CSS"],
    github: "",
    demo: "",
  },
  {
    title: "Hospital Management System",
    category: "Enterprise Application Development",
    description:
      "Developed a hospital management application using Oracle APEX, SQL, and PL/SQL to centralize operational data. Implemented modules for patient registration, appointment scheduling, doctor management, billing, interactive reports, and dashboards.",
    tech: [
      "Oracle APEX",
      "Oracle SQL",
      "PL/SQL",
      "Interactive Reports",
      "Interactive Grids",
    ],
    github: "",
    demo: "",
  },
  {
    title: "Inventory & Stock Management System",
    category: "Enterprise Application Development",
    description:
      "Developed an inventory management application using Oracle APEX, SQL, and PL/SQL to support stock monitoring, inventory transactions, and operational workflows. Integrated REST APIs for external data exchange and built interactive reports for inventory visibility.",
    tech: [
      "Oracle APEX",
      "Oracle SQL",
      "PL/SQL",
      "REST APIs",
      "JSON",
      "Interactive Reports",
      "Interactive Grids",
    ],
    github: "",
    demo: "",
  },
  {
    title: "Developer Portfolio",
    category: "Frontend Development",
    description:
      "Developing a responsive developer portfolio using React.js and Tailwind CSS to showcase technical skills, experience, and projects. Implemented reusable UI components, interactive project cards, technology filters, and smooth single-page navigation.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    github: "",
    demo: "",
  },
];

const categories = [
  "All",
  "Java",
  "Spring Boot",
  "Node.js",
  "React.js",
  "JavaScript",
  "PHP",
  "Laravel",
  "C#",
  "Python",
  "Oracle APEX",
  "PL/SQL",
  "PostgreSQL",
  "REST APIs",
];

const technologyIcons = {
  All: FaLayerGroup,
  Java: FaJava,
  "Spring Boot": SiSpringboot,
  "Node.js": SiNodedotjs,
  "React.js": SiReact,
  JavaScript: SiJavascript,
  PHP: SiPhp,
  Laravel: SiLaravel,
  "C#": TbBrandCSharp,
  Python: SiPython,
  "Oracle APEX": GrOracle,
  "PL/SQL": FaDatabase,
  PostgreSQL: SiPostgresql,
  "REST APIs": FaPlug,
};

const projectTechnologyIcons = {
  "Java 17": FaJava,
  "Spring Boot": SiSpringboot,
  "Spring Data JPA": SiSpring,
  Hibernate: SiHibernate,
  PostgreSQL: SiPostgresql,
  "Spring AI": SiSpring,
  "REST APIs": FaPlug,
  PHP: SiPhp,
  Laravel: SiLaravel,
  MySQL: SiMysql,
  JavaScript: SiJavascript,
  HTML: FaHtml5,
  HTML5: FaHtml5,
  CSS: FaCss3Alt,
  CSS3: FaCss3Alt,
  "C#": TbBrandCSharp,
  "ASP.NET MVC": DiMsqlServer,
  "SQL Server": DiMsqlServer,
  Python: SiPython,
  Flask: SiFlask,
  "Oracle APEX": GrOracle,
  "Oracle SQL": FaDatabase,
  "PL/SQL": FaDatabase,
  "Tailwind CSS": SiTailwindcss,
  "React.js": SiReact,
};

const AnimatedLucideIcon = ({ children, delay = 0, className = "" }) => (
  <motion.span
    initial={{ scale: 0, rotate: -35, opacity: 0 }}
    animate={{ scale: 1, rotate: 0, opacity: 1 }}
    transition={{
      type: "spring",
      stiffness: 260,
      damping: 18,
      delay,
    }}
    className={`inline-flex items-center justify-center ${className}`}
  >
    {children}
  </motion.span>
);

function matchesTechnology(project, category) {
  if (category === "All") return true;

  return project.tech.some((technology) => {
    if (category === "Java") return /^Java(?:\s|$)/i.test(technology);
    return technology.toLowerCase() === category.toLowerCase();
  });
}

function ProjectLink({ href, children, primary = false }) {
  const baseClasses =
    "group/link flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5";

  const style = {
    backgroundColor: primary ? COLORS.text : "transparent",
    borderColor: primary ? COLORS.text : COLORS.muted,
    color: primary ? "#FFFFFF" : COLORS.text,
  };

  if (!href) {
    return (
      <span
        className={`${baseClasses} cursor-not-allowed opacity-50`}
        style={style}
        aria-disabled="true"
        title="Link not available yet"
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClasses}
      style={style}
    >
      {children}
    </a>
  );
}

function TechnologyDock({ activeCategory, onCategoryChange }) {
  const dockRef = useRef(null);
  const buttonRefs = useRef([]);

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const pointerX = event.clientX;

    buttonRefs.current.forEach((button) => {
      if (!button) return;
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const distance = Math.abs(pointerX - centerX);
      const influence = Math.max(0, 1 - distance / 150);
      const scale = 1 + influence * 0.27;

      button.style.transform = `scale(${scale})`;
    });
  };

  const handlePointerLeave = () => {
    buttonRefs.current.forEach((button) => {
      if (button) {
        button.style.transform = "scale(1)";
      }
    });
  };

  return (
    <div className="relative">
      <div
        ref={dockRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="technology-dock flex flex-wrap items-center justify-center gap-x-3 gap-y-4 px-2 pb-5 pt-3 sm:gap-x-3.5"
        role="group"
        aria-label="Filter projects by technology"
      >
        {categories.map((category, index) => {
          const Icon = technologyIcons[category] || FaCode;
          const isActive = activeCategory === category;
          const brandColor = technologyColors[category] || COLORS.text;

          return (
            <motion.button
              key={category}
              ref={(element) => {
                buttonRefs.current[index] = element;
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + index * 0.025 }}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={isActive}
              className="technology-dock-item group relative flex origin-bottom flex-col items-center justify-center gap-2 rounded-xl border px-4 py-3 outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-out"
              style={{
                transform: "scale(1)",
                backgroundColor: isActive ? COLORS.elevated : COLORS.surface,
                borderColor: isActive ? COLORS.accent : COLORS.muted,
                color: isActive ? COLORS.text : COLORS.secondary,
                boxShadow: isActive ? "0 6px 18px rgba(0, 35, 73, 0.08)" : "none",
              }}
            >
              <Icon
                className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{ color: brandColor }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-xs font-semibold sm:text-sm">
                {category}
              </span>
              {isActive && (
                <span
                  className="absolute -bottom-1 h-1 w-5 rounded-full"
                  style={{ backgroundColor: COLORS.accent }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
      <style>{`
        .technology-dock-item {
          will-change: transform;
          transform-origin: center bottom;
          transition: transform 0.1s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .technology-dock-item {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function ProjectTechBadge({ technology }) {
  const Icon = projectTechnologyIcons[technology] || FaCode;
  const brandColor = technologyColors[technology] || COLORS.text;

  return (
    <span
      className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition duration-150"
      style={{
        backgroundColor: COLORS.background,
        borderColor: COLORS.muted,
        color: COLORS.text,
      }}
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0"
        style={{ color: brandColor }}
        aria-hidden="true"
      />
      {technology}
    </span>
  );
}

function ProjectCard({ project, index, isCollapsed, onToggle }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      className="group overflow-hidden rounded-2xl border shadow-xs transition duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.muted,
      }}
    >
      <div
        className="relative border-b p-6"
        style={{
          backgroundColor: COLORS.elevated,
          borderColor: COLORS.muted,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AnimatedLucideIcon delay={0.2 + index * 0.06}>
              <FolderGit2
                className="h-4 w-4"
                style={{ color: COLORS.accent }}
              />
            </AnimatedLucideIcon>
            <p
              className="font-mono text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: COLORS.accent }}
            >
              Project {String(index + 1).padStart(2, "0")}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={onToggle}
            aria-expanded={!isCollapsed}
            aria-label={`${isCollapsed ? "Expand" : "Collapse"} ${project.title}`}
            title={isCollapsed ? "Expand project" : "Collapse project"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition duration-200 hover:opacity-80"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.muted,
              color: COLORS.text,
            }}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isCollapsed ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <h2 className="mt-5 text-xl font-bold leading-snug tracking-tight">
          {project.title}
        </h2>

        <p
          className="mt-3 text-xs font-medium leading-5"
          style={{ color: COLORS.secondary }}
        >
          {project.category}
        </p>

        <div
          className="mt-5 h-0.5 w-12 rounded-full transition-all duration-300 group-hover:w-20"
          style={{ backgroundColor: COLORS.accent }}
        />
      </div>

      {!isCollapsed ? (
        <div className="p-5 sm:p-6">
          <p
            className="text-sm leading-7"
            style={{ color: COLORS.secondary }}
          >
            {project.description}
          </p>

          <div className="mt-6">
            <p
              className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: COLORS.secondary }}
            >
              <Layers className="h-3.5 w-3.5" style={{ color: COLORS.accent }} />
              <span>Technologies</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <ProjectTechBadge key={technology} technology={technology} />
              ))}
            </div>
          </div>

          <div
            className="mt-6 flex gap-3 border-t pt-5"
            style={{ borderColor: COLORS.muted }}
          >
            <ProjectLink href={project.github}>
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </ProjectLink>
            <ProjectLink href={project.demo} primary>
              <span>Live Demo</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </ProjectLink>
          </div>
        </div>
      ) : (
        <div className="px-5 py-4 sm:px-6">
          <p
            className="text-xs font-medium leading-6"
            style={{ color: COLORS.secondary }}
          >
            {project.tech.slice(0, 3).join(" · ")}
            {project.tech.length > 3 ? " ..." : ""}
          </p>
          <p className="mt-2 text-xs" style={{ color: COLORS.accent }}>
            Project details collapsed
          </p>
        </div>
      )}
    </motion.article>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [collapsedProjects, setCollapsedProjects] = useState(() => new Set());

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesTechnology(project, activeCategory)),
    [activeCategory]
  );

  function toggleProject(title) {
    setCollapsedProjects((previous) => {
      const updated = new Set(previous);
      if (updated.has(title)) updated.delete(title);
      else updated.add(title);
      return updated;
    });
  }

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative px-6 py-16 text-center sm:py-20 lg:py-24"
      >
        <div
          className="mx-auto mb-5 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em]"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.muted,
            color: COLORS.accent,
          }}
        >
          <AnimatedLucideIcon delay={0.2}>
            <Sparkles className="h-3.5 w-3.5" />
          </AnimatedLucideIcon>
          <span>Selected Work</span>
        </div>
        <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Projects That
          <span
            className="mt-2 block"
            style={{ color: COLORS.secondary }}
          >
            Solve Problems.
          </span>
        </h1>
        <p
          className="mx-auto mt-6 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
          style={{ color: COLORS.secondary }}
        >
          A collection of projects demonstrating my experience with backend
          development, databases, enterprise applications, and modern web
          technologies.
        </p>
        <div
          className="mx-auto mt-8 h-px w-20"
          style={{ backgroundColor: COLORS.muted }}
        />
      </motion.section>

      <section className="relative mx-auto max-w-7xl px-4 pb-6 sm:px-6 md:px-10">
        <div className="mb-3 flex items-center justify-center gap-2">
          <AnimatedLucideIcon delay={0.3}>
            <Filter className="h-3.5 w-3.5" style={{ color: COLORS.accent }} />
          </AnimatedLucideIcon>
          <p
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: COLORS.secondary }}
          >
            Filter by technology
          </p>
        </div>
        <TechnologyDock
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pt-3 md:px-10">
        <div
          className="flex items-center justify-between border-b pb-4"
          style={{ borderColor: COLORS.muted }}
        >
          <div className="flex items-center gap-2">
            <FolderGit2 className="h-4 w-4" style={{ color: COLORS.accent }} />
            <p className="text-sm" style={{ color: COLORS.secondary }}>
              Showing{" "}
              <span className="font-bold" style={{ color: COLORS.text }}>
                {filteredProjects.length}
              </span>{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </p>
          </div>
          {activeCategory !== "All" && (
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 transition hover:opacity-70"
              style={{ color: COLORS.accent }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear filter</span>
            </button>
          )}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-10 md:px-10 lg:py-14">
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  isCollapsed={collapsedProjects.has(project.title)}
                  onToggle={() => toggleProject(project.title)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border px-6 py-16 text-center shadow-xs"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.muted,
            }}
          >
            <SearchX
              className="mx-auto mb-3 h-10 w-10"
              style={{ color: COLORS.accent }}
            />
            <h2 className="text-xl font-bold">No projects found</h2>
            <p
              className="mt-3 text-sm leading-6"
              style={{ color: COLORS.secondary }}
            >
              There are currently no projects tagged with{" "}
              <span className="font-semibold" style={{ color: COLORS.text }}>
                {activeCategory}
              </span>
              . Try another technology.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              style={{
                backgroundColor: COLORS.text,
              }}
            >
              <RotateCcw className="h-4 w-4" />
              <span>Show all projects</span>
            </button>
          </motion.div>
        )}
      </section>

      {/* <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative px-6 pb-20 pt-4 sm:pb-24"
      > */}
        {/* <div
          className="mx-auto max-w-4xl rounded-2xl border px-6 py-12 text-center shadow-xs sm:px-12 sm:py-16"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.muted,
          }}
        > */}
          {/* <div
            className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border"
            style={{
              backgroundColor: COLORS.accentSoft,
              borderColor: COLORS.muted,
            }}
          >
            <Send className="h-5 w-5" style={{ color: COLORS.accent }} />
          </div> */}

          {/* <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: COLORS.accent }}
          >
            Have an idea?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Let's build something useful.
          </h2> */}
          {/* <p
            className="mx-auto mt-4 max-w-xl text-sm leading-7"
            style={{ color: COLORS.secondary }}
          >
            I'm open to discussing software projects, technical ideas, and
            relevant development opportunities.
          </p> */}
          {/* <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: COLORS.text,
            }}
          >
            <span>Contact Me</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a> */}
        {/* </div> */}
      {/* </motion.section> */}
    </main>
  );
}

export default Projects;