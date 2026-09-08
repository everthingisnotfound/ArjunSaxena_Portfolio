import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Check, ChevronRight, Code2, Copy, Database, Download,
  GitFork, Layers3, Link2, Mail, Menu, Moon, Network, ServerCog, Sun, X,
} from "lucide-react";
import heroVisual from "./hero-architecture.png";

const Github = GitFork;
const Linkedin = Link2;

const email = "saxenaarjun1239@gmail.com";
const github = "https://github.com/everthingisnotfound";
const linkedin = "https://linkedin.com/in/arjun-saxena-92b3b0317";

const projects = [
  { name: "Archi AI", eyebrow: "Software archaeology platform", accent: "lime", summary: "Turns repositories, ZIPs, and websites into a navigable, evidence-grounded knowledge model.", metric: "4 services", metricLabel: "monorepo architecture", stack: ["React 19", "Express 5", "FastAPI", "pgvector", "BullMQ"], detail: "Separates deterministic static analysis from AI interpretation, so every answer can remain rooted in observed repository evidence.", link: "https://github.com/everthingisnotfound/Archi_AI", visual: "archi" },
  { name: "SignBridge", eyebrow: "Accessible video communication", accent: "cyan", summary: "A real-time sign-language video call platform that makes conversation more accessible without asking the hearing participant to type.", metric: "46 words", metricLabel: "gesture vocabulary", stack: ["React", "FastAPI", "TensorFlow", "MediaPipe", "ZEGO SDK"], detail: "A custom GRU + attention model reads motion-aware hand landmark sequences and converts recognized gestures into text and speech.", link: "https://github.com/everthingisnotfound/Sign_language_conversation_video_call", visual: "signbridge" },
];

const capabilities = [
  { icon: ServerCog, title: "Reliable backends", copy: "Spring Boot, Node.js, FastAPI, REST APIs, release workflows, and production debugging." },
  { icon: Database, title: "Data systems", copy: "PostgreSQL, pgvector, Redis, Prisma, cron jobs, aggregation pipelines, and SQL optimization." },
  { icon: Network, title: "AI that stays grounded", copy: "RAG, embeddings, Tree-sitter, NetworkX, TensorFlow, MediaPipe, and practical ML delivery." },
  { icon: Layers3, title: "Production delivery", copy: "Docker, Compose, Nginx, GitHub Actions, CI/CD, Render, Railway, Vercel, and Git." },
];

