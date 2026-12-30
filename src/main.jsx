import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Linkedin, Mail, Menu, X, Code2, Layers3, Sparkles, ExternalLink, GraduationCap, BriefcaseBusiness, ChevronRight, Terminal, Download, MapPin, CheckCircle2 } from 'lucide-react';
import { profile, projects, skills, experience, certifications } from './data';
import './styles.css';

const fadeUp = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } };

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']];
  return <header className="topbar"><a className="brand" href="#home" aria-label="Go to home"><span className="brand-mark">S</span><span>Chandini<span className="brand-dot">.</span></span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href={profile.resume} download><Download size={15} /> Resume</a></nav>
  </header>;
}

function ProjectCard({ project, index }) {
  return <motion.article className={`project-card accent-${project.accent}`} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }} transition={{ delay: index * .06 }}>
    <div className="project-top"><div className="project-mark">{project.mark}</div><span className="project-category">{project.category}</span></div>
    <div className="project-copy"><div className="project-title-row"><h3>{project.name}</h3><span className="status"><i />{project.status}</span></div><p>{project.description}</p><p className="project-details">{project.details}</p></div>
    <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    <div className="project-actions">{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={15} /></a> : <span className="muted-action">{project.status === 'Update details' ? 'Details to be updated' : 'Preview coming soon'}</span>}{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">Source code <Code2 size={15} /></a> : <span className="muted-action">Repository not linked</span>}</div>
  </motion.article>;
}

