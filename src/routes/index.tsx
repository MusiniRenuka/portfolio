import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Phone, FileText, ExternalLink, MapPin, Sparkles, Code2, Award, BadgeCheck } from "lucide-react";
import { useEffect, useState } from "react";
import profileImg from "@/assets/profile.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Renuka Musini — AI/ML & Software Developer" },
      { name: "description", content: "Portfolio of Renuka Musini, a B.Tech CSE (AI & ML) student building AI-driven applications and full-stack web projects with Java, Python, and React." },
      { property: "og:title", content: "Renuka Musini — AI/ML & Software Developer" },
      { property: "og:description", content: "AI & ML student crafting CNN-based models, React apps, and intelligent tools." },
    ],
  }),
  component: Portfolio,
});

const resumeUrl = "/files/RENUKAMUSINI.pdf";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const experiences = [
  {
    role: "Web Development Intern",
    company: "InAmigos Foundation (IAF)",
    period: "May 2026 — Jun 2026",
    bullets: [
      "Developed responsive web pages using HTML, CSS, and JavaScript.",
      "Collaborated on web development projects and implemented UI improvements.",
      "Worked on debugging and testing website functionality.",
      "Gained practical experience in frontend development and project workflows.",
    ],
    certificate: "https://drive.google.com/file/d/1SWNqFmvEBn9_AQVtwW5J4wQe3LWxFl6u/view?usp=drive_link",
  },
  {
    role: "Software Engineering Job Simulation",
    company: "JPMorgan Chase & Co. (Forage)",
    period: "Mar 2026",
    bullets: [
      "Simulated real-world software engineering tasks including debugging, data analysis, and interface design.",
      "Applied programming and problem-solving skills to real-world business scenarios.",
      "Gained exposure to industry-standard software development workflows and practices.",
    ],
    certificate: "https://drive.google.com/file/d/1gEOZb2wOug4qaDp4Izz2wQqfuPpL53qy/view?usp=drive_link",
  },
];

const projects = [
  {
    title: "Brain Tumor Detection Using CNN",
    tag: "AI · Deep Learning",
    description: "CNN-based model for MRI image classification with 85–90% accuracy. Applied image preprocessing and augmentation with OpenCV.",
    tech: ["Python", "TensorFlow/Keras", "OpenCV", "CNN"],
    github: "https://github.com/MusiniRenuka/Brain-tumor-detection-using-deeplearning.git",
  },
  {
    title: "Resume Score Analyzer",
    tag: "Full-Stack · ATS Tool",
    description: "Web app that analyzes resumes against job descriptions and generates ATS scores. Features PDF parsing, skill matching, and career role recommendations.",
    tech: ["React.js", "Node.js", "Express.js"],
    demo: "https://resume-analyzer-tau-steel.vercel.app/",
  },
  {
    title: "E-Commerce Website",
    tag: "Frontend · Web",
    description: "Responsive e-commerce site with product listings, shopping cart functionality, and an interactive, mobile-friendly user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/MusiniRenuka/Ecommerce.git",
  },
];

const skills = {
  "Programming Languages": ["Java", "Python", "JavaScript"],
  "Web Technologies": ["HTML", "CSS", "React", "Node.js"],
  "AI & ML": ["Machine Learning", "TensorFlow/Keras", "OpenCV"],
  "Databases & Core CS": ["MySQL", "DSA", "OOP"],
  "Tools": ["Git", "GitHub", "Jupyter Notebook", "VS Code"],
};

const education = [
  {
    school: "Malla Reddy Engineering College For Women",
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    period: "2023 — Present",
    note: "CGPA: 8.67",
  },
  {
    school: "Telangana State Model College",
    degree: "Intermediate",
    period: "2021 — 2023",
    note: "Percentage: 94.2%",
  },
];

const certifications = [
  "Python Essentials — Cisco Networking Academy",
  "Introduction to Artificial Intelligence — Infosys Springboard",
  "Getting Started with AI — IBM",
  "Introduction to Deep Learning — Infosys Springboard",
  "Java Programming — Infosys Springboard",
];

function openExternal(url: string) {
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win || win.closed || typeof win.closed === "undefined") {
    window.location.href = url;
  }
}

