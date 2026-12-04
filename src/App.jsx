import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Check, ChevronRight, Code2, Copy, Database, Download,
  GitFork, Layers3, Link2, Mail, Menu, Moon, Network, ServerCog, Sun, X, GraduationCap, Award
} from "lucide-react";
import heroVisual from "./hero-architecture.png";
import ThreeCanvas from "./components/canvas/ThreeCanvas";

const Github = GitFork;
const Linkedin = Link2;

const email = "saxenaarjun1239@gmail.com";
const github = "https://github.com/everthingisnotfound";
const linkedin = "https://linkedin.com/in/arjun-saxena-92b3b0317";

const projects = [
  {
    name: "Archi AI",
    eyebrow: "Software archaeology platform",
    accent: "lime",
    summary: "Turns repositories, ZIPs, and websites into a navigable, evidence-grounded knowledge model.",
    metric: "4 services",
    metricLabel: "monorepo architecture",
    stack: ["React 19", "Express 5", "FastAPI", "pgvector", "BullMQ", "Docker", "Tree-sitter"],
    detail: "Built a production-grade multi-service platform separating deterministic static analysis (Tree-sitter, NetworkX) from AI interpretation to eliminate hallucinations. Scoped vector semantic search using pgvector.",
    link: "https://github.com/everthingisnotfound/Archi_AI",
    visual: "archi"
  },
  {
    name: "SignBridge",
    eyebrow: "Accessible video communication",
    accent: "cyan",
    summary: "A real-time sign-language video call platform that translates gestures into text and speech in real time.",
    metric: "46 words",
    metricLabel: "gesture vocabulary",
    stack: ["React", "FastAPI", "TensorFlow", "MediaPipe", "ZEGO SDK", "Render", "Vercel"],
    detail: "Designed and trained a custom GRU + attention model using MediaPipe landmarks for word-level recognition with sub-second inference latency.",
    link: "https://github.com/everthingisnotfound/Sign_language_conversation_video_call",
    visual: "signbridge"
  },
];

const capabilities = [
  { icon: ServerCog, title: "Reliable backends", copy: "Spring Boot, Node.js, FastAPI, REST APIs, release management, and production troubleshooting." },
  { icon: Database, title: "Data systems", copy: "PostgreSQL, pgvector, Redis, MongoDB, Prisma, cron job automation, and SQL optimization." },
  { icon: Network, title: "Grounded AI & ML", copy: "RAG, embeddings, Tree-sitter, NetworkX, TensorFlow, MediaPipe, GRU + Attention, and production ML." },
  { icon: Layers3, title: "DevOps & Delivery", copy: "Docker, Compose, Nginx, GitHub Actions CI/CD, Render, Railway, Vercel, and Linux CLI." },
];

