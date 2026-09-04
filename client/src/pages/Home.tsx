/**
 * Editorial Orbit design reminder: an asymmetric, warm editorial portfolio using ink, parchment,
 * Orbit Red, index labels, and intentional motion. Avoid generic centered-card patterns.
 */
import { motion } from "framer-motion";
import {
  Atom,
  ArrowDown,
  ArrowUpRight,
  Check,
  Coffee,
  Copy,
  Dumbbell,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Timer,
  X,
} from "lucide-react";
import { useState } from "react";

const profile = {
  name: "Hardeep Singh",
  role: "Independent digital designer & creative developer",
  email: "webcreator1313@gmail.com",
  phone: "+91 7710471849",
  instagram: "https://instagram.com/__h4hardeep__",
  linkedin: "https://www.linkedin.com/in/hardeep-singh-61165b406",
};

const projects = [
  {
    id: "01",
    title: "Arc & Atlas",
    discipline: "Digital product · 2025",
    description:
      "A concept-stage planning tool that turns big journeys into a clear, useful path forward.",
    image: "/manus-storage/orbit-project-arc_a15e6855.png",
    imageAlt: "Abstract black and stone architecture with a red oval sun and fine orbital lines",
    tone: "project-warm",
    prompt: "Trace the journey",
  },
  {
    id: "02",
    title: "Field Notes",
    discipline: "Brand system · 2024",
    description:
      "A concept brand system and digital home for a studio that brings nature close at hand.",
    image: "/manus-storage/orbit-project-field_e55ade72.png",
    imageAlt: "Pale blue and ivory paper collage with contour lines, gridded textures, a dark circle, and an orange dot",
    tone: "project-cool",
    prompt: "Open the field notes",
  },
  {
    id: "03",
    title: "Good Noise",
    discipline: "Campaign · 2024",
    description:
      "A concept release campaign for an independent music label, built for a sharper signal.",
    image: "/manus-storage/orbit-project-sound_d6a65dbc.png",
    imageAlt: "Abstract black collage with cream shapes, green forms, and a red audio waveform",
    tone: "project-dark",
    prompt: "Feel the signal",
  },
];

