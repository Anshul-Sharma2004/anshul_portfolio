import { motion } from "framer-motion";
import {
  ArrowRight,
  User,
  Code2,
  Server,
  BookOpen,
  GraduationCap,
  Building2,
  Calendar,
  MapPin,
  Briefcase,
  Sparkles,
  CheckCircle2,
  Layers,
} from "lucide-react";

const colors = {
  background: "var(--color-ivory)",
  surface: "var(--color-surface)",
  elevated: "#F3EDE0",
  muted: "var(--color-border)",
  secondary: "var(--color-muted-text)",
  text: "var(--color-blue)",
  accent: "var(--color-gold)",
  accentSoft: "var(--color-gold-soft)",
};

const experiences = [
  {
    role: "Associate Developer",
    company: "Egisedge Technologies Pvt. Ltd.",
    period: "July 2025 – September 2026",
    current: true,
    highlights: [
      "Building scalable backend services, RESTful APIs, and secure authentication systems using Java, Spring Boot, and Node.js.",
      "Developing responsive, modern web interfaces with React.js.",
      "Working with Oracle APEX, PL/SQL, and enterprise application integrations.",
    ],
    tags: ["Java", "Spring Boot", "Node.js", "React.js", "Oracle APEX", "PL/SQL"],
  },
  {
    role: "Software Engineer Trainee",
    company: "Globe Teleservices Pvt. Ltd.",
    period: "January 2025 – July 2025",
    current: false,
    highlights: [
      "PHP & Laravel: Developed secure, database-driven web applications using MVC architecture, RESTful APIs, authentication, CRUD operations, and role-based access control.",
      "HTML5, CSS3 & Bootstrap: Designed responsive interfaces and reusable UI components.",
      "JavaScript & AJAX: Built interactive web pages with asynchronous data loading.",
      "MySQL: Designed relational database schemas and wrote optimized SQL queries using joins, indexes, stored procedures, and reports.",
    ],
    tags: ["PHP", "Laravel", "MySQL", "JavaScript", "AJAX", "Bootstrap"],
  },
  {
    role: "Software Engineer Intern",
    company: "Solitaire Infosys Pvt. Ltd.",
    period: "June 2024 – July 2024",
    current: false,
    highlights: [
      "Developed and optimized Java-based applications using core object-oriented programming (OOP) principles.",
      "Focused on clean code, efficient logic, structured debugging, and maintainable software solutions.",
    ],
    tags: ["Java", "OOP", "Debugging", "Clean Code"],
  },
];

const principles = [
  {
    number: "01",
    title: "Problem Solving",
    icon: Code2,
    description:
      "I focus on understanding requirements, writing clean code, and building solutions that are practical and maintainable.",
  },
  {
    number: "02",
    title: "Backend Engineering",
    icon: Server,
    description:
      "I enjoy working with APIs, business logic, databases, authentication, and application architecture.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    icon: BookOpen,
    description:
      "I keep improving my programming, system design, and software engineering skills through consistent practice.",
  },
];

const coreInterests = [
  "Java",
  "Spring Boot",
  "REST APIs",
  "React.js",
  "Node.js",
  "SQL",
  "Oracle APEX",
];

