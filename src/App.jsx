import { useEffect, useState, useRef } from "react";
import {
  Code2,
  ArrowUpRight,
  Mail,
  Sparkles,
  Menu,
  X,
  ExternalLink,
  Download,
  Database,
  Globe,
  Cpu,
  GitBranch,
  Terminal,
  Braces,
  Server,
  Monitor,
  Cloud,
  CircuitBoard,
} from "lucide-react";

import profile from "./assets/profile.webp.jpeg";
import travelmateImage from "./assets/travelmate.webp";
import vanguardImage from "./assets/vanguard-insurance.webp";
import farmerImage from "./assets/ai-farmer-query.webp";
import objectDetectionImage from "./assets/arduino-object-detection.webp";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const resumePath = "/resume.pdf";

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Certificates", href: "#certificates", id: "certificates" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Coding", href: "#coding", id: "coding" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];
  const cursorRef = useRef(null);

useEffect(() => {
  const cursor = cursorRef.current;
  if (!cursor) return;

  const moveCursor = (e) => {
    cursor.style.transform =
      `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  const handleHover = (e) => {
    if (e.target.closest("a, button")) {
      cursor.classList.add("cursor-hover");
    } else {
      cursor.classList.remove("cursor-hover");
    }
  };

  window.addEventListener("mousemove", moveCursor);
  document.addEventListener("mouseover", handleHover);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
    document.removeEventListener("mouseover", handleHover);
  };
}, []);
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      title: "Java",
      category: "Programming",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      color: "skill-java",
    },
    {
      title: "Python",
      category: "Programming",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      color: "skill-python",
    },
    {
      title: "C",
      category: "Programming",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      color: "skill-c",
    },
    {
      title: "JavaScript",
      category: "Programming",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      color: "skill-js",
    },
    {
      title: "React",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      color: "skill-react",
    },
    {
      title: "Node.js",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      color: "skill-node",
    },
    {
      title: "HTML",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      color: "skill-html",
    },
    {
      title: "CSS",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      color: "skill-css",
    },
    {
      title: "MySQL",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      color: "skill-mysql",
    },
    {
      title: "PostgreSQL",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      color: "skill-postgres",
    },
    {
      title: "MongoDB",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      color: "skill-mongo",
    },
    {
      title: "Git",
      category: "Tools",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      color: "skill-git",
    },
    {
      title: "AWS",
      category: "Cloud",
      icon: "https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/amazonaws.svg",
      color: "skill-aws",
    },
    {
      title: "Arduino",
      category: "Hardware",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
      color: "skill-arduino",
    },
  ];

  const projects = [
    {
      number: "01",
      title: "TravelMate",
      description:
        "A full-stack travel platform connecting tourists with local guides, homestays, destinations, and personalized travel experiences.",
      image: travelmateImage,
      imageAlt: "TravelMate travel platform project preview",
      technologies: ["React", "Node.js", "JavaScript", "Tailwind CSS"],
      liveLink: "https://travelmatehomestays.netlify.app/",
      linkLabel: "Visit Live Website",
    },
    {
      number: "02",
      title: "Vanguard Insurance",
      description:
        "A microservices-based insurance application built with Spring Boot. It includes policy management, claim processing, service discovery, API Gateway integration, and JWT-based authentication.",
      image: vanguardImage,
      imageAlt: "Vanguard Insurance microservices project preview",
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Eureka",
        "JWT",
        "MySQL",
      ],
    },
    {
      number: "03",
      title: "AI-Based Farmer Query Support System",
      description:
        "An AI-based agricultural support system designed to help farmers access useful information and advisory support about crops, pests, and farming-related queries.",
      image: farmerImage,
      imageAlt: "AI farmer query support system project preview",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "AI"],
    },
    {
      number: "04",
      title: "Hardware-Based Object Detection System",
      description:
        "A hardware and software project developed using Arduino IDE, focused on object detection and integrating hardware components with software functionality.",
      image: objectDetectionImage,
      imageAlt: "Hardware object detection system project preview",
      technologies: ["Arduino IDE", "Hardware", "Embedded Systems", "C/C++"],
    },
  ];

  const certificates = [
    {
      title: "GitHub Copilot, 300 Level",
      issuer: "Microsoft",
    },
    {
      title: "AWS Foundation",
      issuer: "Amazon Web Services",
    },
    {
      title: "NPTEL Certification",
      issuer: "NPTEL",
    },
    {
      title: "HTML Essentials",
      issuer: "Cisco",
    },
    {
      title: "JavaScript Essentials 1",
      issuer: "Cisco",
    },
    {
      title: "Software Developer Career Guide and Interview Preparation",
      issuer: "Career Preparation",
    },
  ];

  const codingProfiles = [
    {
      name: "LeetCode",
      description: "Problem Solving & Data Structures",
      url: "https://leetcode.com/u/kl2400032712/",
      label: "VISIT PROFILE",
      symbol: "LC",
    },
    {
      name: "CodeChef",
      description: "Competitive Programming",
      url: "https://www.codechef.com/users/kl2400032712",
      label: "VISIT PROFILE",
      symbol: "CC",
    },
    {
      name: "GitHub",
      description: "Projects & Development",
      url: "https://github.com/Srivalli-2400032712",
      label: "VIEW REPOSITORIES",
      symbol: "GH",
    },
  ];

  return (
    <div className="portfolio">
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
      {/* NAVBAR */}
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={() => setActiveSection("home")}
        >
          <span>S</span>rivalli.
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={activeSection === link.id ? "active-link" : ""}
              onClick={() => {
                setMenuOpen(false);
                setActiveSection(link.id);
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HOME */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Computer Science Engineering</span>
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Srivalli
              <span> Kovvuri</span>
            </h1>

            <h2>Computer Science Student & Developer</h2>

            <p className="hero-description">
              I build software applications and explore technologies
              through practical projects. Interested in full-stack
              development, Java, problem-solving, and innovative solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Srivalli-2400032712"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/srivalli-kovvuri-14978a345/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
</div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-image-glow"></div>

            <div className="hero-image">
              <img src={profile} alt="Srivalli Kovvuri" />
            </div>

            <div className="floating-card">
              <Sparkles size={18} />
              <div>
                <strong>9.26 CGPA</strong>
                <span>Academic Performance</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about-section">
          <div className="section-heading">
            <span>GET TO KNOW ME</span>
            <h2>About Me</h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h3>
                Building my skills through
                <span> learning and projects.</span>
              </h3>

              <p>
                I am a Computer Science Engineering student at KL
                University, pursuing Honors through Experiential Learning.
              </p>

              <p>
                My interests include full-stack development, Java,
                databases, and building practical software and hardware
                solutions.
              </p>

              <a
                href={resumePath}
                className="primary-button resume-button"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={18} />
                View My Resume
              </a>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <h3>9.26</h3>
                <p>Current CGPA</p>
              </div>

              <div className="stat-card">
                <h3>6</h3>
                <p>Certifications</p>
              </div>

              <div className="stat-card">
                <h3>4</h3>
                <p>Projects</p>
              </div>

              <div className="stat-card">
                <h3>3</h3>
                <p>Coding Profiles</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="section-heading">
            <span>WHAT I'VE BUILT</span>
            <h2>Featured Projects</h2>
            <p>Selected work combining development, technology, and ideas.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-image">
                  <img src={project.image} alt={project.imageAlt} />
                  <span className="project-number">{project.number}</span>
                </div>

                <div className="project-content">
<h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      className="project-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.linkLabel}
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-heading">
            <span>WHAT I WORK WITH</span>
            <h2>Technical Skills</h2>
            <p>Technologies and tools I use while learning and building.</p>
          </div>

          <div className="skills-showcase">
            {skills.map((skill) => (
              <div className={`skill-tile ${skill.color}`} key={skill.title}>
                <div className="skill-tile-icon">
                  <img
                    src={skill.icon}
                    alt={`${skill.title} logo`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      if (skill.title === "AWS") {
                        event.currentTarget.parentElement.classList.add("aws-logo-fallback");
                      }
                    }}
                  />
                </div>
                <h3>{skill.title}</h3>
                <span>{skill.category}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section">
          <div className="section-heading">
            <span>PROOF OF LEARNING</span>
            <h2>Certifications</h2>
            <p>Courses and certifications completed along my learning journey.</p>
          </div>

          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <div className="certificate-card" key={certificate.title}>
                <div className="certificate-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="certificate-icon">
                  <Sparkles size={21} />
                </div>

                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
              </div>
            ))}
          </div>

          <a
            href="https://www.credly.com/users/srivalli-kovvvuri/edit/badges/credly"
            target="_blank"
            rel="noreferrer"
            className="credly-link"
          >
            Explore My Credly Badges
            <ExternalLink size={17} />
          </a>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <div className="section-heading">
            <span>MY ACADEMIC JOURNEY</span>
            <h2>Education</h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <h3>KL University</h3>
              <p>B.Tech - Computer Science Engineering</p>
              <p>Honors through Experiential Learning</p>
              <div className="education-score">CGPA: 9.26</div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <h3>Sri Chaitanya Junior College</h3>
              <p>Intermediate · Rajahmundry</p>
              <div className="education-score">94.4%</div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <h3>Sri Harshavardhana Little Flower School</h3>
              <p>Secondary School Education · 10th</p>
              <div className="education-score">91.4%</div>
            </div>
          </div>
        </section>

        {/* CODING PROFILES */}
        <section id="coding" className="section">
          <div className="section-heading">
            <span>WHERE I CODE</span>
            <h2>Coding Profiles</h2>
            <p>Explore my coding practice and development profiles.</p>
          </div>

          <div className="coding-grid">
            {codingProfiles.map((profileItem) => (
              <a
                href={profileItem.url}
                target="_blank"
                rel="noreferrer"
                className="coding-card"
                key={profileItem.name}
              >
                <div className="coding-symbol">{profileItem.symbol}</div>
                <h3>{profileItem.name}</h3>
                <p>{profileItem.description}</p>

                <span>
                  {profileItem.label} <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </section>

{/* CONTACT */}
<section id="contact" className="section contact-section">
  <div className="contact-card">
    <span className="contact-eyebrow">LET'S CONNECT</span>

    <h2>
      Let's build something <span>amazing.</span>
    </h2>

    <p className="contact-description">
      Have an idea, opportunity, or project in mind?
      I'd love to hear from you. Let's connect and create something meaningful.
    </p>

    <a
      href="mailto:srivallivarma12@gmail.com"
      className="contact-email"
    >
      <span className="contact-icon">
        <Mail size={23} />
      </span>
      <span className="contact-email-text">
        <small>EMAIL ME AT</small>
        <strong>srivallivarma12@gmail.com</strong>
      </span>
      <ArrowUpRight className="contact-arrow" size={22} />
    </a>

    <div className="contact-socials">
      <a
        href="https://github.com/Srivalli-2400032712"
        target="_blank"
        rel="noreferrer"
        className="contact-social-card"
      >
        <GitBranch size={23} />
        <span>GitHub</span>
        <ArrowUpRight size={16} />
      </a>

      <a
        href="https://www.linkedin.com/in/srivalli-kovvuri-14978a345/"
        target="_blank"
        rel="noreferrer"
        className="contact-social-card"
      >
        <Globe size={23} />
        <span>LinkedIn</span>
        <ArrowUpRight size={16} />
      </a>
    </div>

    <div className="contact-bottom">
      <span className="availability-dot"></span>
      Open to opportunities and collaborations
    </div>
  </div>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <span>S</span>rivalli.
        </a>

        <p>Designed & built by Srivalli Kovvuri</p>

        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
