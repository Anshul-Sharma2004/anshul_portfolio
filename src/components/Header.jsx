import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";

const COLORS = {
  background: "var(--color-blue)",
  surface: "var(--color-blue-light)",
  elevated: "var(--color-gold)",
  border: "rgba(235, 201, 116, 0.45)",
  secondary: "#6da1e1",
  text: "#e3e2de",
};

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Technology", id: "technology" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setIsMenuOpen(false);
  const resumePath = "/Anshul_Resume.pdf";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler
  const handleNavClick = (id) => {
    setActiveSection(id);
    closeMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -15,
      scale: 0.96,
      transition: { duration: 0.2, ease: "easeInOut" },
    },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.28,
        ease: "easeOut",
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed left-0 top-4 z-50 w-full px-4 sm:top-5"
    >
      <div className="relative mx-auto max-w-6xl">
        {/* Main Navbar Bar */}
        <div
          className="flex items-center justify-between rounded-full border px-4 py-2.5 shadow-xl backdrop-blur-xl sm:px-6"
          style={{
            backgroundColor: "rgba(0, 35, 73, 0.96)",
            borderColor: COLORS.border,
          }}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="group flex shrink-0 items-center gap-2.5 pl-1 text-left"
            aria-label="Anshul Sharma — Home"
          >
            <motion.span
              whileHover={{ rotate: 12, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-colors"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.elevated,
                color: COLORS.text,
              }}
            >
              A
            </motion.span>

            <span
              className="text-base font-semibold tracking-tight sm:text-lg"
              style={{ color: COLORS.text }}
            >
              Anshul
              <span style={{ color: COLORS.elevated }}>.</span>
            </span>
          </button>

          {/* Desktop Navigation with Sliding Active Indicator */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200"
                  style={{
                    color: isActive ? "#FFFFFF" : COLORS.secondary,
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full border"
                      style={{
                        backgroundColor: COLORS.elevated,
                        borderColor: "rgba(250, 245, 233, 0.35)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Resume Button */}
            <motion.a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition sm:inline-flex"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.elevated,
                color: COLORS.text,
              }}
            >
              <FileText
                className="h-4 w-4"
                strokeWidth={1.8}
                style={{ color: "#E5C97B" }}
              />
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </motion.a>

            {/* Mobile Hamburger / Close Toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden"
              style={{
                backgroundColor: isMenuOpen ? COLORS.surface : "transparent",
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="h-5 w-5" strokeWidth={1.8} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="h-5 w-5" strokeWidth={1.8} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border p-3 shadow-2xl backdrop-blur-xl lg:hidden"
              style={{
                backgroundColor: "rgba(0, 35, 73, 0.98)",
                borderColor: COLORS.border,
              }}
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.div key={link.id} variants={itemVariants}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className="mb-1 block w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors duration-200 last:mb-0"
                      style={{
                        backgroundColor: isActive
                          ? COLORS.elevated
                          : "transparent",
                        borderColor: isActive
                          ? "rgba(250, 245, 233, 0.3)"
                          : "transparent",
                        color: isActive ? "#FFFFFF" : COLORS.secondary,
                      }}
                    >
                      {link.name}
                    </button>
                  </motion.div>
                );
              })}

              {/* Mobile View Resume */}
              <motion.div variants={itemVariants}>
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold sm:hidden"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.elevated,
                    color: COLORS.text,
                  }}
                >
                  <FileText className="h-4 w-4" style={{ color: "#E5C97B" }} />
                  <span>View Resume</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}