const skills = [
  "Creative direction",
  "Digital experiences",
  "Visual identity",
  "Design systems",
  "Front-end craft",
  "Prototype thinking",
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <main className="site-shell">
      <div className="global-spine" aria-hidden="true"><span /></div>
      <header className="site-header">
        <a href="#top" className="brand-lockup" aria-label="Back to top">
          <span className="brand-orbit-mark" aria-hidden="true"><span /></span>
          <span className="wordmark wordmark-personal">{profile.name}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <button onClick={() => scrollTo("work")}><span>01</span> Work</button>
          <button onClick={() => scrollTo("project-sample")}><span>02</span> Samples</button>
          <button onClick={() => scrollTo("about")}><span>03</span> About</button>
          <button onClick={() => scrollTo("contact")}><span>04</span> Contact</button>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            aria-label="Mobile navigation"
          >
            <button onClick={() => scrollTo("work")}><span>01</span> Selected work</button>
            <button onClick={() => scrollTo("project-sample")}><span>02</span> Samples</button>
            <button onClick={() => scrollTo("about")}><span>03</span> About me</button>
            <button onClick={() => scrollTo("contact")}><span>04</span> Start a conversation</button>
          </motion.nav>
        )}
      </header>

      <section id="top" className="hero-section" aria-labelledby="hero-title">
        <div className="hero-spine" aria-hidden="true" />
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.07, delayChildren: 0.1 }}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            <span className="status-dot" /> Available for select collaborations
          </motion.p>
          <motion.div className="tech-badge" variants={fadeUp} aria-label="Built with React">
            <span className="tech-badge-icon"><Atom size={23} strokeWidth={1.55} aria-hidden="true" /></span>
            <span><strong>React</strong><small>Built for the web</small></span>
          </motion.div>
          <motion.h1 id="hero-title" variants={fadeUp}>
            Making digital ideas <em>feel</em> inevitable.
          </motion.h1>
          <motion.p className="hero-intro" variants={fadeUp}>
            {profile.role}. I give ambitious ideas a point of view, a system,
            and an experience people remember.
          </motion.p>
          <motion.p className="hero-identity" variants={fadeUp}>
            Digital designer and creative developer based in Amritsar, Punjab; B.Tech student at NIT Jalandhar.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <button className="primary-cta" onClick={() => scrollTo("work")}>
              Explore selected work <ArrowDown size={17} aria-hidden="true" />
            </button>
            <button className="text-cta" onClick={() => scrollTo("contact")}>
              Have a project in mind? <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>

        <div className="hero-art">
          <img
            src="/manus-storage/editorial-orbit-hero_b075d685.png"
            alt="Editorial illustration of a black sphere with a red orbital ring on a parchment background"
            className="hero-artwork"
          />
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-dot" />
          <p className="art-caption">Orbiting between concept & craft</p>
        </div>

        <div className="hero-footer">
          <span>(Scroll to move through the work)</span>
          <span>01 — 05</span>
        </div>
      </section>

      <section id="introduction" className="intro-section" aria-labelledby="intro-title">
        <div className="section-spine section-spine-dark" aria-hidden="true" />
        <div className="intro-layout">
          <div className="intro-index">
            <p className="eyebrow">00 / Introduction</p>
            <span>HS</span>
          </div>
          <div className="intro-copy">
            <p className="intro-label">A little context</p>
            <h2 id="intro-title">Rooted in Amritsar. <em>Built for what’s next.</em></h2>
            <p>
              I’m Hardeep Singh, born on 02 February 2006 and based in Amritsar,
              Punjab. I cleared JEE Main and am currently pursuing a B.Tech at
              NIT Jalandhar.
            </p>
          </div>
          <div className="intro-facts" aria-label="Personal background facts">
            <article><span>Born</span><strong>02 Feb 2006</strong></article>
            <article><span>Based in</span><strong>Amritsar, Punjab</strong></article>
            <article><span>Milestone</span><strong>Cleared JEE Main</strong></article>
            <article><span>Studying</span><strong>B.Tech · NIT Jalandhar</strong></article>
          </div>
        </div>
      </section>

      <section id="work" className="work-section" aria-labelledby="work-title">
        <div className="section-spine section-spine-dark" aria-hidden="true" />
        <div className="section-heading work-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2 id="work-title">A few things I’ve helped put into the world.</h2>
          </div>
          <p className="section-aside">
            Strategy-led, detail-obsessed work for people building what’s next.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.tone}`}
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
            >
              <a href="#contact" className="project-link" aria-label={`Discuss a project like ${project.title}`}>
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.imageAlt} className="project-image" />
                  <span className="project-index">{project.id}</span>
                  <span className="view-project">{project.prompt} <ArrowUpRight size={17} /></span>
                </div>
                <div className="project-copy">
                  <div>
                    <p className="project-discipline">{project.discipline}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.description}</p>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="section-spine section-spine-light" aria-hidden="true" />
        <div className="about-satellite" aria-hidden="true">
          <span>Curiosity</span>
          <span>↗</span>
          <span>Clarity</span>
          <span>↙</span>
        </div>
        <div className="about-grid">
          <div className="about-index">
            <p className="eyebrow">02 / About</p>
            <span className="display-number">02</span>
          </div>
          <div className="about-copy">
            <h2 id="about-title">
              Good work begins with <em>good listening.</em>
            </h2>
            <p>
              I partner with teams that care about what they make and the people
              they make it for. Together, we turn the foggy first draft of an idea
              into a clear experience with its own rhythm and reason to exist.
            </p>
            <p>
              The through-line is simple: ask sharper questions, remove what isn’t
              needed, and leave enough character for the work to be recognized.
            </p>
          </div>
          <div className="skill-cluster" aria-label="Core skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section" aria-labelledby="approach-title">
        <div className="section-spine section-spine-dark" aria-hidden="true" />
        <div className="section-heading approach-heading">
          <p className="eyebrow">03 / Working together</p>
          <h2 id="approach-title">One thoughtful thread from first question to final detail.</h2>
        </div>
        <div className="process-strip">
          <article>
            <span>01</span>
            <h3>Find the signal</h3>
            <p>We get specific about what matters before a single screen is designed.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Make it tangible</h3>
            <p>Fast concepts and useful prototypes turn the right hunch into a shared direction.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Carry it through</h3>
            <p>Every final detail earns its place, so the experience lands with confidence.</p>
          </article>
        </div>
      </section>

      <section id="project-sample" className="sample-section" aria-labelledby="sample-title">
        <div className="section-spine section-spine-light" aria-hidden="true" />
        <motion.div
          className="sample-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="sample-showcase" aria-hidden="true">
            <span className="sample-number">Sample / 01</span>
            <div className="coffee-emblem"><Coffee size={44} strokeWidth={1.25} /></div>
            <p>From bean<br />to browser.</p>
            <span className="sample-steam sample-steam-one" />
            <span className="sample-steam sample-steam-two" />
          </div>
          <div className="sample-copy">
            <p className="eyebrow eyebrow-light">Case note 01 / Starter web presence</p>
            <h2 id="sample-title">A basic coffee website, <em>served simply.</em></h2>
            <p className="sample-description">
              An unpublished sample for a clean, welcoming coffee website. It is a
              straightforward digital starting point for a café or small coffee business
              that needs an approachable first web presence.
            </p>
            <dl className="sample-facts">
              <div><dt>Type</dt><dd>Basic coffee website</dd></div>
              <div><dt>Price range</dt><dd>₹1,499 — ₹3,999</dd></div>
              <div><dt>Status</dt><dd>Unpublished sample</dd></div>
              <div><dt>Best for</dt><dd>Small cafés & coffee brands</dd></div>
            </dl>
            <a
              className="sample-link"
              href="/coffee-sample"
            >
              Open the live sample <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="standard-website" className="standard-section" aria-labelledby="standard-title">
        <div className="section-spine section-spine-standard" aria-hidden="true" />
        <motion.div
          className="standard-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="standard-preview">
            <img
              src="/manus-storage/forgefit-standard-website-preview_57fe0c5c.webp"
              alt="Preview of the ForgeFit Athletics fitness website"
            />
            <span className="standard-preview-badge"><Dumbbell size={15} aria-hidden="true" /> Fitness website</span>
          </div>
          <div className="standard-copy">
            <p className="eyebrow eyebrow-standard">Case note 02 / Full standard website</p>
            <h2 id="standard-title">Standard <em>Website.</em></h2>
            <p className="standard-description">
              A confident, responsive website sample for a fitness business—built to introduce its
              training offer, membership plans, coaches, schedule and enquiry flow in one clear journey.
            </p>
            <dl className="standard-facts">
              <div><dt>Type</dt><dd>Standard business website</dd></div>
              <div><dt>Price range</dt><dd>Rs. 5499 — Rs. 7999</dd></div>
              <div><dt>Sample</dt><dd>ForgeFit Athletics</dd></div>
              <div><dt>Best for</dt><dd>Gyms & service businesses</dd></div>
            </dl>
            <a className="standard-link" href="/standard-website">
              View standard website sample <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="premium-website" className="premium-section" aria-labelledby="premium-title">
        <div className="section-spine section-spine-premium" aria-hidden="true" />
        <motion.div
          className="premium-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="premium-preview">
            <img src="/manus-storage/atelier-noir-premium-website-preview_6b9fff06.webp" alt="Preview of the Atelier Noir premium fashion website" />
            <span className="premium-preview-badge">Editorial commerce</span>
          </div>
          <div className="premium-copy">
            <p className="eyebrow eyebrow-premium">Case note 03 / Premium brand experience</p>
            <h2 id="premium-title">Premium <em>Website.</em></h2>
            <p className="premium-description">
              An immersive fashion-house website that brings collections, material stories, lookbooks,
              journal notes, appointments and brand world-building into one polished experience.
            </p>
            <dl className="premium-facts">
              <div><dt>Type</dt><dd>Premium brand website</dd></div>
              <div><dt>Price range</dt><dd>Rs. 8499 — Rs. 14999</dd></div>
              <div><dt>Sample</dt><dd>Atelier Noir</dd></div>
              <div><dt>Best for</dt><dd>Fashion & luxury brands</dd></div>
            </dl>
            <a className="premium-link" href="/premium-website">
              View premium website sample <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="motion-website" className="motion-section" aria-labelledby="motion-title">
        <div className="section-spine section-spine-motion" aria-hidden="true" />
        <motion.div
          className="motion-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="motion-preview" aria-hidden="true">
            <span className="motion-precision-label">Aurelia / Motion study</span>
            <div className="motion-gear motion-gear-one" />
            <div className="motion-gear motion-gear-two" />
            <div className="motion-gear motion-gear-three" />
            <div className="motion-dial">
              <div className="motion-dial-inner" />
              <span className="motion-subdial motion-subdial-one" />
              <span className="motion-subdial motion-subdial-two" />
              <span className="motion-hand motion-hand-hour" />
              <span className="motion-hand motion-hand-minute" />
              <span className="motion-hand motion-hand-chrono" />
              <span className="motion-crown" />
            </div>
            <div className="motion-components">
              <span>Scroll sequence</span>
              <span>Calibre C.01</span>
              <span>72 h reserve</span>
            </div>
            <p className="motion-preview-caption"><span /> Engineered in motion</p>
          </div>
          <div className="motion-copy">
            <p className="eyebrow eyebrow-motion">Case note 04 / Motion-led brand experience</p>
            <div className="motion-title-row">
              <Timer size={32} strokeWidth={1.35} aria-hidden="true" />
              <h2 id="motion-title">Motion <em>Website</em></h2>
            </div>
            <p className="motion-description">
              An immersive, scroll-led experience inspired by fine watchmaking. Controlled transitions,
              mechanical details, and editorial pacing turn a luxury product story into a living digital moment.
            </p>
            <dl className="motion-facts">
              <div><dt>Type</dt><dd>Motion-led website</dd></div>
              <div><dt>Price range</dt><dd>Rs. 14999 - Rs. 19999</dd></div>
              <div><dt>Sample</dt><dd>Aurelia Chronograph</dd></div>
              <div><dt>Best for</dt><dd>Luxury brands & launches</dd></div>
            </dl>
            <a
              className="motion-link"
              href="https://aureliawatch-w8sdsyru.manus.space"
            >
              Open motion website sample <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="section-spine section-spine-light" aria-hidden="true" />
        <div className="contact-orbit" aria-hidden="true"><span /></div>
        <div className="contact-layout">
          <div className="contact-intro">
            <p className="eyebrow eyebrow-light">04 / Contact</p>
            <h2 id="contact-title">Let’s make something people want to keep around.</h2>
            <p>
              Have a considered project, a role, or a collaboration in mind? I’d
              be glad to hear what you are building.
            </p>
          </div>
          <div className="contact-details">
            <a className="contact-link email-link" href={`mailto:${profile.email}`}>
              <span>Email me</span>
              <strong>{profile.email}</strong>
              <ArrowUpRight size={21} aria-hidden="true" />
            </a>
            <button className="copy-email" onClick={copyEmail}>
              {emailCopied ? <Check size={16} /> : <Copy size={16} />}
              {emailCopied ? "Email copied" : "Copy email address"}
            </button>
            <a className="phone-link" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <span>Or call</span>
              <strong>{profile.phone}</strong>
            </a>
            <div className="social-links">
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram profile">
                <Instagram size={19} /> Instagram <ArrowUpRight size={14} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <Linkedin size={19} /> LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>Designed by Hardeep Singh</p>
      </footer>
    </main>
  );
}