const techGroups = [
  ["Frontend", "React 19", "TypeScript", "Vite", "Tailwind CSS", "Three.js"],
  ["Backend", "Node.js", "Express", "Spring Boot", "Python", "FastAPI"],
  ["Data", "PostgreSQL", "pgvector", "Redis", "MongoDB", "Prisma"],
  ["Platform", "Docker", "GitHub Actions", "Nginx", "Maven", "Linux CLI", "Vercel"],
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
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("theme", theme); }, [theme]);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Arjun Saxena home"><span className="brand-mark">AS</span><span className="brand-name">Arjun Saxena</span></a>
      <nav className="desktop-nav" aria-label="Primary navigation"><a href="#work">Selected work</a><a href="#experience">Experience</a><a href="#stack">Stack</a><a href="#contact">Contact</a></nav>
      <div className="header-actions">
        <ThemeButton theme={theme} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
        <a className="header-resume" href="/Arjun_Saxena_Resume.docx" download>Resume <Download size={15} /></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}><a href="#work" onClick={closeMenu}>Selected work</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#stack" onClick={closeMenu}>Stack</a><a href="#contact" onClick={closeMenu}>Contact</a></div>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-copy reveal is-visible"><p className="eyebrow"><span /> Software engineer / India</p><h1>Building systems that make complicated work feel clear.</h1><p className="hero-intro">I am Arjun Saxena, a software developer focused on dependable backend systems, evidence-grounded AI, and accessible real-time products.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore the work <ArrowDown size={17} /></a><a className="text-link" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={17} /></a></div></div>
        <div className="hero-art" aria-label="Abstract software architecture workspace illustration"><img src={heroVisual} alt="Isometric software architecture workspace with laptop and connected system graph" /><div className="art-caption"><Code2 size={15} /> Systems thinking, shipped.</div></div>
        <div className="hero-footnote"><span>Available for high-impact software roles</span><ChevronRight size={15} /></div>
      </section>
      <section className="proof-strip" aria-label="Selected impact"><div><strong>37 <i>&rarr;</i> 5</strong><span>dashboard API calls after a KPI aggregation redesign</span></div><div><strong>Pan-India</strong><span>healthcare platform infrastructure experience</span></div><div><strong>Sub-second</strong><span>word-level sign-recognition inference</span></div></section>
      <section className="section introduction" id="about"><div className="section-heading reveal"><p className="eyebrow">What I bring</p><h2>Close to the code. Calm under production pressure.</h2></div><p className="intro-copy reveal">I work across the layers that turn a good idea into a durable product: thoughtful interface decisions, pragmatic APIs, carefully modeled data, and deployment paths that do not turn into a Friday-night surprise.</p><div className="capability-grid">{capabilities.map(({ icon: Icon, title, copy }) => <article className="capability reveal" key={title}><Icon size={22} strokeWidth={1.7} /><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section className="section work-section" id="work"><div className="section-heading split-heading reveal"><div><p className="eyebrow">Selected work</p><h2>Useful complexity, made legible.</h2></div><p>Two product builds where the technical shape matters as much as the interface.</p></div><div className="project-list">{projects.map((project, index) => <article className={`project-card project-${project.accent} reveal`} key={project.name}><div className="project-index">0{index + 1}</div><ProjectVisual type={project.visual} /><div className="project-content"><p className="project-eyebrow">{project.eyebrow}</p><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div><p className="project-detail">{project.detail}</p><div className="project-bottom"><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="icon-button project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><Github size={18} /><span className="tooltip">View source</span></a></div></div></article>)}</div></section>
      <section className="section experience-section" id="experience"><div className="section-heading reveal"><p className="eyebrow">Experience</p><h2>Work that has to hold up.</h2></div><div className="experience-layout"><div className="experience-statement reveal"><p className="large-quote">"The good work is the work nobody has to think about twice."</p><p>At NICSI, I contribute to NextGen eHospital, a national healthcare platform used across hospitals in India. It means working with real constraints, real data, and real consequences.</p></div><article className="timeline-entry reveal"><div className="timeline-top"><span>Oct 2025 - Present</span><span className="status-dot">Current</span></div><h3>Software Developer</h3><p className="company">National Informatics Centre Services Inc. / NextGen eHospital</p><ul><li>Redesigned dashboard aggregation to reduce calls from 37 to 5.</li><li>Built scheduled PostgreSQL jobs for repeatable backend processing.</li><li>Maintained Spring Boot release-management APIs and production fixes.</li></ul></article></div></section>
      <section className="section stack-section" id="stack"><div className="section-heading split-heading reveal"><div><p className="eyebrow">Technical palette</p><h2>Tools are choices.</h2></div><p>I favor tools that make the next correct decision easier.</p></div><div className="stack-table reveal">{techGroups.map(([group, ...tools]) => <div className="stack-row" key={group}><h3>{group}</h3><div>{tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>)}</div></section>
      <section className="contact-section" id="contact"><div className="contact-content reveal"><p className="eyebrow">Open to a good problem</p><h2>Have something worth building?</h2><p>I am currently based in Delhi NCR and interested in software roles where thoughtful engineering changes what is possible.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${email}`}>Email Arjun <Mail size={17} /></a><button className="button button-secondary" type="button" onClick={copyEmail}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Email copied" : "Copy email"}</button></div></div><div className="contact-links reveal"><a href={github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a></div></section>
    </main>
    <footer className="site-footer"><span>Arjun Saxena</span><span>Designed and built with intent. {new Date().getFullYear()}</span></footer>
  </div>;
}
