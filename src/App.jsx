import { useEffect, useState, useCallback } from "react";
import {
  ArrowDown, ArrowUpRight, Check, ChevronRight, Code2, Copy, Database, Download,
  GitFork, Layers3, Link2, Mail, Menu, Moon, Network, ServerCog, Sun, X,
  GraduationCap, Award, ExternalLink, Mail as MailIcon,
  Terminal, Cpu, HardDrive, Globe, Zap, Shield, Layers, Box, Monitor
} from "lucide-react";
import ThreeCanvas from "./components/canvas/ThreeCanvas";

const email = "saxenaarjun1239@gmail.com";
const github = "https://github.com/everthingisnotfound";
const linkedin = "https://linkedin.com/in/arjun-saxena-92b3b0317";
const resumeUrl = "/Arjun_Saxena_Resume.docx";

/* ========================================
   DATA — Source of Truth from Resume
   ======================================== */

const projects = [
  {
    id: "archi-ai",
    name: "Archi AI",
    category: "Software Archaeology Platform",
    tag: "Full-Stack / AI",
    accent: "primary",
    summary: "Transforms repositories, ZIPs, and websites into a navigable, evidence-grounded knowledge model. Separates deterministic static analysis from AI interpretation to eliminate hallucinations.",
    problem: "Codebases grow faster than humans can understand them. Existing tools either hallucinate (LLMs) or miss semantic context (static analysis).",
    solution: "A 4-service monorepo that builds a multi-layered knowledge graph: Tree-sitter extracts symbols → NetworkX builds dependency graphs → FastAI service creates embeddings → pgvector enables grounded semantic search.",
    highlights: [
      "4-service monorepo: React 19 + TypeScript frontend, Express 5 API with RBAC, BullMQ async workers, FastAPI AI service",
      "Tree-sitter multi-language parsing (Python, JS/TS, PHP) with symbol extraction & dependency graphs",
      "PostgreSQL + pgvector for scoped semantic search (org/snapshot/auth boundaries)",
      "Full DevOps: Docker Compose, Nginx, GitHub Actions CI/CD, Prisma migrations, health checks"
    ],
    tech: ["React 19", "TypeScript", "Express 5", "FastAPI", "PostgreSQL", "pgvector", "Redis", "BullMQ", "Tree-sitter", "NetworkX", "Docker", "GitHub Actions", "Nginx"],
    metrics: [
      { value: "4", label: "Services" },
      { value: "4", label: "Languages Parsed" },
      { value: "<100ms", label: "Search Latency" },
      { value: "100%", label: "Grounded Responses" }
    ],
    links: {
      github: "https://github.com/everthingisnotfound/Archi_AI",
      demo: null
    },
    featured: false
  },
  {
    id: "signbridge",
    name: "SignBridge",
    category: "Accessible Video Communication",
    tag: "Real-time / ML",
    accent: "secondary",
    summary: "Real-time sign-language video call platform translating gestures into text and speech without requiring hearing participants to type.",
    problem: "Deaf/mute users cannot naturally converse with hearing users in video calls without text intermediaries.",
    solution: "Custom GRU + Attention model processing MediaPipe hand landmarks at 30fps. Sub-second inference via FastAPI backend. ZEGO SDK handles WebRTC video transport.",
    highlights: [
      "Custom GRU + Attention sequence model trained on 46-word vocabulary (410 gesture videos)",
      "MediaPipe hand landmark extraction with motion-aware temporal features",
      "Sub-second word-level recognition latency via FastAPI inference service",
      "Split deployment: React/Vite frontend on Vercel, Dockerized FastAPI on Render"
    ],
    tech: ["React", "Vite", "FastAPI", "TensorFlow", "MediaPipe", "ZEGO SDK", "Docker", "Render", "Vercel", "WebRTC"],
    metrics: [
      { value: "46", label: "Gesture Vocabulary" },
      { value: "<1s", label: "Inference Latency" },
      { value: "410", label: "Training Videos" },
      { value: "2", label: "Deployed Services" }
    ],
    links: {
      github: "https://github.com/everthingisnotfound/Sign_language_conversation_video_call",
      demo: "https://signbridge.vercel.app"
    },
    featured: false
  }
];

