import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Code as GitHub,
  Briefcase as LinkedIn,
  Mail,
  Download,
  ExternalLink,
  Code2,
  Database,
  Wrench,
  Layers,
  Award,
  Sparkles,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUp,
  Send,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  PERSONAL DATA — edit this section with your resume details        */
/* ------------------------------------------------------------------ */
const personal = {
  name: "Kanishka Rathore",
  role: "Software Engineer & Full Stack Web Developer",
  tagline:
    "I design and build scalable, modern web applications using the MERN stack — turning ideas into clean, efficient, and user-friendly products.",
  email: "rathorekanishka891@gmail.com",
  github: "https://github.com/Coder-247-KR",
  linkedin: "https://linkedin.com/in/krathore2",
  avatar: "https://avatars.githubusercontent.com/u/233340308?v=4",
  resumeUrl: "/resume.pdf",
  about:
    "I'm a passionate Full Stack Web Developer who loves building modern, scalable web applications from the ground up. With a strong foundation in the MERN stack (MongoDB, Express, React, Node.js), I enjoy solving real-world problems through clean, maintainable code. I'm also exploring Agentic AI and constantly improving my skills to build smarter, more efficient systems.",
  stats: [
    { label: "Projects Built", value: "4+" },
    { label: "Tech Stack Tools", value: "10+" },
    { label: "GitHub Repos", value: "4" },
    { label: "Years Learning", value: "2+" },
  ],
};

const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "Python", "Java", "C++"],
  },
  {
    title: "Frontend",
    icon: Layers,
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Database,
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Linux"],
  },
];

const projects = [
  {
    title: "College Lost & Found System",
    description:
      "A full-stack MERN application that helps college students report, search, and recover lost items on campus through a centralized, easy-to-use platform.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Coder-247-KR/college-lost-found-system",
    demo: "",
  },
  {
    title: "Agentic AI DBMS Chatbot",
    description:
      "A capstone Agentic AI project — an intelligent chatbot built to answer Database Management System (DBMS) questions, designed and trained as part of an Agentic AI course.",
    tags: ["Python", "Agentic AI", "Jupyter Notebook"],
    github: "https://github.com/Coder-247-KR/capstone_project_agenticAI",
    demo: "",
  },
  {
    title: "PG Rental Platform",
    description:
      "A web platform for listing, searching, and managing PG (paying guest) accommodations, built with a focus on simple navigation and clean UI.",
    tags: ["JavaScript", "React", "Node.js"],
    github: "https://github.com/Coder-247-KR/PG-Rental",
    demo: "",
  },
];