function App() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'AI / ML'];
  const filteredProjects = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter]);
  const emailAddress = profile.email?.trim();
  const emailReady = Boolean(emailAddress);
  const emailHref = emailReady
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`
    : undefined;
  const githubReady = profile.github && !profile.github.includes('https://github.com/SChandini31');
  const linkedinReady = profile.linkedin && !profile.linkedin.includes('https://www.linkedin.com/in/s-chandini-93395b2b8/');

  return <><Header /><main>
    <section className="hero section-wrap" id="home"><div className="hero-grid"><div className="hero-content">
      <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><span className="pulse" /> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</motion.div>
      <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: .12 } }}>HELLO, I'M {profile.fullName.toUpperCase()}</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0, transition: { delay: .18, duration: .7 } }}>Building practical<br /><span className="gradient-text">solutions through code.</span></motion.h1>
      <motion.p className="hero-description" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: .28 } }}>{profile.intro}</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: .4 } }}><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-secondary" href="#contact">Get in touch <ArrowRight size={16} /></a></motion.div>
      <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: .5 } }}><span><MapPin size={14} />{profile.location}</span><span><GraduationCap size={15} />{profile.university}</span></motion.div>
    </div><motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1, transition: { delay: .2, duration: .8 } }}>
        <div className="orb orb-one" /><div className="orb orb-two" /><div className="visual-grid" />
        <div className="code-window"><div className="window-bar"><span /><span /><span /><small>developer.js</small></div><div className="code-lines"><div><b>const</b> developer = {'{'}</div><div className="indent"><em>name</em>: <strong>'Chandini'</strong>,</div><div className="indent"><em>focus</em>: <strong>'Full-stack development'</strong>,</div><div className="indent"><em>learning</em>: [</div><div className="indent2"><strong>'Java & DSA'</strong>,</div><div className="indent2"><strong>'System design'</strong>,</div><div className="indent2"><strong>'Building better products'</strong></div><div className="indent">],</div><div className="indent"><em>mindset</em>: <strong>'Keep building'</strong></div><div>{'}'};</div><div className="code-cursor">▍</div></div><div className="window-footer"><span><i /> Available for opportunities</span><span>01 / 06</span></div></div>
        <div className="floating-chip chip-a"><Code2 size={16} /> Clean code</div><div className="floating-chip chip-b"><Sparkles size={16} /> Curious mind</div>
      </motion.div></div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a></section>

    <section className="about section-wrap section-pad" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature.\nBuilder by choice." note="I like understanding how things work, breaking problems down and building software that makes everyday tasks a little easier." /><div className="about-grid"><div className="about-card"><div className="about-icon"><GraduationCap /></div><span className="eyebrow">EDUCATION</span><h3>{profile.education}</h3><p>{profile.university}</p><span className="small-note">Expected graduation · {profile.graduation}</span></div><div className="about-text"><p>My interests sit at the intersection of <strong>software engineering, full-stack development and practical problem-solving.</strong> I enjoy working across the stack—from shaping a user interface to connecting APIs and data.</p><p>Right now, I’m focused on becoming a stronger engineer: improving my Java and DSA fundamentals, building reliable applications, and learning to write code I can explain and maintain.</p><div className="about-highlights"><div><strong>4
    </strong><span>Projects to explore</span></div><div><strong>2</strong><span>Internship experiences</span></div><div><strong>2027</strong><span>Graduating</span></div></div></div></div></section>

    <section className="skills section-wrap section-pad" id="skills"><SectionHeading eyebrow="MY TOOLKIT" title="Technologies I work with." note="A growing toolkit. I value strong fundamentals just as much as learning new frameworks." /><div className="skills-grid">{skills.map((group, i) => <motion.div className="skill-group" key={group.group} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="skill-group-head"><span className="skill-number">0{i + 1}</span><h3>{group.group}</h3></div><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}</div></section>

    <section className="projects section-wrap section-pad" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Things I've been building." note="A mix of full-stack applications and data-focused work. Open a live preview where one is available; repository links will be added as projects are published." /><div className="project-toolbar"><p><span className="project-count">0{filteredProjects.length}</span> PROJECTS</p><div className="filters" role="group" aria-label="Filter projects">{categories.map(c => <button key={c} className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>{c}</button>)}</div></div><div className="projects-grid"><AnimatePresence mode="popLayout">{filteredProjects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}</AnimatePresence></div></section>

    <section className="experience section-wrap section-pad" id="experience"><SectionHeading eyebrow="WHERE I'VE LEARNED" title="Experience & learning." note="Experiences that have helped me connect classroom concepts with real engineering work." /><div className="timeline">{experience.map((item, i) => <motion.div className="timeline-item" key={item.company} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="timeline-content"><div className="timeline-top"><div><h3>{item.role}</h3><p>{item.company}</p></div><span>{item.period}</span></div><p className="timeline-note">{item.note}</p></div></motion.div>)}</div><div className="cert-block"><div className="cert-title"><span className="eyebrow">CONTINUOUS LEARNING</span><h3>Certifications & courses</h3></div><div className="cert-list">{certifications.map(c => <div key={c}><CheckCircle2 size={16} />{c}</div>)}</div></div></section>

    <section className="contact section-wrap section-pad" id="contact"><div className="contact-panel"><div className="contact-glow" /><div className="contact-content"><span className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</span><h2>Let's build<br /><span className="gradient-text">something meaningful.</span></h2><p>I’m interested in software engineering opportunities, collaborative projects and conversations about building useful products.</p><div className="contact-actions">{emailReady ? <a className="button button-primary" href={emailHref} target="_blank" rel="noreferrer">Say hello <Mail size={16} /></a> : <span className="setup-note" aria-label="Email unavailable"><Mail size={16} /></span>}{linkedinReady && <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Linkedin size={16} /></a>}<div className="social-links">{githubReady && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>}</div></div></div><div className="contact-decoration"><div className="deco-ring ring-1" /><div className="deco-ring ring-2" /><div className="deco-center"><Terminal size={42} /><span>LET'S<br />CONNECT</span></div></div></div></section>
  </main><footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S</span><span>Chandini<span className="brand-dot">.</span></span></a><p>Designed & built with care. © {new Date().getFullYear()} {profile.fullName}</p><a href="#home" className="back-top">BACK TO TOP <ChevronRight size={14} /></a></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
