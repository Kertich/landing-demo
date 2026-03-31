import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Work", "About", "Services", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "Flux Dashboard",
    category: "SaaS · Analytics",
    year: "2024",
    desc: "Real-time data visualization platform with live streaming charts and modular widget system.",
    tags: ["React", "D3.js", "WebSockets"],
    accent: "#C8FF00",
  },
  {
    id: "02",
    title: "Mira E-Commerce",
    category: "Retail · UX",
    year: "2024",
    desc: "Headless storefront with micro-animation-driven cart UX, cutting checkout drop-off by 34%.",
    tags: ["Next.js", "Framer Motion", "Shopify"],
    accent: "#FF6B35",
  },
  {
    id: "03",
    title: "Solace Health",
    category: "HealthTech · Mobile",
    year: "2023",
    desc: "Accessible patient portal with WCAG 2.1 AA compliance and a component library of 60+ atoms.",
    tags: ["React Native", "Storybook", "TypeScript"],
    accent: "#7EB8F7",
  },
];

const SERVICES = [
  { label: "Component Architecture", num: "01" },
  { label: "Responsive Interfaces", num: "02" },
  { label: "Performance Optimization", num: "03" },
  { label: "Design System Build-out", num: "04" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.65s ease ${index * 0.12}s, transform 0.65s ease ${index * 0.12}s`,
        borderTop: "1px solid #e8e8e8",
        padding: "2rem 0",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.08em" }}>
              {project.id}
            </span>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.04em" }}>
              {project.category}
            </span>
          </div>
          <h3 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 600,
            color: hovered ? project.accent : "#111",
            transition: "color 0.3s ease",
            margin: "0 0 0.75rem 0",
            lineHeight: 1.15,
          }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#666", lineHeight: 1.65, maxWidth: 480, margin: "0 0 1rem 0" }}>
            {project.desc}
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {project.tags.map(t => (
              <span key={t} style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                padding: "0.25rem 0.65rem",
                border: `1px solid ${hovered ? project.accent : "#ddd"}`,
                color: hovered ? project.accent : "#888",
                borderRadius: 2,
                transition: "all 0.3s ease",
                letterSpacing: "0.04em",
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.72rem",
          color: "#bbb",
          paddingTop: "0.25rem",
          alignSelf: "flex-start",
        }}>
          {project.year} →
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Work");
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHover, setCursorHover] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const styles = {
    root: {
      fontFamily: "'DM Sans', sans-serif",
      background: "#fafaf8",
      color: "#111",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    cursor: {
      position: "fixed",
      left: cursorPos.x - 6,
      top: cursorPos.y - 6,
      width: cursorHover ? 36 : 12,
      height: cursorHover ? 36 : 12,
      borderRadius: "50%",
      background: cursorHover ? "transparent" : "#111",
      border: cursorHover ? "1.5px solid #111" : "none",
      pointerEvents: "none",
      zIndex: 9999,
      transition: "width 0.2s, height 0.2s, background 0.2s, border 0.2s, left 0.04s linear, top 0.04s linear",
      transform: "translate(-50%, -50%)",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: "0 clamp(1.5rem, 5vw, 4rem)",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: scrolled ? "rgba(250,250,248,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition: "background 0.4s ease, backdrop-filter 0.4s ease",
      borderBottom: scrolled ? "1px solid #eee" : "none",
    },
    logo: {
      fontFamily: "'Fraunces', serif",
      fontSize: "1.15rem",
      fontWeight: 700,
      color: "#111",
      letterSpacing: "-0.02em",
      textDecoration: "none",
    },
    navLinks: {
      display: "flex",
      gap: "2.5rem",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: {
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.72rem",
      letterSpacing: "0.06em",
      color: "#555",
      textDecoration: "none",
      cursor: "pointer",
      transition: "color 0.2s",
    },
    hero: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "0 clamp(1.5rem, 5vw, 4rem) 5rem",
      position: "relative",
    },
    heroLabel: {
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.7rem",
      letterSpacing: "0.12em",
      color: "#999",
      marginBottom: "1.5rem",
      textTransform: "uppercase",
    },
    heroTitle: {
      fontFamily: "'Fraunces', serif",
      fontSize: "clamp(3rem, 9vw, 7.5rem)",
      fontWeight: 600,
      lineHeight: 1.0,
      letterSpacing: "-0.03em",
      color: "#111",
      margin: "0 0 2rem 0",
      maxWidth: "16ch",
    },
    heroSub: {
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
      color: "#666",
      lineHeight: 1.7,
      maxWidth: "42ch",
      margin: "0 0 3rem 0",
    },
    ctaRow: {
      display: "flex",
      alignItems: "center",
      gap: "2rem",
      flexWrap: "wrap",
    },
    ctaBtn: {
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.78rem",
      letterSpacing: "0.06em",
      padding: "0.85rem 2rem",
      background: "#111",
      color: "#fafaf8",
      border: "none",
      cursor: "pointer",
      transition: "background 0.25s, transform 0.2s",
      textTransform: "uppercase",
    },
    ctaLink: {
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.78rem",
      letterSpacing: "0.06em",
      color: "#888",
      textDecoration: "none",
      borderBottom: "1px solid #ddd",
      paddingBottom: "2px",
      cursor: "pointer",
    },
    scrollLine: {
      position: "absolute",
      right: "clamp(1.5rem, 5vw, 4rem)",
      bottom: "5rem",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "0.75rem",
    },
    section: {
      padding: "6rem clamp(1.5rem, 5vw, 4rem)",
    },
    sectionLabel: {
      fontFamily: "'DM Mono', monospace",
      fontSize: "0.68rem",
      letterSpacing: "0.1em",
      color: "#bbb",
      textTransform: "uppercase",
      marginBottom: "3rem",
    },
    servicesGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "0",
    },
    serviceItem: {
      padding: "2rem 1.5rem 2rem 0",
      borderTop: "1px solid #e8e8e8",
    },
    footer: {
      padding: "3rem clamp(1.5rem, 5vw, 4rem)",
      borderTop: "1px solid #e8e8e8",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "1rem",
    },
  };

  return (
    <div style={styles.root}>
      {/* Custom cursor */}
      <div style={styles.cursor} />

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; cursor: none; }
        a, button { cursor: none; }
        ::selection { background: #111; color: #fafaf8; }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>

      {/* Nav */}
      <nav style={styles.nav}>
        <a href="#" style={styles.logo}>Obed.dev</a>
        <ul style={styles.navLinks}>
          {NAV_LINKS.map(l => (
            <li key={l}>
              <span
                style={{ ...styles.navLink, color: activeSection === l ? "#111" : "#777" }}
                onClick={() => setActiveSection(l)}
                onMouseEnter={() => setCursorHover(true)}
                onMouseLeave={() => setCursorHover(false)}
              >
                {l}
              </span>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={{ opacity: 0, animation: "none" }}>
          <p
            style={{
              ...styles.heroLabel,
              opacity: 1,
              animation: "fadeSlide 0.8s ease 0.2s both",
            }}
          >
            Frontend React Developer
          </p>
          <h1
            style={{
              ...styles.heroTitle,
              opacity: 1,
              animation: "fadeSlide 0.9s ease 0.35s both",
            }}
          >
            Crafting interfaces that{" "}
            <em style={{ fontStyle: "italic", fontWeight: 400, color: "#555" }}>feel</em>
          </h1>
          <p
            style={{
              ...styles.heroSub,
              animation: "fadeSlide 0.8s ease 0.5s both",
              opacity: 1,
            }}
          >
            Minimalist React developer specializing in component-driven architecture,
            clean code, and pixel-precise responsive UIs.
          </p>
          <div style={{ ...styles.ctaRow, animation: "fadeSlide 0.8s ease 0.65s both", opacity: 1 }}>
            <button
              style={styles.ctaBtn}
              onMouseEnter={(e) => { e.target.style.background = "#333"; setCursorHover(true); }}
              onMouseLeave={(e) => { e.target.style.background = "#111"; setCursorHover(false); }}
            >
              View Work
            </button>
            <span
              style={styles.ctaLink}
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
            >
              Download CV
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={styles.scrollLine}>
          <div style={{ width: 1, height: 48, background: "#ccc" }} />
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.12em", color: "#bbb", writingMode: "vertical-rl" }}>
            SCROLL
          </span>
        </div>

        <style>{`
          @keyframes fadeSlide {
            from { opacity: 0; transform: translateY(24px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* Work section */}
      <section style={styles.section}>
        <FadeIn>
          <p style={styles.sectionLabel}>Selected Work</p>
        </FadeIn>
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
        <div style={{ borderTop: "1px solid #e8e8e8" }} />
      </section>

      {/* Services */}
      <section style={{ ...styles.section, background: "#111", color: "#fafaf8" }}>
        <FadeIn>
          <p style={{ ...styles.sectionLabel, color: "#555" }}>What I Do</p>
        </FadeIn>
        <div style={styles.servicesGrid}>
          {SERVICES.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.1}>
              <div style={styles.serviceItem}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "#555", marginBottom: "0.75rem" }}>
                  {s.num}
                </p>
                <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: "1.2rem", fontWeight: 500, color: "#fafaf8", margin: 0, lineHeight: 1.3 }}>
                  {s.label}
                </h4>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* About strip */}
      <section style={styles.section}>
        <FadeIn>
          <p style={styles.sectionLabel}>About</p>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <FadeIn>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0 }}>
              Code is a craft —<br />
              <em style={{ color: "#aaa", fontWeight: 400 }}>I treat it like one.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", color: "#666", lineHeight: 1.8, margin: 0 }}>
              5+ years turning design specs into living interfaces. I build with React, TypeScript, and a relentless eye for spacing, motion, and the details that make users smile. Clean component boundaries. Zero unnecessary dependencies. Full ownership from figma file to production deploy.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#bbb" }}>
          © 2026 Obed.dev
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#bbb" }}>
          Available for freelance ·{" "}
          <span style={{ color: "#111", borderBottom: "1px solid #ddd", cursor: "none" }}>kipsangkertich@gmail.com</span>
        </span>
      </footer>
    </div>
  );
}
