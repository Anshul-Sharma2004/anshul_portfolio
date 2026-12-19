import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Layers,
  Sparkles,
  Briefcase,
  GraduationCap,
  MapPin,
  Server,
  Code2,
  Database,
  FolderGit2,
} from "lucide-react";
import {
  FaJava,
  FaLinkedin,
  FaGithub,
  FaDatabase,
  FaPlug,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiMysql,
  SiMongodb,
  SiTailwindcss,
  SiPostgresql,
  SiSpring,
} from "react-icons/si";
import { GrOracle } from "react-icons/gr";

const colors = {
  background: "var(--color-ivory)",      // #FAF5E9 (Warm Ivory Canvas)
  surface: "var(--color-surface)",       // #FFFFFF (Crisp Cards)
  elevated: "#F3EDE0",                   // Soft Warm Ivory/Gold Tint
  border: "var(--color-border)",         // #DFD8C8 (Clean Border)
  text: "var(--color-blue)",             // #002349 (Deep Royal Blue Headings & Text)
  secondary: "var(--color-muted-text)",  // #475569 (Readable Slate Secondary Text)
  accent: "var(--color-blue)",           // #002349 (Primary Buttons & Active States)
  accentDark: "var(--color-blue-light)", // #0A3463
  highlight: "var(--color-gold)",        // #957C3D (Gold Borders, Rings & Highlights)
  highlightSoft: "var(--color-gold-soft)", // #FBF8F1 (Soft Gold Tint for Badges/Icons)
};

const orbitingTechs = [
  { name: "Java", icon: FaJava, color: "#D97706", angle: 0 },
  { name: "Spring Boot", icon: SiSpringboot, color: "#009B4D", angle: 45 },
  { name: "React.js", icon: SiReact, color: "#0284C7", angle: 90 },
  { name: "Node.js", icon: SiNodedotjs, color: "#15803D", angle: 135 },
  { name: "JavaScript", icon: SiJavascript, color: "#CA8A04", angle: 180 },
  { name: "Oracle", icon: GrOracle, color: "#DC2626", angle: 225 },
  { name: "MySQL", icon: SiMysql, color: "#1D4ED8", angle: 270 },
  { name: "MongoDB", icon: SiMongodb, color: "#16A34A", angle: 315 },
];

const highlights = [
  {
    value: "5+",
    title: "Projects",
    description: "Practical development work",
    icon: Layers,
    brandColor: "#009B4D",
  },
  {
    value: "Java",
    title: "Backend Development",
    description: "Spring Boot and REST APIs",
    icon: FaJava,
    brandColor: "#D97706",
    subIcon: SiSpringboot,
    subColor: "#009B4D",
  },
  {
    value: "React",
    title: "Frontend Development",
    description: "Modern, responsive interfaces",
    icon: SiReact,
    brandColor: "#0284C7",
    subIcon: SiTailwindcss,
    subColor: "#0891B2",
  },
  {
    value: "SQL",
    title: "Database Development",
    description: "Oracle, MySQL and MongoDB",
    icon: GrOracle,
    brandColor: "#DC2626",
    subIcon: FaDatabase,
    subColor: "#1D4ED8",
  },
];