const achievements = [
  {
    title: "Agentic AI Capstone Completion",
    description:
      "Successfully designed and built an AI-powered DBMS chatbot as a capstone project for an Agentic AI course.",
    icon: Sparkles,
  },
  {
    title: "MERN Stack Proficiency",
    description:
      "Built multiple full-stack applications independently — from database design to deployment-ready frontends.",
    icon: Award,
  },
  {
    title: "Active Open Source Contributor",
    description:
      "Maintains and contributes to 4+ public repositories showcasing full-stack and AI-driven projects.",
    icon: GitHub,
  },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/*  REUSABLE COMPONENTS                                                */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className="text-center mb-14"
    >
      {eyebrow && (
        <span className="inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-indigo-400/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 tracking-wide mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

function GlassCard({ children, className = "", ...rest }) {
  return (
    <div
      className={`bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

function SocialIcon({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-11 h-11 rounded-full bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300 transition-all duration-300 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-400/40 hover:-translate-y-1"
    >
      <Icon size={20} />
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */

function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight"
        >
          Kanishka<span className="text-indigo-500 dark:text-indigo-400">.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={personal.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(99,102,241,0.8)] transition-all duration-300 hover:bg-indigo-600 hover:scale-[1.03]"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        <button
          className="md:hidden text-slate-900 dark:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-6 py-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-500 dark:hover:text-indigo-400"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-600/20 rounded-full blur-[120px]" />

      {/* Floating blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-500/10 dark:bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 -right-10 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-indigo-400/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 mb-6">
            <Sparkles size={14} />
            Available for opportunities
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-indigo-400 to-purple-500 dark:from-indigo-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-slate-700 dark:text-slate-300 font-medium">
            {personal.role}
          </p>

          <p className="mt-5 text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_40px_-10px_rgba(99,102,241,0.8)] transition-all duration-300 hover:bg-indigo-600 hover:scale-[1.03] active:scale-95">
              View Projects
              <ExternalLink size={16} />
            </a>
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 px-6 py-3 text-sm font-semibold text-slate-900 dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-white/10 hover:scale-[1.03] active:scale-95"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <SocialIcon href={personal.github} icon={GitHub} label="GitHub" />
            <SocialIcon href={personal.linkedin} icon={LinkedIn} label="LinkedIn" />
            <SocialIcon href={`mailto:${personal.email}`} icon={Mail} label="Email" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 opacity-20 dark:opacity-30 blur-2xl animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-slate-200 dark:border-white/10 animate-[spin_20s_linear_infinite]" />
            <img
              src={personal.avatar}
              alt={personal.name}
              className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-white/10 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Get to know me"
        subtitle="A quick look at who I am, what I do, and what drives me as a developer."
      />

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-6 sm:p-8">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
              {personal.about}
            </p>
          </GlassCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {personal.stats.map((stat) => (
            <GlassCard
              key={stat.label}
              className="p-6 text-center hover:border-indigo-400/30 hover:-translate-y-1"
            >
              <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  SKILLS                                                             */
/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <Section id="skills" className="bg-slate-50 dark:bg-white/[0.02]">
      <SectionHeading
        eyebrow="Skills"
        title="My Tech Stack"
        subtitle="Technologies and tools I use to design, build, and ship full-stack applications."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 h-full hover:border-indigo-400/30 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                           */
/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've Built"
        subtitle="A selection of projects showcasing my work across full-stack development and AI."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <GlassCard className="p-6 h-full flex flex-col hover:border-indigo-400/30 hover:-translate-y-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300">
                  <Code2 size={20} />
                </div>
                <div className="flex gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub repository"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                    >
                      <GitHub size={16} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live demo"
                      className="flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-300 bg-indigo-500/10 border border-indigo-400/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  ACHIEVEMENTS                                                       */
/* ------------------------------------------------------------------ */

function Achievements() {
  return (
    <Section id="achievements" className="bg-slate-50 dark:bg-white/[0.02]">
      <SectionHeading
        eyebrow="Achievements"
        title="Milestones & Highlights"
        subtitle="Key milestones from my journey as a developer so far."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 h-full hover:border-indigo-400/30 hover:-translate-y-1">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300 mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT                                                            */
/* ------------------------------------------------------------------ */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Work Together"
        subtitle="Have a project in mind or just want to say hi? My inbox is always open."
      />

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-6 sm:p-8 h-full flex flex-col justify-center gap-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Get in touch
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                Whether you have a question, a project proposal, or just want
                to connect — feel free to reach out through any of these
                channels.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300">
                  <Mail size={18} />
                </span>
                {personal.email}
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300">
                  <GitHub size={18} />
                </span>
                github.com/Coder-247-KR
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-600 dark:text-indigo-300">
                  <LinkedIn size={18} />
                </span>
                linkedin.com/in/krathore2
              </a>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <GlassCard className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-400/20 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(99,102,241,0.8)] transition-all duration-300 hover:bg-indigo-600 hover:scale-[1.02] active:scale-95"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950/60">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Kanishka<span className="text-indigo-500 dark:text-indigo-400">.dev</span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon href={personal.github} icon={GitHub} label="GitHub" />
          <SocialIcon href={personal.linkedin} icon={LinkedIn} label="LinkedIn" />
          <SocialIcon href={`mailto:${personal.email}`} icon={Mail} label="Email" />
        </div>

        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-400/40 transition-all duration-300"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 selection:bg-indigo-500/30">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
