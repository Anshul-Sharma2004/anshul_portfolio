import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Briefcase,
  ArrowUpRight,
  ArrowRight,
  Send,
  Sparkles,
  MessageSquare,
  User,
  AtSign,
  FileText,
  CheckCircle2,
  AlertCircle,
  Quote,
  Loader2,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const WEB3FORMS_ACCESS_KEY = "e8b957f8-f202-4bce-905e-dc0322b9ae5b";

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

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    label: "EMAIL",
    value: "as5297174@gmail.com",
    href: "mailto:as5297174@gmail.com",
    icon: Mail,
  },
  {
    label: "LOCATION",
    value: "Rewari, Haryana, India",
    icon: MapPin,
  },
  {
    label: "AVAILABILITY",
    value: "Open to relevant opportunities",
    icon: Briefcase,
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anshulsharma1911/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Anshul-Sharma2004",
    icon: FaGithub,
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

function FieldError({ id, error }) {
  if (!error) return null;

  return (
    <p
      id={id}
      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
      role="alert"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{error}</span>
    </p>
  );
}

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSending, setIsSending] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    if (status.text) setStatus({ type: "", text: "" });
  }

  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: "", text: "" });
      return;
    }

    try {
      setIsSending(true);
      setStatus({ type: "", text: "" });

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Portfolio Inquiry: ${form.subject.trim()}`,
          message: form.message.trim(),
          from_name: "Anshul Portfolio",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          text: "Thank you! Your message has been sent directly to Anshul.",
        });
        setForm(initialForm);
      } else {
        setStatus({
          type: "error",
          text:
            result.message ||
            "Could not send message right now. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSending(false);
    }
  }

  const inputClass =
    "w-full border-b bg-transparent py-3 text-sm outline-none transition placeholder:text-[#94A3B8] focus:border-[#002349]";

  function getInputStyle(hasError) {
    return {
      borderColor: hasError ? "#DC2626" : colors.muted,
      color: colors.text,
    };
  }

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      {/* Main Content */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 max-w-3xl sm:mb-20"
        >
          <div
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em]"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.muted,
              color: colors.accent,
            }}
          >
            <AnimatedLucideIcon delay={0.2}>
              <Sparkles className="h-3.5 w-3.5" />
            </AnimatedLucideIcon>
            <span>Contact</span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Let's build
            <br />
            something{" "}
            <span style={{ color: colors.secondary }}>meaningful.</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-8 sm:text-lg"
            style={{ color: colors.secondary }}
          >
            Have a project in mind, a collaboration opportunity, or just want to
            connect? I'd like to hear from you.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Column */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.muted,
                  }}
                >
                  <AnimatedLucideIcon delay={0.2}>
                    <MessageSquare
                      className="h-5 w-5"
                      style={{ color: colors.accent }}
                    />
                  </AnimatedLucideIcon>
                </div>
                <h2 className="text-xl font-bold tracking-tight">
                  Get in touch
                </h2>
              </div>

              <p
                className="mt-4 max-w-sm text-sm leading-7"
                style={{ color: colors.secondary }}
              >
                I'm interested in backend development, building useful products,
                and collaborating with people who care about good software.
              </p>

              {/* Contact Details */}
              <div className="mt-9 space-y-4">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 rounded-xl border p-4 shadow-xs"
                      style={{
                        backgroundColor: colors.surface,
                        borderColor: colors.muted,
                      }}
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                        style={{
                          backgroundColor: colors.elevated,
                          borderColor: colors.muted,
                        }}
                      >
                        <Icon
                          className="h-4 w-4"
                          style={{ color: colors.text }}
                        />
                      </div>

                      <div className="min-w-0">
                        <p
                          className="text-[10px] font-bold tracking-[0.18em]"
                          style={{ color: colors.secondary }}
                        >
                          {item.label}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 inline-block break-all text-sm font-semibold transition hover:opacity-75"
                            style={{ color: colors.text }}
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p
                            className="mt-1 text-sm font-semibold"
                            style={{ color: colors.text }}
                          >
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div
                className="mt-10 border-t pt-6"
                style={{ borderColor: colors.muted }}
              >
                <p
                  className="mb-4 text-xs font-bold tracking-[0.18em]"
                  style={{ color: colors.secondary }}
                >
                  FIND ME ONLINE
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const SocialIcon = social.icon;
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, backgroundColor: colors.elevated }}
                        className="group inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition"
                        style={{
                          backgroundColor: colors.surface,
                          borderColor: colors.muted,
                          color: colors.text,
                        }}
                      >
                        <SocialIcon className="h-4 w-4" />
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          style={{ color: colors.secondary }}
                        />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quote */}
            <div
              className="mt-10 hidden rounded-xl border p-4 lg:flex lg:items-start lg:gap-3"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.muted,
              }}
            >
              <Quote
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: colors.accent }}
              />
              <p
                className="text-sm italic leading-6"
                style={{ color: colors.secondary }}
              >
                Good things happen when people build together.
              </p>
            </div>
          </motion.aside>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
            className="rounded-2xl border p-6 shadow-xs sm:p-10"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.muted,
            }}
          >
            <div className="mb-8 flex items-start gap-4">
              <div
                className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.muted,
                }}
              >
                <Send className="h-5 w-5" style={{ color: colors.accent }} />
              </div>

              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: colors.accent }}
                >
                  Have a question?
                </p>

                <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                  Send me a message
                </h2>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: colors.secondary }}
                >
                  Fill in the form below with a few details about what you'd
                  like to discuss.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: colors.text }}
                  >
                    <User
                      className="h-3.5 w-3.5"
                      style={{ color: colors.secondary }}
                    />
                    <span>
                      Your name{" "}
                      <span style={{ color: colors.accent }}>*</span>
                    </span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name here"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass}
                    style={getInputStyle(errors.name)}
                  />

                  <FieldError id="name-error" error={errors.name} />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: colors.text }}
                  >
                    <AtSign
                      className="h-3.5 w-3.5"
                      style={{ color: colors.secondary }}
                    />
                    <span>
                      Email address{" "}
                      <span style={{ color: colors.accent }}>*</span>
                    </span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass}
                    style={getInputStyle(errors.email)}
                  />

                  <FieldError id="email-error" error={errors.email} />
                </div>

                {/* Subject */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: colors.text }}
                  >
                    <FileText
                      className="h-3.5 w-3.5"
                      style={{ color: colors.secondary }}
                    />
                    <span>
                      Subject <span style={{ color: colors.accent }}>*</span>
                    </span>
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "subject-error" : undefined
                    }
                    className={inputClass}
                    style={getInputStyle(errors.subject)}
                  />

                  <FieldError id="subject-error" error={errors.subject} />
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: colors.text }}
                  >
                    <MessageSquare
                      className="h-3.5 w-3.5"
                      style={{ color: colors.secondary }}
                    />
                    <span>
                      Your message{" "}
                      <span style={{ color: colors.accent }}>*</span>
                    </span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about your project or idea..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={`${inputClass} resize-y`}
                    style={getInputStyle(errors.message)}
                  />

                  <div className="mt-2 flex items-start justify-between gap-4">
                    {errors.message ? (
                      <FieldError id="message-error" error={errors.message} />
                    ) : (
                      <p
                        className="text-xs"
                        style={{ color: colors.secondary }}
                      >
                        Minimum 10 characters
                      </p>
                    )}

                    <span
                      className="shrink-0 font-mono text-xs"
                      style={{ color: colors.secondary }}
                    >
                      {form.message.length}/2000
                    </span>
                  </div>
                </div>
              </div>

              {/* Status */}
              <AnimatePresence>
                {status.text && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6"
                    style={
                      status.type === "error"
                        ? {
                            backgroundColor: "#FEF2F2",
                            borderColor: "#FECACA",
                            color: "#991B1B",
                          }
                        : {
                            backgroundColor: "#ECFDF5",
                            borderColor: "#A7F3D0",
                            color: "#065F46",
                          }
                    }
                  >
                    {status.type === "error" ? (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    <span>{status.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit */}
              <div className="mt-8">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl px-7 py-4 text-sm font-semibold text-white shadow-sm transition duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  style={{
                    backgroundColor: colors.text,
                  }}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>

                <p
                  className="mt-4 text-xs leading-5"
                  style={{ color: colors.secondary }}
                >
                  Fields marked with{" "}
                  <span style={{ color: colors.accent }}>*</span> are required.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative border-t"
        style={{ borderColor: colors.muted }}
      >
        <div
          className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16"
          style={{ color: colors.secondary }}
        >
          <p>© {new Date().getFullYear()} Anshul Sharma</p>
          <p>Designed with simplicity in mind.</p>
        </div>
      </footer>
    </main>
  );
}

export default Contact;