const services = [
  {
    title: "Scalable Backend & APIs",
    description:
      "Designing secure RESTful APIs, authentication systems, and clean business logic with Java, Spring Boot, and Node.js.",
    icon: Server,
    techs: [
      { name: "Java", icon: FaJava, color: "#D97706" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#009B4D" },
      { name: "Node.js", icon: SiNodedotjs, color: "#15803D" },
    ],
  },
  {
    title: "Modern Full-Stack Web Apps",
    description:
      "Building responsive, component-driven frontends paired with reliable backend integrations for smooth user experiences.",
    icon: Code2,
    techs: [
      { name: "React.js", icon: SiReact, color: "#0284C7" },
      { name: "JavaScript", icon: SiJavascript, color: "#CA8A04" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#0891B2" },
    ],
  },
  {
    title: "Enterprise & Database Systems",
    description:
      "Developing data-intensive enterprise workflows, PL/SQL procedures, and interactive reporting using Oracle APEX & relational DBs.",
    icon: Database,
    techs: [
      { name: "Oracle APEX", icon: GrOracle, color: "#DC2626" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#2563EB" },
      { name: "MySQL", icon: SiMysql, color: "#1D4ED8" },
    ],
  },
];

const featuredProjects = [
  {
    number: "01",
    title: "Enterprise Retail Inventory & AI Insights Platform",
    category: "Full Stack Development | AI Integration",
    description:
      "Inventory management platform built with Java 17, Spring Boot, and PostgreSQL, integrating Spring AI for natural-language queries on stock and sales data.",
    tech: [
      { name: "Java 17", icon: FaJava, color: "#D97706" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#009B4D" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#2563EB" },
      { name: "Spring AI", icon: SiSpring, color: "#009B4D" },
    ],
  },
  {
    number: "02",
    title: "Hospital Management System",
    category: "Enterprise Application Development",
    description:
      "Centralized hospital operations platform built with Oracle APEX, SQL, and PL/SQL featuring patient registration, doctor scheduling, billing, and dashboards.",
    tech: [
      { name: "Oracle APEX", icon: GrOracle, color: "#DC2626" },
      { name: "PL/SQL", icon: FaDatabase, color: "#DC2626" },
      { name: "REST APIs", icon: FaPlug, color: "#009B4D" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};


const rotatingRoles = [
  "Full-Stack",
  "Backend",
  "Java & Spring Boot",
  "Enterprise",
];

function WordRotator({ words = rotatingRoles, interval = 2400 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="relative inline-flex items-baseline overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="inline-block font-bold"
          style={{ color: "var(--color-gold)" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Home() {
  return (
    <section
      style={{ backgroundColor: colors.background, color: colors.text }}
      className="relative min-h-screen overflow-hidden"
    >
      {/* 1. HERO SECTION */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-16 pt-28 md:grid-cols-2 md:px-10 lg:gap-20 lg:pb-20 lg:pt-32">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          {/* Availability Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-7 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium shadow-xs"
            style={{
              backgroundColor: colors.highlightSoft,
              borderColor: colors.highlight,
              color: colors.text,
            }}
          >
            <span
              className="h-2.5 w-2.5 animate-pulse rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            <span>Available for Opportunities</span>
            <motion.span
              initial={{ scale: 0, rotate: -90, opacity: 0 }}
              animate={{ scale: [0, 1.35, 1], rotate: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
              className="inline-flex"
            >
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: colors.accent }}
              />
            </motion.span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mb-4 text-sm font-bold tracking-[0.25em]"
            style={{ color: colors.accent }}
          >
            HELLO, I'M
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ color: colors.text }}
          >
            <span style={{ color: colors.highlight }}>Anshul Sharma</span>
            <br/>
          </motion.h1>

          {/* <motion.h2
            variants={itemVariants}
            className="mt-6 text-2xl font-semibold sm:text-3xl"
            style={{ color: colors.text }}
          >
            Software Developer
            <span style={{ color: colors.accent }}>.</span>
          </motion.h2> */}
          <motion.h2
  variants={itemVariants}
  className="mt-6 flex flex-wrap items-center gap-2 text-2xl font-semibold sm:text-3xl"
  style={{ color: colors.text }}
>
  <WordRotator
    words={["Full-Stack", "Backend", "Java & Spring", "Software"]}
  />
  <span>
    Developer<span style={{ color: colors.highlight }}>.</span>
  </span>
</motion.h2>


          <motion.p
  variants={itemVariants}
  className="mt-6 max-w-xl text-base leading-8 sm:text-lg"
  style={{ color: colors.secondary }}
>
  <WordRotator /> software developer specializing in{" "}
  <span className="font-semibold" style={{ color: colors.text }}>
    Java, Spring Boot, Node.js, and React.js
  </span>
  . From designing secure REST APIs and{" "}
  <span className="font-semibold" style={{ color: colors.text }}>
    Oracle APEX / PL/SQL
  </span>{" "}
  workflows to crafting responsive interfaces, I build software meant to scale.
</motion.p>

          {/* Quick Location & Degree Pills */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold"
            style={{ color: colors.text }}
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 shadow-2xs"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <MapPin
                className="h-3.5 w-3.5"
                style={{ color: colors.accent }}
              />
              Rewari, Haryana, India
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 shadow-2xs"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <GraduationCap
                className="h-3.5 w-3.5"
                style={{ color: colors.accent }}
              />
              B.Tech CSE (2025)
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-4"
          >
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-xl border-2 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:opacity-95"
                style={{
                  backgroundColor: colors.accent,
                  borderColor: colors.accent,
                }}
              >
                <span>View My Projects</span>
                <motion.span
                  initial={{ x: -8, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.65, ease: "easeOut" }}
                  className="inline-flex"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.span>
              </a>
            </motion.div>

            <motion.a
              href="/Anshul_Resume.pdf"
              download
              whileHover={{
                y: -3,
                backgroundColor: colors.highlightSoft,
              }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-3 rounded-xl border-2 px-6 py-3.5 text-sm font-semibold transition duration-200"
              style={{
                borderColor: colors.highlight,
                color: colors.text,
                backgroundColor: colors.surface,
              }}
            >
              <span>Download Resume</span>
              <motion.span
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.75, ease: "easeOut" }}
                className="inline-flex"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  style={{ color: colors.accent }}
                />
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="mt-9">
            <p
              className="mb-3.5 text-xs font-bold tracking-[0.18em]"
              style={{ color: colors.secondary }}
            >
              CONNECT WITH ME
            </p>

            <div className="flex items-center gap-3">
              {[
                {
                  href: "https://www.linkedin.com/in/anshulsharma1911/",
                  label: "LinkedIn",
                  icon: FaLinkedin,
                },
                {
                  href: "https://github.com/Anshul-Sharma2004/",
                  label: "GitHub",
                  icon: FaGithub,
                },
                {
                  href: "mailto:as5297174@gmail.com",
                  label: "Email",
                  icon: Mail,
                },
              ].map(({ href, label, icon: Icon }, idx) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 18,
                    delay: 0.8 + idx * 0.1,
                  }}
                  whileHover={{
                    y: -3,
                    scale: 1.05,
                    borderColor: colors.accent,
                  }}
                  whileTap={{ scale: 0.92 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border shadow-2xs transition-colors"
                  style={{
                    borderColor: colors.border,
                    backgroundColor: colors.surface,
                    color: colors.text,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content: Circular Profile Image + Orbiting Tech Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto flex h-[340px] w-[340px] items-center justify-center sm:h-[430px] sm:w-[430px]"
        >
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full sm:h-80 sm:w-80"
            style={{ backgroundColor: colors.elevated }}
          />

          {/* Outer Rotating Orbit Ring with Tech Icons */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 34,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border-2 border-dashed"
            style={{ borderColor: colors.border }}
          >
            {orbitingTechs.map((tech) => {
              const TechIcon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="absolute inset-0"
                  style={{
                    transform: `rotate(${tech.angle}deg)`,
                  }}
                >
                  <div
                    className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(-${tech.angle}deg)`,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 34,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      title={tech.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border shadow-md sm:h-12 sm:w-12"
                      style={{
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      }}
                    >
                      <TechIcon
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        style={{ color: tech.color }}
                      />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Subtle Inner Decorative Ring */}
          <div
            className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border-2 sm:h-[318px] sm:w-[318px]"
            style={{ borderColor: colors.highlight }}
          />

          {/* Circular Profile Photo Container */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative z-10 h-56 w-56 overflow-hidden rounded-full border-4 shadow-xl sm:h-72 sm:w-72"
            style={{
              borderColor: colors.accent,
              backgroundColor: colors.surface,
            }}
          >
            <img
              src="/Anshul_portfolio_image.jpeg"
              alt="Anshul Sharma - Software Developer"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* 2. HIGHLIGHTS BAR WITH REAL TECH ICONS */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        className="relative mx-auto max-w-7xl px-6 pb-16 md:px-10"
      >
        <div
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border shadow-xs sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: colors.border,
            borderColor: colors.border,
          }}
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;
            const SubIcon = item.subIcon;
            return (
              <motion.div
                key={item.title}
                whileHover={{
                  backgroundColor: colors.elevated,
                }}
                transition={{ duration: 0.2 }}
                className="group relative p-6 sm:p-7"
                style={{ backgroundColor: colors.surface }}
              >
                <div className="flex items-center justify-between gap-3">
                  <p
                    className="text-3xl font-bold tracking-tight"
                    style={{ color: colors.text }}
                  >
                    {item.value}
                  </p>

                  <div className="flex items-center gap-1.5">
                    <motion.div
                      initial={{ scale: 0, rotate: -45, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 16,
                        delay: 0.65 + index * 0.12,
                      }}
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: colors.background,
                        borderColor: colors.border,
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: item.brandColor }}
                      />
                    </motion.div>

                    {SubIcon && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 240,
                          damping: 16,
                          delay: 0.75 + index * 0.12,
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border"
                        style={{
                          backgroundColor: colors.background,
                          borderColor: colors.border,
                        }}
                      >
                        <SubIcon
                          className="h-4 w-4"
                          style={{ color: item.subColor }}
                        />
                      </motion.div>
                    )}
                  </div>
                </div>

                <h3
                  className="mt-4 text-sm font-bold"
                  style={{ color: colors.text }}
                >
                  {item.title}
                </h3>

                <p
                  className="mt-1.5 text-sm leading-6"
                  style={{ color: colors.secondary }}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* 3. CURRENT ROLE & EXPERIENCE STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-7xl px-6 pb-16 md:px-10"
      >
        <div
          className="flex flex-col justify-between gap-6 rounded-2xl border p-6 shadow-xs sm:flex-row sm:items-center sm:p-8"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <div className="flex items-start gap-4 sm:items-center">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: colors.highlightSoft,
                borderColor: colors.highlight,
              }}
            >
              <Briefcase
                className="h-5 w-5"
                style={{ color: colors.accent }}
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="text-xs font-bold uppercase tracking-[0.18em]"
                  style={{ color: colors.accent }}
                >
                  Currently Working As
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: colors.highlightSoft,
                    borderColor: colors.highlight,
                    color: colors.text,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: colors.accent }}
                  />
                  July 2025 – September 2026
                </span>
              </div>

              <h3 className="mt-1.5 text-lg font-bold sm:text-xl">
                Associate Developer{" "}
                <span
                  className="font-medium"
                  style={{ color: colors.secondary }}
                >
                  at Egisedge Technologies Pvt. Ltd.
                </span>
              </h3>
            </div>
          </div>

          <a
            href="#about"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: colors.elevated,
              borderColor: colors.border,
              color: colors.text,
            }}
          >
            <span>Full Experience</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              style={{ color: colors.accent }}
            />
          </a>
        </div>
      </motion.div>

      {/* 4. WHAT I DO / CORE EXPERTISE */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl px-6 py-8 md:px-10 lg:py-12"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: colors.accent }}
            >
              Core Expertise
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              What I Build
            </h2>
          </div>

          <a
            href="#technology"
            className="group inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-80"
            style={{ color: colors.accent }}
          >
            <span>Explore full tech stack</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <motion.div
                key={service.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-2xl border p-6 shadow-xs sm:p-7"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                <div>
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: colors.highlightSoft,
                      borderColor: colors.highlight,
                    }}
                  >
                    <ServiceIcon
                      className="h-5 w-5"
                      style={{ color: colors.accent }}
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight">
                    {service.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-7"
                    style={{ color: colors.secondary }}
                  >
                    {service.description}
                  </p>
                </div>

                <div
                  className="mt-6 flex flex-wrap gap-2 border-t pt-4"
                  style={{ borderColor: colors.border }}
                >
                  {service.techs.map((t) => {
                    const TIcon = t.icon;
                    return (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: colors.background,
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                      >
                        <TIcon
                          className="h-3.5 w-3.5"
                          style={{ color: t.color }}
                        />
                        {t.name}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* 5. FEATURED PROJECTS PREVIEW */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 md:px-10 lg:pb-28 lg:pt-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: colors.accent }}
            >
              Featured Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Selected Projects
            </h2>
          </div>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-80"
            style={{ color: colors.accent }}
          >
            <span>View all 7 projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border shadow-xs"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <div
                className="border-b p-6"
                style={{
                  backgroundColor: colors.elevated,
                  borderColor: colors.border,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
                    <FolderGit2
                      className="h-4 w-4"
                      style={{ color: colors.accent }}
                    />
                    <span style={{ color: colors.accent }}>
                      Project {project.number}
                    </span>
                  </span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: colors.secondary }}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <p
                  className="text-sm leading-7"
                  style={{ color: colors.secondary }}
                >
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => {
                    const TIcon = t.icon;
                    return (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: colors.background,
                          borderColor: colors.border,
                          color: colors.text,
                        }}
                      >
                        <TIcon
                          className="h-3.5 w-3.5"
                          style={{ color: t.color }}
                        />
                        {t.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Home;