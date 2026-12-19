import { motion } from "framer-motion";
import {
  Server,
  Code2,
  Database,
  Wrench,
  Sparkles,
  Layers,
} from "lucide-react";
import {
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { GrOracle } from "react-icons/gr";
import {
  FaJava,
  FaPlug,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaGithub,
  FaCode,
} from "react-icons/fa";

const colors = {
  background: "var(--color-ivory)",      // #FAF5E9
  surface: "var(--color-surface)",       // #FFFFFF
  elevated: "#F3EDE0",                   // Soft Warm Ivory/Gold Tint
  muted: "var(--color-border)",          // #DFD8C8
  secondary: "var(--color-muted-text)",  // #475569
  text: "var(--color-blue)",             // #002349 (Royal Blue)
  accent: "var(--color-gold)",           // #957C3D (Classic Gold)
  accentSoft: "var(--color-gold-soft)",  // #FBF8F1
};

const technologyGroups = [
  {
    title: "Backend Development",
    description: "Server-side programming and API development.",
    number: "01",
    icon: Server,
    skills: [
      { name: "Java", icon: FaJava, brandColor: "#D97706" },
      { name: "Spring Boot", icon: SiSpringboot, brandColor: "#16A34A" },
      { name: "Node.js", icon: SiNodedotjs, brandColor: "#15803D" },
      { name: "Express.js", icon: SiExpress, brandColor: "#002349" },
      { name: "REST APIs", icon: FaPlug, brandColor: "#0D9488" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    number: "02",
    icon: Code2,
    skills: [
      { name: "React.js", icon: SiReact, brandColor: "#0284C7" },
      { name: "JavaScript", icon: SiJavascript, brandColor: "#CA8A04" },
      { name: "HTML5", icon: FaHtml5, brandColor: "#EA580C" },
      { name: "CSS3", icon: FaCss3Alt, brandColor: "#2563EB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, brandColor: "#0891B2" },
    ],
  },
  {
    title: "Databases",
    description: "Working with relational and document databases.",
    number: "03",
    icon: Database,
    skills: [
      { name: "Oracle SQL", icon: GrOracle, brandColor: "#DC2626" },
      { name: "PL/SQL", icon: FaDatabase, brandColor: "#DC2626" },
      { name: "MySQL", icon: SiMysql, brandColor: "#1D4ED8" },
      { name: "MongoDB", icon: SiMongodb, brandColor: "#16A34A" },
    ],
  },
  {
    title: "Platforms & Tools",
    description: "Development environments and application tools.",
    number: "04",
    icon: Wrench,
    skills: [
      { name: "Oracle APEX", icon: GrOracle, brandColor: "#DC2626" },
      { name: "Git", icon: SiGit, brandColor: "#EA580C" },
      { name: "GitHub", icon: FaGithub, brandColor: "#002349" },
      { name: "Postman", icon: SiPostman, brandColor: "#EA580C" },
      { name: "VS Code", icon: FaCode, brandColor: "#0284C7" },
    ],
  },
];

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

function Technologies() {
  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Page Heading */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative px-6 py-16 text-center sm:py-20 lg:py-24"
      >
        <div
          className="mx-auto mb-5 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em]"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.muted,
            color: colors.accent,
          }}
        >
          <AnimatedLucideIcon delay={0.2}>
            <Sparkles className="h-3.5 w-3.5" />
          </AnimatedLucideIcon>
          <span>My Technical Skills</span>
        </div>

        <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Technologies I
          <span className="mt-2 block" style={{ color: colors.secondary }}>
            Work With.
          </span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
          style={{ color: colors.secondary }}
        >
          The languages, frameworks, databases, and tools I use to develop
          applications and solve software engineering problems.
        </p>

        <div
          className="mx-auto mt-8 h-px w-20"
          style={{ backgroundColor: colors.muted }}
        />
      </motion.section>

      {/* Technology Categories */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 md:px-10 lg:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {technologyGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: groupIndex * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-2xl border shadow-xs transition-shadow duration-300"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.muted,
                }}
              >
                {/* Category Header */}
                <div
                  className="border-b p-6 sm:p-7"
                  style={{
                    backgroundColor: colors.elevated,
                    borderColor: colors.muted,
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: colors.surface,
                          borderColor: colors.muted,
                        }}
                      >
                        <GroupIcon
                          className="h-5 w-5"
                          style={{ color: colors.accent }}
                        />
                      </div>

                      <div>
                        <p
                          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em]"
                          style={{ color: colors.accent }}
                        >
                          <Layers className="h-3 w-3" />
                          <span>Technical Area</span>
                        </p>

                        <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                          {group.title}
                        </h2>

                        <p
                          className="mt-2 text-sm leading-6"
                          style={{ color: colors.secondary }}
                        >
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className="shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold"
                      style={{
                        backgroundColor: colors.surface,
                        borderColor: colors.muted,
                        color: colors.accent,
                      }}
                    >
                      {group.number}
                    </span>
                  </div>
                </div>

                {/* Skill Cards */}
                <div className="grid grid-cols-2 gap-3.5 p-5 sm:grid-cols-3 sm:p-6">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{
                          y: -3,
                          backgroundColor: colors.elevated,
                        }}
                        className="group/skill rounded-xl border p-4 text-center transition-colors duration-200"
                        style={{
                          backgroundColor: colors.background,
                          borderColor: colors.muted,
                        }}
                      >
                        <div
                          className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover/skill:scale-110"
                          style={{
                            backgroundColor: colors.surface,
                            borderColor: colors.muted,
                          }}
                        >
                          <SkillIcon
                            className="h-6 w-6"
                            style={{ color: skill.brandColor }}
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-3 text-sm font-semibold">
                          {skill.name}
                        </h3>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Learning Section */}
      {/* <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="relative px-6 pb-20 sm:pb-24"
      > */}
        {/* <div
          className="mx-auto max-w-4xl rounded-2xl border px-6 py-12 text-center shadow-xs sm:px-12 sm:py-16"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.muted,
          }}
        > */}
          {/* <div
            className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border"
            style={{
              backgroundColor: colors.accentSoft,
              borderColor: colors.muted,
            }}
          >
            <BookOpen className="h-5 w-5" style={{ color: colors.accent }} />
          </div> */}

          {/* <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: colors.accent }}
          >
            Always Improving
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Learning Never Stops.
          </h2> */}

          {/* <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
            style={{ color: colors.secondary }}
          >
            I continuously improve my problem-solving skills, backend
            architecture knowledge, API development, and understanding of
            production-ready software.
          </p> */}

          {/* <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-block"
          > */}
            {/* <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:opacity-90"
              style={{
                backgroundColor: colors.text,
              }}
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a> */}
          {/* </motion.div> */}
        {/* </div> */}
      {/* </motion.section> */}
    </main>
  );
}

export default Technologies;