const experience = [
  {
    id: "nici",
    role: "Software Developer",
    company: "National Informatics Centre Services Inc. (NICSI)",
    project: "NextGen eHospital HMIS Ecosystem",
    period: "Jun 2024 — Present",
    location: "New Delhi, India",
    type: "current",
    description: "Contributing to a national government healthcare platform deployed across hundreds of hospitals pan-India. Focus on backend performance, database engineering, and production release management.",
    achievements: [
      "Redesigned dashboard data layer with KPI-based aggregation architecture, reducing API calls from 37 to 5 and significantly improving page load times for hospital administrators across facilities",
      "Designed and scheduled 3 PostgreSQL cron jobs for automated backend processing and module-level data synchronization, eliminating manual intervention on recurring hospital workflows",
      "Developed and maintained REST APIs for release management (Spring Boot + Maven) — version tracking, deployment handling, rollback support, and production troubleshooting",
      "Diagnosed and resolved live production billing API defects; acted as DBA/backend contributor managing aggregation pipelines across large-scale hospital datasets",
      "Worked with Jenkins CI/CD pipelines, Docker-based deployments, and Kubernetes infrastructure fundamentals"
    ],
    tech: ["Spring Boot", "Maven", "PostgreSQL", "PL/pgSQL", "REST APIs", "Jenkins", "Docker", "Kubernetes", "SQL Optimization", "Cron Automation"]
  }
];

const education = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science (Artificial Intelligence)",
    school: "ABES Engineering College, Ghaziabad",
    period: "Nov 2022 — May 2026",
    details: [
      { label: "Specialization", value: "Artificial Intelligence & Machine Learning" },
      { label: "Core Focus", value: "Data Structures, Algorithms, DBMS, OS, Computer Networks" },
      { label: "Projects", value: "Archi AI, SignBridge, ML Research Implementations" }
    ]
  }
];

const certifications = [
  { name: "MERN Full Stack Development", issuer: "GeeksForGeeks", date: "Jan 2024" },
  { name: "HTML, CSS & JavaScript", issuer: "OpenLearning", date: "Aug 2024" },
  { name: "Frontend Development", issuer: "DUCAT", date: "Aug 2025" }
];

const techCategories = [
  {
    id: "backend",
    title: "Backend Engineering",
    icon: ServerCog,
    tags: ["Node.js", "Express.js", "Spring Boot", "Spring MVC", "Python", "FastAPI", "JWT Auth", "Maven", "BullMQ", "REST API Design"]
  },
  {
    id: "database",
    title: "Database Engineering",
    icon: Database,
    tags: ["PostgreSQL", "pgvector", "Redis", "MongoDB", "Prisma ORM", "PL/pgSQL", "SQL Optimization", "Cron Jobs", "Data Modeling", "DBA Operations"]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Globe,
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design", "Accessibility"]
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    icon: Layers,
    tags: ["Docker", "Docker Compose", "GitHub Actions", "CI/CD Pipelines", "Nginx", "Render", "Railway", "Vercel", "Jenkins", "Kubernetes Basics", "Linux CLI"]
  },
  {
    id: "ai",
    title: "AI & Automation",
    icon: Cpu,
    tags: ["TensorFlow/Keras", "MediaPipe", "GRU + Attention", "Tree-sitter", "NetworkX", "Vector Embeddings", "RAG Systems", "Semantic Search", "ML Model Deployment"]
  },
  {
    id: "tools",
    title: "Developer Tools",
    icon: Monitor,
    tags: ["Git", "GitHub", "Postman", "VS Code", "Prisma", "ESLint", "Prettier", "Linux CLI", "Bash Scripting", "Debugging & Profiling"]
  }
];

const capabilities = [
  {
    id: "backend-systems",
    title: "High-Concurrency Backend Systems",
    icon: ServerCog,
    description: "Designing REST APIs and microservices that handle thousands of concurrent requests. Spring Boot, Node.js, FastAPI with proper caching, connection pooling, and horizontal scaling patterns."
  },
  {
    id: "database-engineering",
    title: "Database Engineering & Optimization",
    icon: Database,
    description: "Deep PostgreSQL expertise: complex PL/pgSQL functions, query optimization, index strategies, partitioning, and cron automation. Redis for caching, pgvector for semantic search."
  },
  {
    id: "devops-delivery",
    title: "DevOps & Production Delivery",
    icon: Layers,
    description: "End-to-end CI/CD with GitHub Actions, Jenkins. Docker containerization, Nginx reverse proxy, multi-environment deployments (Render, Railway, Vercel). Infrastructure as code fundamentals."
  },
  {
    id: "grounded-ai",
    title: "Grounded AI & RAG Systems",
    icon: Cpu,
    description: "Building AI that stays truthful: Tree-sitter for deterministic code analysis, NetworkX for dependency graphs, pgvector for scoped semantic search. Eliminating hallucinations through evidence grounding."
  }
];