function Portfolio() {
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="mx-auto max-w-6xl px-6 pt-20 pb-12 md:pt-32 md:pb-20">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-[var(--shadow-card)]">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Open to internships & opportunities
            </div>
            <h1 className="mt-6 text-5xl font-extrabold text-primary md:text-7xl">
              Renuka Musini
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              B.Tech CSE (AI & ML) student building AI-driven applications and full-stack web
              experiences with Python, Java, and React.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIconDark href="https://github.com/MusiniRenuka" label="GitHub"><Github className="h-4 w-4" /></SocialIconDark>
              <SocialIconDark href="https://www.linkedin.com/in/renuka-musini/" label="LinkedIn"><Linkedin className="h-4 w-4" /></SocialIconDark>
              <SocialIconDark href="mailto:renukamusini14@gmail.com" label="Email"><Mail className="h-4 w-4" /></SocialIconDark>
              <SocialIconDark href="https://www.codechef.com/users/mrew23rh1a66k8" label="CodeChef"><Code2 className="h-4 w-4" /></SocialIconDark>
              <SocialIconDark href={resumeUrl} label="Resume"><FileText className="h-4 w-4" /></SocialIconDark>
            </div>
          </div>
          <div className="justify-self-center md:justify-self-end">
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary/20 to-accent/30 blur-2xl" />
              <img
                src={profileImg}
                alt="Portrait of Renuka Musini"
                width={320}
                height={320}
                className="relative h-64 w-64 rounded-full border-4 border-card object-cover shadow-[var(--shadow-soft)] md:h-80 md:w-80"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Sticky pill nav */}
      <div className="sticky top-4 z-30 mx-auto max-w-3xl px-4">
        <nav className="flex items-center justify-between gap-1 overflow-x-auto rounded-full bg-card/90 px-2 py-2 shadow-[var(--shadow-soft)] backdrop-blur">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[var(--shadow-card)]"
                    : "text-foreground/80 hover:bg-secondary hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      <main className="mx-auto max-w-5xl space-y-8 px-6 py-12">
        {/* About */}
        <Section id="about" title="About me">
          <p className="text-base leading-relaxed text-foreground/85 md:text-lg">
            Hi, I'm <strong className="text-primary">Renuka</strong> — a B.Tech CSE (AI & ML)
            student with strong problem-solving skills and hands-on experience in machine learning
            and software development. I'm proficient in <strong>Java, Python, and frontend
            technologies</strong>, and I've built AI-based applications using TensorFlow and
            OpenCV. I'm passionate about developing scalable applications and continuously learning
            modern technologies across software development and artificial intelligence.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
            <Badge><MapPin className="h-3.5 w-3.5" /> India</Badge>
            <Badge>Open to internships</Badge>
            <Badge>AI · ML · Web</Badge>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects">
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.title}
                className="group relative flex flex-col rounded-2xl border border-border bg-secondary/40 p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-secondary/70 hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/70">{p.tag}</p>
                    <h3 className="mt-1 text-lg font-bold text-primary">{p.title}</h3>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-sm text-foreground/75">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.github && (
                    <button
                      type="button"
                      onClick={() => openExternal(p.github!)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background shadow-[var(--shadow-card)] transition-colors hover:opacity-80"
                    >
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </button>
                  )}
                  {p.demo && (
                    <button
                      type="button"
                      onClick={() => openExternal(p.demo!)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-primary/90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Work Experience">
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.role} className="border-l-2 border-primary/30 pl-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-primary">{exp.role}</h3>
                  <span className="text-sm font-medium text-muted-foreground">{exp.period}</span>
                </div>
                <p className="mt-1 font-semibold text-foreground/90">{exp.company}</p>
                <ul className="mt-3 space-y-1.5 text-foreground/80">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                {exp.certificate && (
                  <button
                    type="button"
                    onClick={() => openExternal(exp.certificate!)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-primary/90"
                  >
                    <Award className="h-3.5 w-3.5" /> Certificate of Completion
                  </button>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills">
          <div className="grid gap-5 md:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="rounded-2xl bg-secondary/40 p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary">{category}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full bg-card px-3 py-1 text-sm font-medium text-foreground/85 shadow-[var(--shadow-card)]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Education */}
        <Section id="education" title="Education">
          <div className="space-y-5">
            {education.map((e) => (
              <div key={e.school} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-primary">{e.degree}</h3>
                  <p className="mt-1 font-semibold text-foreground/90">{e.school}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{e.note}</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground">{e.period}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section id="certifications" title="Courses & Certificates">
          <div className="grid gap-3 md:grid-cols-2">
            {certifications.map((c) => (
              <div key={c} className="flex items-center gap-3 rounded-xl bg-secondary/40 px-4 py-3 text-foreground/85">
                <Award className="h-5 w-5 shrink-0 text-primary" />
                {c}
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Get in touch">
          <p className="text-base text-foreground/80">
            The fastest way to reach me is by email. I'll get back to you as soon as I can.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <a
              href="mailto:renukamusini14@gmail.com"
              className="flex flex-col items-center gap-2 rounded-2xl bg-secondary/40 px-4 py-6 text-center transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground">Email</span>
              <span className="text-sm text-muted-foreground">renukamusini14@gmail.com</span>
            </a>
            <a
              href="tel:+916281745086"
              className="flex flex-col items-center gap-2 rounded-2xl bg-secondary/40 px-4 py-6 text-center transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground">Phone</span>
              <span className="text-sm text-muted-foreground">+91 6281745086</span>
            </a>
            <button
              type="button"
              onClick={() => openExternal("https://www.linkedin.com/in/renuka-musini/")}
              className="flex flex-col items-center gap-2 rounded-2xl bg-secondary/40 px-4 py-6 text-center transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-6 w-6 text-primary" />
              <span className="font-bold text-foreground">LinkedIn</span>
              <span className="text-sm text-muted-foreground">renuka-musini</span>
            </button>
          </div>
        </Section>

        <footer className="pt-8 pb-12 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Renuka Musini · Designed & built with care.
        </footer>
      </main>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl bg-card p-7 shadow-[var(--shadow-card)] md:p-10"
    >
      <h2 className="mb-6 text-center text-2xl font-extrabold text-foreground md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
    >
      {children}
    </a>
  );
}

function SocialIconDark({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background shadow-[var(--shadow-card)] transition-all hover:-translate-y-0.5 hover:opacity-80"
    >
      {children}
    </a>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}