const AnimatedIcon = ({ children, delay = 0, className = "" }) => (
  <motion.span
    initial={{ scale: 0, rotate: -25, opacity: 0 }}
    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
    viewport={{ once: true }}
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

function About() {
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
          <Sparkles className="h-3.5 w-3.5" />
          <span>Get To Know Me</span>
        </div>

        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          About <span style={{ color: colors.secondary }}>Me.</span>
        </h1>

        <p
          className="mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
          style={{ color: colors.secondary }}
        >
          My journey, experience, and passion for building useful software
          applications.
        </p>

        <div
          className="mx-auto mt-8 h-px w-20"
          style={{ backgroundColor: colors.muted }}
        />
      </motion.section>

      {/* Introduction & Principles */}
      <section className="relative mx-auto grid max-w-7xl gap-8 px-6 pb-16 md:grid-cols-2 md:px-10 lg:gap-12">
        {/* Who I Am Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col justify-between rounded-2xl border p-7 shadow-xs sm:p-10"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.muted,
          }}
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: colors.elevated,
                  borderColor: colors.muted,
                }}
              >
                <AnimatedIcon delay={0.2}>
                  <User className="h-5 w-5" style={{ color: colors.accent }} />
                </AnimatedIcon>
              </div>
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: colors.accent }}
              >
                Who I Am
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Developer Who Loves Building.
            </h2>

            <p
              className="mt-6 text-sm leading-8 sm:text-base"
              style={{ color: colors.secondary }}
            >
              I'm Anshul Sharma, a software developer interested in backend
              development, web technologies, and database-driven applications.
              I enjoy understanding problems, designing solutions, and writing
              maintainable code.
            </p>

            {/* Tech Stack Pill Badges */}
            <div className="mt-6">
              <p
                className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: colors.secondary }}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Technical Interests</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {coreInterests.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: colors.elevated,
                      borderColor: colors.muted,
                      color: colors.text,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-9">
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:opacity-90"
                style={{
                  backgroundColor: colors.text,
                }}
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Principles Stack */}
        <div className="flex flex-col justify-between gap-4">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + idx * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -3,
                  backgroundColor: colors.elevated,
                }}
                className="group rounded-2xl border p-6 shadow-xs transition-colors duration-200 sm:p-7"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.muted,
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors"
                    style={{
                      backgroundColor: colors.elevated,
                      borderColor: colors.muted,
                    }}
                  >
                    <AnimatedIcon delay={0.25 + idx * 0.1}>
                      <Icon
                        className="h-5 w-5"
                        style={{ color: colors.accent }}
                      />
                    </AnimatedIcon>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold tracking-tight">
                        {item.title}
                      </h3>
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: colors.accent }}
                      >
                        {item.number}
                      </span>
                    </div>

                    <p
                      className="mt-2.5 text-sm leading-7"
                      style={{ color: colors.secondary }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Education */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto max-w-7xl px-6 py-14 md:px-10 lg:py-20"
      >
        <div className="mb-8 flex items-center gap-3.5">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.muted,
            }}
          >
            <GraduationCap className="h-5 w-5" style={{ color: colors.accent }} />
          </div>
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: colors.accent }}
            >
              Education
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Academic Background
            </h2>
          </div>
        </div>

        <article
          className="rounded-2xl border p-6 shadow-xs sm:p-9"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.muted,
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-5">
              <div
                className="hidden h-16 w-12 shrink-0 items-center justify-center rounded-xl border sm:flex"
                style={{
                  backgroundColor: colors.elevated,
                  borderColor: colors.muted,
                }}
              >
                <GraduationCap
                  className="h-6 w-6"
                  style={{ color: colors.text }}
                />
              </div>

              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: colors.secondary }}
                >
                  Bachelor's Degree
                </p>

                <h3 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                  B.Tech in Computer Science and Engineering
                </h3>

                <div
                  className="mt-4 space-y-2 text-sm"
                  style={{ color: colors.secondary }}
                >
                  <p className="flex items-center gap-2.5">
                    <Building2
                      className="h-4 w-4 shrink-0"
                      style={{ color: colors.text }}
                    />
                    <span>
                      <strong
                        className="font-semibold"
                        style={{ color: colors.text }}
                      >
                        University:
                      </strong>{" "}
                      Indira Gandhi University, Meerpur
                    </span>
                  </p>

                  <p className="flex items-center gap-2.5">
                    <GraduationCap
                      className="h-4 w-4 shrink-0"
                      style={{ color: colors.text }}
                    />
                    <span>
                      <strong
                        className="font-semibold"
                        style={{ color: colors.text }}
                      >
                        College:
                      </strong>{" "}
                      Rao Pahlad Singh College of Engineering and Technology
                    </span>
                  </p>

                  <p className="flex items-center gap-2.5">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: colors.text }}
                    />
                    <span>Mahendergarh, Haryana</span>
                  </p>
                </div>
              </div>
            </div>

            <span
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: colors.elevated,
                borderColor: colors.muted,
                color: colors.text,
              }}
            >
              <Calendar className="h-4 w-4" style={{ color: colors.accent }} />
              <span>2021 – 2025</span>
            </span>
          </div>
        </article>
      </motion.section>

      {/* Professional Experience */}
      <section className="relative mx-auto max-w-7xl px-6 py-14 md:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex items-center gap-3.5"
        >
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.muted,
            }}
          >
            <Briefcase className="h-5 w-5" style={{ color: colors.accent }} />
          </div>
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.22em]"
              style={{ color: colors.accent }}
            >
              Career Journey
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Professional Experience
            </h2>
          </div>
        </motion.div>

        <div className="relative space-y-6">
          {/* Vertical Timeline Line */}
          <div
            className="absolute bottom-8 left-[21px] top-8 hidden w-px sm:block"
            style={{ backgroundColor: colors.muted }}
          />

          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
              className="relative flex gap-5 rounded-2xl border p-6 shadow-xs transition-shadow sm:gap-7 sm:p-8"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.muted,
              }}
            >
              {/* Timeline Node Icon */}
              <div
                className="relative z-10 mt-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:flex"
                style={{
                  backgroundColor: colors.elevated,
                  borderColor: colors.muted,
                  color: colors.text,
                }}
              >
                <Briefcase className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold sm:text-xl">
                        {experience.role}
                      </h3>
                      {experience.current && (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                          style={{
                            backgroundColor: "#ECFDF5",
                            borderColor: "#A7F3D0",
                            color: "#065F46",
                          }}
                        >
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
                          Current
                        </span>
                      )}
                    </div>

                    <p
                      className="mt-2 flex items-center gap-2 text-sm font-medium sm:text-base"
                      style={{ color: colors.secondary }}
                    >
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>{experience.company}</span>
                    </p>
                  </div>

                  <span
                    className="inline-flex w-fit items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: colors.elevated,
                      borderColor: colors.muted,
                      color: colors.text,
                    }}
                  >
                    <Calendar
                      className="h-3.5 w-3.5"
                      style={{ color: colors.accent }}
                    />
                    <span>{experience.period}</span>
                  </span>
                </div>

                {/* Scannable Bullet List */}
                <ul className="mt-5 space-y-2.5">
                  {experience.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-7 sm:text-base"
                      style={{ color: colors.secondary }}
                    >
                      <CheckCircle2
                        className="mt-1.5 h-4 w-4 shrink-0"
                        style={{ color: colors.accent }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Role Technology Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: colors.background,
                        borderColor: colors.muted,
                        color: colors.text,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      {/* <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="relative px-6 py-20 sm:py-24"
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
            <Send className="h-5 w-5" style={{ color: colors.accent }} />
          </div> */}

          {/* <p
            className="text-xs font-bold uppercase tracking-[0.22em]"
            style={{ color: colors.accent }}
          >
            Let's Connect
          </p> */}

          {/* <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Want to Know More?
          </h2> */}

          {/* <p
            className="mx-auto mt-4 max-w-lg text-sm leading-7 sm:text-base"
            style={{ color: colors.secondary }}
          >
            Let's connect and discuss projects, ideas, and relevant
            opportunities.
          </p> */}

          {/* <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-block"
          > */}
            {/* <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:opacity-90"
              style={{
                backgroundColor: colors.text,
              }}
            >
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a> */}
          {/* </motion.div> */}
        {/* </div> */}
      {/* </motion.section> */}
    </main>
  );
}

export default About;