const stats = [
  { value: "37→5", label: "API Calls Reduced", detail: "Dashboard aggregation redesign" },
  { value: "100+", label: "Hospitals Served", detail: "Pan-India eHospital platform" },
  { value: "<1s", label: "ML Inference", detail: "SignBridge gesture recognition" },
  { value: "4", label: "Production Services", detail: "Archi AI monorepo deployed" }
];

/* ========================================
   UTILITY COMPONENTS
   ======================================== */

function ThemeButton({ theme, onClick }) {
  const isDark = theme === "dark";
  return (
    <button
      className="icon-button"
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      {isDark ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
      <span className="tooltip">{isDark ? "Light theme" : "Dark theme"}</span>
    </button>
  );
}

function NavLink({ href, children, className = "" }) {
  return (
    <a href={href} className={`nav-link ${className}`}>
      {children}
    </a>
  );
}

function Button({ variant = "primary", children, className = "", ...props }) {
  const variants = {
    primary: "btn btn-primary",
    secondary: "btn btn-secondary",
    ghost: "btn btn-ghost"
  };
  return (
    <button className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function LinkButton({ variant = "primary", href, children, className = "", ...props }) {
  const variants = {
    primary: "btn btn-primary",
    secondary: "btn btn-secondary",
    ghost: "btn btn-ghost"
  };
  return (
    <a href={href} className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

function TextLink({ href, children, className = "", ...props }) {
  return (
    <a href={href} className={`text-link ${className}`} {...props}>
      {children}
    </a>
  );
}

function IconButton({ children, className = "", ...props }) {
  return (
    <button className={`icon-button ${className}`} {...props}>
      {children}
      <span className="tooltip">{props['aria-label']}</span>
    </button>
  );
}

function Tag({ children, variant = "default", className = "" }) {
  const variants = {
    default: "highlight-tag",
    tech: "tech-tag",
    category: "project-category"
  };
  return (
    <span className={`${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

/* ========================================
   SECTION COMPONENTS
   ======================================== */

function SectionHeader({ eyebrow, title, description, className = "", delay = 0 }) {
  return (
    <header className={`section-header reveal ${className}`} style={{ transitionDelay: `${delay}s` }}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title display-2">{title}</h2>
      {description && <p className="section-description body-lg">{description}</p>}
    </header>
  );
}

function CapabilityCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <article className="capability-card reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="capability-icon">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <h3 className="capability-title heading-3">{title}</h3>
      <p className="capability-description body">{description}</p>
    </article>
  );
}


function ProjectVisual({ type }) {
  if (type === "archi") {
    return (
      <div className="project-preview-graphic archi-graphic" aria-hidden="true">
        <div className="graphic-header">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
          <span className="graphic-title mono">archi-ai / core-engine</span>
        </div>
        <div className="graphic-body">
          <div className="node-tree">
            <div className="tree-node root"><span>frontend</span></div>
            <div className="tree-branch">
              <div className="tree-node"><span>api</span></div>
              <div className="tree-node"><span>worker</span></div>
              <div className="tree-node highlight"><span>fastapi</span></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-preview-graphic signbridge-graphic" aria-hidden="true">
      <div className="graphic-header">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="graphic-title mono">signbridge / inference</span>
      </div>
      <div className="graphic-body">
        <div className="video-mockup">
          <div className="hand-skeleton">
            <span className="joint j1" /><span className="joint j2" />
          </div>
          <div className="inference-status mono">98.4%</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, delay = 0 }) {
  const { name, category, tag, accent, summary, highlights, tech, metrics, links, featured } = project;
  const isPrimary = accent === "primary";

  return (
    <article className={`project-card reveal${featured ? " featured" : ""}`} style={{ transitionDelay: `${delay}s` }}>
      <div className="project-visual">
        <div className="project-overlay" />
        <div className="project-links">
          <LinkButton
            variant={isPrimary ? "primary" : "secondary"}
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="project-link-btn"
          >
            <GitFork size={14} /> Source
          </LinkButton>
          {links.demo && (
            <LinkButton
              variant="ghost"
              href={links.demo}
              target="_blank"
              rel="noreferrer"
              className="project-link-btn secondary"
            >
              <ExternalLink size={14} /> Live Demo
            </LinkButton>
          )}
        </div>
        <ProjectVisual type={project.id === "archi-ai" ? "archi" : "signbridge"} />
      </div>
      <div className="project-content">
        <div className="project-meta">
          <Tag variant="category">{category}</Tag>
          <span className="project-index mono">0{projects.indexOf(project) + 1}</span>
        </div>
        <h3 className="project-name display-3">{name}</h3>
        <p className="project-summary body">{summary}</p>
        <div className="project-highlights">
          {highlights.slice(0, 3).map((h, i) => (
            <Tag key={i} variant="default">{h}</Tag>
          ))}
        </div>
        <div className="project-tech">
          {tech.slice(0, 8).map((t, i) => (
            <Tag key={i} variant="tech">{t}</Tag>
          ))}
          {tech.length > 8 && <Tag variant="tech">+{tech.length - 8} more</Tag>}
        </div>
      </div>
    </article>
  );
}

function ExperienceItem({ item, index, delay = 0 }) {
  const { role, company, project, period, location, type, description, achievements, tech } = item;
  const isCurrent = type === "current";

  return (
    <article className="experience-item reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="experience-marker" />
      <header className="experience-header">
        <h3 className="experience-role heading-2">{role}</h3>
        <span className="experience-company">{company}</span>
        <span className="experience-period mono">{period}</span>
        <span className="experience-location mono">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-primary)", display: "inline-block" }} />
          {location}
        </span>
      </header>
      {project && <p className="body" style={{ color: "var(--accent-primary)", fontWeight: 500, marginBottom: "16px" }}>{project}</p>}
      <p className="experience-description body">{description}</p>
      <div className="experience-achievements">
        {achievements.map((achievement, i) => (
          <div key={i} className="achievement-item">
            <span className="achievement-bullet" />
            <span>{achievement}</span>
          </div>
        ))}
      </div>
      <div className="project-tech" style={{ marginTop: 20 }}>
        {tech.map((t, i) => (
          <Tag key={i} variant="tech">{t}</Tag>
        ))}
      </div>
    </article>
  );
}

function EducationCard({ item, delay = 0 }) {
  const { degree, school, period, details } = item;
  return (
    <article className="education-card reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="education-header">
        <div className="education-icon">
          <GraduationCap size={24} strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="education-degree heading-3">{degree}</h3>
          <p className="education-school">{school}</p>
          <p className="education-period mono">{period}</p>
        </div>
      </div>
      <div className="education-details">
        {details.map((d, i) => (
          <div key={i} className="education-detail">
            <ServerCog size={16} strokeWidth={1.5} />
            <span><strong>{d.label}:</strong> {d.value}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function CertificationItem({ item }) {
  const { name, issuer, date } = item;
  return (
    <div className="certification-item">
      <div className="certification-info">
        <span className="certification-name">{name}</span>
        <span className="certification-issuer mono">{issuer}</span>
      </div>
      <span className="certification-date mono">{date}</span>
    </div>
  );
}

function TechCategory({ category, delay = 0 }) {
  const { title, icon: Icon, tags } = category;
  return (
    <div className="tech-category reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className="tech-category-header">
        <div className="tech-category-icon">
          <Icon size={20} strokeWidth={1.5} />
        </div>
        <h3 className="tech-category-title heading-3">{title}</h3>
      </div>
      <div className="tech-tags">
        {tags.map((tag, i) => (
          <Tag key={i} variant="tech">{tag}</Tag>
        ))}
      </div>
    </div>
  );
}

function ContactLink({ href, icon: Icon, label, description, delay = 0 }) {
  return (
    <a href={href} className="contact-link reveal" style={{ transitionDelay: `${delay}s` }} target="_blank" rel="noreferrer">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div className="tech-category-icon" style={{ width: 40, height: 40 }}>
          <Icon size={20} strokeWidth={1.5} />
        </div>
        <div>
          <span className="caption" style={{ color: "var(--accent-primary)" }}>{label}</span>
          <p className="body-sm" style={{ color: "var(--text-muted)", marginTop: 2 }}>{description}</p>
        </div>
      </div>
      <ChevronRight size={18} strokeWidth={2} />
    </a>
  );
}

function StatItem({ value, label, detail, delay = 0 }) {
  return (
    <div className="stat-item reveal" style={{ transitionDelay: `${delay}s` }}>
      <span className="stat-value display-3 mono">{value}</span>
      <span className="stat-label caption">{label}</span>
      <span className="caption" style={{ color: "var(--text-muted)" }}>{detail}</span>
    </div>
  );
}

/* ========================================
   MAIN APP COMPONENT
   ======================================== */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Reveal on scroll
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Theme management
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Header scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Header */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <a href="#top" className="brand" aria-label="Arjun Saxena home">
          <span className="brand-mark">AS</span>
          <span className="brand-name">Arjun Saxena</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink href="#about">About</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#expertise">Expertise</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>
        <div className="header-actions">
          <ThemeButton theme={theme} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
          <LinkButton
            variant="primary"
            href={resumeUrl}
            download
            className="header-resume"
          >
            <Download size={14} /> Resume
          </LinkButton>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} role="navigation">
          <NavLink href="#about" onClick={closeMenu}>About</NavLink>
          <NavLink href="#experience" onClick={closeMenu}>Experience</NavLink>
          <NavLink href="#projects" onClick={closeMenu}>Projects</NavLink>
          <NavLink href="#expertise" onClick={closeMenu}>Expertise</NavLink>
          <NavLink href="#education" onClick={closeMenu}>Education</NavLink>
          <NavLink href="#contact" onClick={closeMenu}>Contact</NavLink>
        </div>
      </header>

      <main id="main">
        {/* ===== HERO ===== */}
        <section className="hero" id="top">
          <div className="hero-background">
            <ThreeCanvas isDark={theme === "dark"} />
          </div>
          <div className="hero-content">
            <span className="hero-badge reveal">
              <span /> Software Developer / Backend & Data Engineering
            </span>
            <h1 className="hero-title display-1 reveal" style={{ transitionDelay: "0.1s" }}>
              Engineering systems that scale.<br />
              Building <span className="accent">intelligence</span> that matters.
            </h1>
            <p className="hero-subtitle body-lg reveal" style={{ transitionDelay: "0.2s" }}>
              I build high-concurrency backend systems, optimized data pipelines, and grounded AI products.
              Currently engineering the NextGen eHospital platform at NICSI — serving 100+ hospitals pan-India.
            </p>
            <div className="hero-actions reveal" style={{ transitionDelay: "0.3s" }}>
              <LinkButton variant="primary" href="#projects">
                Explore Projects <ArrowDown size={16} />
              </LinkButton>
              <LinkButton variant="secondary" href={resumeUrl} download>
                Download Resume <Download size={16} />
              </LinkButton>
              <TextLink href={`mailto:${email}`}>
                Contact Me <ArrowUpRight size={14} />
              </TextLink>
            </div>
            <div className="hero-stats reveal" style={{ transitionDelay: "0.4s" }}>
              {stats.map((stat, i) => (
                <StatItem key={i} {...stat} delay={0.4 + i * 0.08} />
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-inner">
              <div className="canvas-container" style={{ width: "100%", height: "100%" }}>
                <ThreeCanvas isDark={theme === "dark"} />
              </div>
            </div>
          </div>
        </section>

        {/* ===== CAPABILITIES ===== */}
        <section className="section capabilities-section" id="about">
          <div className="container">
            <SectionHeader
              eyebrow="Core Expertise"
              title="Four pillars of my engineering practice."
              description="Not just tools I know — problems I solve repeatedly at production scale."
              delay={0}
            />
            <div className="capabilities-grid">
              {capabilities.map((cap, i) => (
                <CapabilityCard
                  key={cap.id}
                  icon={cap.icon}
                  title={cap.title}
                  description={cap.description}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeader
              eyebrow="Selected Work"
              title="Systems built for complexity and reliability."
              description="Each project represents a real engineering challenge — not a tutorial or toy example."
              delay={0}
            />
            <div className="projects-grid grid grid-2">
              {projects.map((project, i) => (
                <ProjectCard key={project.id} project={project} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section className="section experience-section" id="experience">
          <div className="container">
            <SectionHeader
              eyebrow="Professional Experience"
              title="Enterprise scale. Measurable output."
              description="Government healthcare infrastructure serving millions. This is where engineering meets impact."
              delay={0}
            />
            <div className="experience-timeline">
              {experience.map((item, i) => (
                <ExperienceItem key={item.id} item={item} index={i} delay={i * 0.15} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== EDUCATION ===== */}
        <section className="section education-section" id="education">
          <div className="container">
            <SectionHeader
              eyebrow="Education & Certifications"
              title="Grounded foundation. Verified learning."
              description="Formal education complemented by industry-recognized certifications."
              delay={0}
            />
            <div className="education-grid grid grid-2">
              {education.map((item, i) => (
                <EducationCard key={item.id} item={item} delay={i * 0.1} />
              ))}
              <div className="certifications-card reveal" style={{ transitionDelay: "0.2s" }}>
                <div className="tech-category-header" style={{ marginBottom: 20, paddingBottom: 16 }}>
                  <div className="tech-category-icon" style={{ background: "var(--pink-muted)" }}>
                    <Award size={20} strokeWidth={1.5} style={{ color: "var(--accent-secondary)" }} />
                  </div>
                  <h3 className="tech-category-title heading-3">Certifications</h3>
                </div>
                <div className="certifications-list">
                  {certifications.map((cert, i) => (
                    <CertificationItem key={i} item={cert} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TECH STACK ===== */}
        <section className="section tech-stack-section" id="expertise">
          <div className="container">
            <SectionHeader
              eyebrow="Technical Toolkit"
              title="Technologies I use to build dependable systems."
              description="Categorized by engineering domain. Prioritizing tools I've used in production — not just watched tutorials for."
              delay={0}
            />
            <div className="tech-categories">
              {techCategories.map((cat, i) => (
                <TechCategory key={cat.id} category={cat} delay={i * 0.08} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-grid grid grid-2">
              <div className="contact-content">
                <SectionHeader
                  eyebrow="Get in Touch"
                  title="Have a challenging system to build?"
                  description="I'm based in Delhi NCR and open to full-time engineering opportunities where I can contribute to high-impact backend, data, or AI systems."
                  delay={0}
                />
                <div className="contact-actions reveal" style={{ transitionDelay: "0.2s" }}>
                  <LinkButton variant="primary" href={`mailto:${email}`}>
                    <MailIcon size={16} /> Email Me
                  </LinkButton>
                  <Button variant="ghost" onClick={copyEmail}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? "Email Copied" : "Copy Email"}
                  </Button>
                </div>
                <div className="contact-links">
                  <ContactLink
                    href={github}
                    icon={GitFork}
                    label="GitHub"
                    description="everthingisnotfound"
                    delay={0.3}
                  />
                  <ContactLink
                    href={linkedin}
                    icon={Link2}
                    label="LinkedIn"
                    description="arjun-saxena-92b3b0317"
                    delay={0.4}
                  />
                  <ContactLink
                    href={`mailto:${email}`}
                    icon={MailIcon}
                    label="Email"
                    description="saxenaarjun1239@gmail.com"
                    delay={0.5}
                  />
                </div>
              </div>
              <div className="contact-visual reveal" style={{ transitionDelay: "0.1s" }}>
                <div className="canvas-container" style={{ width: "100%", height: "100%" }}>
                  <ThreeCanvas isDark={theme === "dark"} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-mark" style={{ width: 32, height: 32, fontSize: 10 }}>AS</span>
            <span>Arjun Saxena</span>
          </div>
          <p className="footer-tagline">Engineering systems that scale. Building intelligence that matters.</p>
          <div className="footer-links">
            <a href={github} target="_blank" rel="noreferrer" className="footer-link mono">GitHub</a>
            <a href={linkedin} target="_blank" rel="noreferrer" className="footer-link mono">LinkedIn</a>
            <a href={`mailto:${email}`} className="footer-link mono">Email</a>
            <a href={resumeUrl} download className="footer-link mono">Resume</a>
          </div>
          <p className="footer-copyright mono">© {new Date().getFullYear()} Built with intent.</p>
        </div>
      </footer>
    </div>
  );
}