const techGroups = [
  ["Backend", "Node.js", "Express.js", "Spring Boot", "Spring MVC", "Python", "FastAPI", "JWT", "Maven", "BullMQ"],
  ["Databases", "PostgreSQL + pgvector", "Redis", "MongoDB", "Prisma ORM", "SQL Optimisation", "Cron Jobs", "DBA"],
  ["Frontend", "React.js 19", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
  ["AI / ML", "TensorFlow/Keras", "MediaPipe", "GRU + Attention", "Tree-sitter", "NetworkX", "Vector Embeddings", "RAG"],
  ["DevOps & Tools", "Docker", "Docker Compose", "GitHub Actions", "CI/CD", "Nginx", "Render", "Railway", "Vercel", "Git", "Postman", "Linux CLI"],
];

const certifications = [
  { title: "MERN Full Stack Development", issuer: "GeeksForGeeks", date: "Jan 2024" },
  { title: "HTML, CSS & JavaScript", issuer: "OpenLearning", date: "Aug 2024" },
  { title: "Frontend Development", issuer: "DUCAT", date: "Aug 2025" }
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function ProjectVisual({ type }) {
  if (type === "archi") return <div className="project-visual archi-visual" aria-hidden="true">
    <span className="visual-label">repo / architecture</span>
    <div className="repo-tree"><span>frontend</span><span>api</span><span>worker</span><span>ai-service</span></div>
    <div className="architecture-node node-main">snapshot</div><div className="architecture-node node-one">symbols</div><div className="architecture-node node-two">vectors</div><div className="architecture-node node-three">evidence</div>
    <i className="connector connector-one" /><i className="connector connector-two" /><i className="connector connector-three" />
  </div>;
  return <div className="project-visual signbridge-visual" aria-hidden="true">
    <span className="visual-label">live gesture pipeline</span><div className="video-frame frame-left"><i /></div><div className="video-frame frame-right"><i /></div>
    <div className="gesture-wave"><b /><b /><b /><b /><b /><b /><b /></div><div className="inference-pill">gesture &rarr; voice</div>
  </div>;
}

function ThemeButton({ theme, onClick }) {
  const isDark = theme === "dark";
  return <button className="icon-button" type="button" onClick={onClick} aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>
    {isDark ? <Sun size={17} strokeWidth={2} /> : <Moon size={17} strokeWidth={2} />}<span className="tooltip">{isDark ? "Light theme" : "Dark theme"}</span>
  </button>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [copied, setCopied] = useState(false);
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Arjun Saxena home"><span className="brand-mark">AS</span><span className="brand-name">Arjun Saxena</span></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#work">Selected Work</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#stack">Tech Stack</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <ThemeButton theme={theme} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
        <a className="header-resume" href="/Arjun_Saxena_Resume.docx" download>Resume <Download size={15} /></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <a href="#work" onClick={closeMenu}>Selected Work</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#stack" onClick={closeMenu}>Tech Stack</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>
    </header>

    <main id="main">
      <section className="hero" id="top">
        <ThreeCanvas />
        <div className="hero-copy reveal is-visible">
          <p className="eyebrow"><span /> Software Developer / Delhi NCR</p>
          <h1>Building dependable backends, data systems & grounded AI.</h1>
          <p className="hero-intro">
            I am Arjun Saxena — B.Tech Computer Science (AI) student & Software Developer at NICSI (NextGen eHospital Platform). I build high-concurrency healthcare data pipelines, RAG systems, and accessible products.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore Work <ArrowDown size={17} /></a>
            <a className="button button-secondary" href="/Arjun_Saxena_Resume.docx" download>Download Resume <Download size={17} /></a>
            <a className="text-link" href={`mailto:${email}`}>Contact Me <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract software architecture workspace illustration">
          <img src={heroVisual} alt="Isometric software architecture workspace with laptop and connected system graph" />
          <div className="art-caption"><Code2 size={15} /> High-scale systems engineering shipped.</div>
        </div>
        <div className="hero-footnote"><span>Available for High-Impact Software Engineering Roles</span><ChevronRight size={15} /></div>
      </section>

      <section className="proof-strip" aria-label="Selected impact">
        <div><strong>37 <i>&rarr;</i> 5</strong><span>Dashboard API calls after KPI-based PostgreSQL aggregation redesign</span></div>
        <div><strong>Pan-India</strong><span>National healthcare platform infrastructure experience across hundreds of facilities</span></div>
        <div><strong>Sub-Second</strong><span>Word-level sign-recognition inference latency via GRU + Attention</span></div>
      </section>

      <section className="section introduction" id="about">
        <div className="section-heading reveal">
          <p className="eyebrow">Capabilities</p>
          <h2>Engineering solutions to high-scale backend & AI challenges.</h2>
        </div>
        <p className="intro-copy reveal">
          I work across the full development stack: optimizing database aggregation queries, designing clean REST APIs, establishing automated CI/CD pipelines, and integrating grounded AI solutions.
        </p>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, copy }) => (
            <article className="capability reveal" key={title}>
              <Icon size={22} strokeWidth={1.7} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading split-heading reveal">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2>Architected for complexity and reliability.</h2>
          </div>
          <p>Production-grade projects designed with clean architecture, robust data pipelines, and clear interfaces.</p>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-card project-${project.accent} reveal`} key={project.name}>
              <div className="project-index">0{index + 1}</div>
              <ProjectVisual type={project.visual} />
              <div className="project-content">
                <p className="project-eyebrow">{project.eyebrow}</p>
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-metric">
                  <strong>{project.metric}</strong>
                  <span>{project.metricLabel}</span>
                </div>
                <p className="project-detail">{project.detail}</p>
                <div className="project-bottom">
                  <div className="tag-list">
                    {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <a className="icon-button project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
                    <Github size={18} />
                    <span className="tooltip">View source</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading reveal">
          <p className="eyebrow">Professional Experience</p>
          <h2>Enterprise scale, measurable output.</h2>
        </div>
        <div className="experience-layout">
          <div className="experience-statement reveal">
            <p className="large-quote">"Engineered for national healthcare infrastructure."</p>
            <p>At NICSI, I contribute to NextGen eHospital, a government healthcare platform deployed across hundreds of hospitals pan-India. I focus on backend performance, cron automation, and production API release management.</p>
          </div>
          <article className="timeline-entry reveal">
            <div className="timeline-top">
              <span>Jun 2024 - Present</span>
              <span className="status-dot">Current Role</span>
            </div>
            <h3>Software Developer</h3>
            <p className="company">National Informatics Centre Services Inc. (NICSI) / NextGen eHospital Platform</p>
            <ul>
              <li>Redesigned dashboard data layer with KPI-based aggregation architecture, cutting API calls from 37 to 5 and significantly speeding up page load times for hospital administrators.</li>
              <li>Designed and scheduled 3 PostgreSQL cron jobs for automated backend processing and module-level data synchronization across hospital datasets.</li>
              <li>Developed and maintained REST APIs for release management (Spring Boot + Maven) — version tracking, deployment handling, rollback support, and production troubleshooting.</li>
              <li>Diagnosed and resolved live production billing API defects and acted as DBA/backend contributor managing aggregation pipelines.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section education-section" id="education">
        <div className="section-heading reveal">
          <p className="eyebrow">Education & Certifications</p>
          <h2>Grounded foundation, verified learning.</h2>
        </div>
        <div className="education-grid reveal">
          <div className="education-card">
            <div className="edu-icon"><GraduationCap size={24} /></div>
            <div className="edu-info">
              <h3>B.Tech in Computer Science (Artificial Intelligence)</h3>
              <p className="school">ABES Engineering College, Ghaziabad</p>
              <p className="dates">Nov 2022 — May 2026</p>
            </div>
          </div>
          <div className="certifications-list">
            <h3><Award size={20} /> Certifications</h3>
            <ul>
              {certifications.map((c, i) => (
                <li key={i}>
                  <strong>{c.title}</strong> — <span>{c.issuer}</span> <em>({c.date})</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <div className="section-heading split-heading reveal">
          <div>
            <p className="eyebrow">Technical Stack</p>
            <h2>Proven engineering toolkit.</h2>
          </div>
          <p>Technologies and frameworks I utilize to build dependable, high-performance systems.</p>
        </div>
        <div className="stack-table reveal">
          {techGroups.map(([group, ...tools]) => (
            <div className="stack-row" key={group}>
              <h3>{group}</h3>
              <div>{tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-content reveal">
          <p className="eyebrow">Get in touch</p>
          <h2>Interested in discussing a software engineering role?</h2>
          <p>I am based in Delhi NCR and open to full-time engineering opportunities where I can contribute to high-impact systems.</p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${email}`}>Email Arjun <Mail size={17} /></a>
            <button className="button button-secondary" type="button" onClick={copyEmail}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Email copied" : "Copy email"}</button>
          </div>
        </div>
        <div className="contact-links reveal">
          <a href={github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
          <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <span>Arjun Saxena — Software Developer</span>
      <span>Designed & Built for Impact. {new Date().getFullYear()}</span>
    </footer>
  </div>;
}
