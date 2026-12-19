import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Technology from "./pages/Technologies";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div style={{ backgroundColor: "var(--color-ivory)" }}>
      <div id="home">
        <Home />
      </div>

      <div
        id="about"
        className="border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <About />
      </div>

      <div
        id="projects"
        className="border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <Projects />
      </div>

      <div
        id="technology"
        className="border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <Technology />
      </div>

      <div
        id="contact"
        className="border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        <Contact />
      </div>
    </div>
  );
}