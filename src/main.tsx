import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowDown, Menu, X, Github, Linkedin, Mail, MessageCircle, MapPin, Code2, Database, BrainCircuit, Workflow, Users, Gauge, ChevronLeft } from 'lucide-react';
import './styles.css';

const projects = [
  { slug: 'hbs-uk', index: '01', category: 'HEALTHCARE / DIGITAL TRANSFORMATION', name: 'HBS UK', title: 'Connecting an entire healthcare operation.', summary: 'Led technical delivery of connected web-based business applications, extending an existing onboarding foundation into recruitment, rota, clinician self-service and finance workflows.', tags: ['Enterprise Web Apps', 'JavaScript', 'APIs', 'SQL Server'], graphic: 'HBS', theme: 'blue', challenge: 'Recruitment, rota, operational and finance processes were previously managed through manual workflows and spreadsheets. Clinician onboarding functionality already existed when I joined.', approach: 'Led the technical team in developing the remaining connected business applications on top of the onboarding foundation, translating cross-departmental requirements into integrated workflows and supporting a dedicated clinician-facing application.', outcome: 'Helped move fragmented manual operations into a more connected digital ecosystem, supporting consistency, visibility and clinician self-service.', role: 'Technical Lead & Product Subject Matter Expert', highlights: ['Built upon an existing clinician onboarding foundation', 'Connected recruitment, rota, operations and finance workflows', 'Supported clinician allocation confirmation, timesheets, expenses and remittance-related activities'], stack: 'App36 · JavaScript · SQL Server · Enterprise APIs' },
  { slug: 'lv-insurance', index: '02', category: 'INSURANCE / LEADERSHIP & AUTOMATION', name: 'LV= Insurance', title: 'A decade-long challenge. A new solution.', summary: 'Across the LV= Insurance engagement at Hexaware, progressed from BAU Team Lead to Operational Manager while designing policy automation, developing Python business applications and contributing to AI-assisted proposal assessment.', tags: ['Python', 'Django', 'Automation', 'Leadership'], graphic: 'LV=', theme: 'yellow', challenge: 'Policy Acceptance and Completion had resisted automation through several approaches for more than ten years. The BAU unit also needed reliable managed services, legacy modernisation and better operational tooling.', approach: 'Personally designed a multi-stage automation: VB macros initiated Oracle Forms policy workflows; after documents were generated, macros triggered Python to convert and merge PDFs and apply password encryption. Later led BAU operations and contributed to Python applications and a team-built AI proposal analysis tool.', outcome: 'Designed the approach to a long-standing policy automation challenge and worked with the team on delivery, helping generate additional business for Hexaware. Later developed Python applications to support lifecycle visibility, replace unsupported processing and monitor report operations.', role: 'Team Lead · Operational Manager · SME · Solution Designer', highlights: ['Personally designed Policy Acceptance & Completion automation (2019)', 'Supported the BAU-to-managed-services transition (2020)', 'Developed Python-based Evergreen, commission processing and Oracle Reports monitoring applications', 'Contributed as a team member to AI sales proposal analysis using OpenAI API and Ollama'], stack: 'Oracle Forms & Reports · VB Macros · Python · Django · HTML/CSS · JavaScript · OpenAI API · Ollama' },
  { slug: 'shopko', index: '03', category: 'RETAIL / PERFORMANCE ENGINEERING', name: 'Shopko LLC', title: 'From three hours to five minutes.', summary: 'Led application support and contributed to SQL query rewriting that dramatically accelerated a business-critical batch job required before users could access an application.', tags: ['SQL Optimisation', 'Linux', 'Micro Focus COBOL', 'Ab Initio'], graphic: '05', theme: 'ice', challenge: 'A business-critical batch job took at least 90 minutes and sometimes two to three hours, delaying application availability for users.', approach: 'Working with the team, investigated bottlenecks and rewrote SQL queries within the existing batch-processing workflow to improve execution performance.', outcome: 'Reduced execution time to approximately five minutes — a 94–97% reduction based on the reported previous runtimes.', role: 'Support Team Lead & Software Engineer', highlights: ['90–180 minutes before optimisation', 'Approximately 5 minutes after SQL query rewriting', 'Led support activities and delivered requirement-driven enhancements'], stack: 'Oracle SQL/PLSQL · Linux · Micro Focus COBOL · Ab Initio' },
  { slug: 'premia', index: '04', category: 'INSURANCE / PRODUCT ENGINEERING', name: 'Premia Insurance', title: 'Where the engineering journey began.', summary: 'Product engineering and customer-driven enhancements at 3i InfoTech, including Premia 9-to-10 migration and an in-progress Oracle Forms 11g-to-12c upgrade initiative.', tags: ['Product Engineering', 'Oracle Forms', 'PL/SQL', 'Migration'], graphic: 'P.', theme: 'lavender', challenge: 'An established insurance product required customer-specific enhancements and ongoing platform modernisation.', approach: 'Worked in the development team on customer requirements and the Premia 9-to-10 migration from Oracle Forms 9i to 11g. Moved to the core product team in 2013 to contribute to new features and the 11g-to-12c upgrade initiative.', outcome: 'Built a strong foundation in enterprise product engineering, customer requirements and application migration. The 12c upgrade remained in progress when I left in May 2014.', role: 'Software Engineer · Product Development Team', highlights: ['Customer-driven product enhancements', 'Contributed to Premia 9 → Premia 10 migration', 'Worked on the ongoing Oracle Forms 11g → 12c initiative'], stack: 'Oracle Forms & Reports · PL/SQL · Enterprise Insurance Systems' }
];
const expertise = [
  { icon: Code2, name: 'Full-stack web development', description: 'Building business-focused web applications across HTML, CSS, JavaScript, Python, Django, Flask, APIs and SQL databases.' },
  { icon: Database, name: 'Backend & databases', description: 'Python web services, Django, Flask, SQL Server, Oracle, PL/SQL, data modelling and enterprise integrations.' },
  { icon: Workflow, name: 'Frontend & user experience', description: 'HTML, CSS, JavaScript, responsive interfaces, interactive dashboards and user-centred workflow design.' },
  { icon: BrainCircuit, name: 'AI integration', description: 'Development team contribution to sales proposal analysis using OpenAI API and Ollama.' },
  { icon: Users, name: 'Engineering leadership', description: 'Technical team leadership, Product SME, Scrum Master, operational management and stakeholder engagement.' },
  { icon: Gauge, name: 'Automation & reliability', description: 'Python automation, VB macro orchestration, monitoring dashboards, SQL performance tuning and managed services.' }
];

function CountUp({ to, from = 0, suffix = '', duration = 1.1 }: { to: number, from?: number, suffix?: string, duration?: number }) {
  const [value, setValue] = useState(from); const ref = useRef<HTMLSpanElement>(null); const reduce = useReducedMotion();
  useEffect(() => { if (reduce) { setValue(to); return } let frame = 0; let start = 0; const observer = new IntersectionObserver(entries => { if (!entries[0].isIntersecting) return; observer.disconnect(); const tick = (time: number) => { if (!start) start = time; const t = Math.min(1, (time - start) / (duration * 1000)); setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3)))); if (t < 1) frame = requestAnimationFrame(tick) }; frame = requestAnimationFrame(tick) }, { threshold: .25 }); if (ref.current) observer.observe(ref.current); return () => { observer.disconnect(); cancelAnimationFrame(frame) } }, [to, from, duration, reduce]);
  return <span ref={ref}>{value}{suffix}</span>;
}
function EngineeringArt({ slug, active = true }: { slug: string, active?: boolean }) {
  if (slug === 'hbs-uk') {
    const nodes = [
      { x: 500, y: 62, w: 184, label: 'Recruitment' },
      { x: 180, y: 155, w: 134, label: 'Rota' },
      { x: 820, y: 155, w: 170, label: 'Operations' },
      { x: 245, y: 325, w: 146, label: 'Finance' },
      { x: 755, y: 325, w: 192, label: 'Clinician App' }
    ];
    return <div className="diagram diagram-hbs diagram-hbs-fixed">
      <svg className="hbs-map" viewBox="0 0 1000 430" preserveAspectRatio="xMidYMid meet" role="img" aria-label="HBS UK platform connecting recruitment, rota, operations, finance and clinician applications">
        <g className="hbs-connections">{nodes.map(n => <line key={n.label} x1="500" y1="215" x2={n.x} y2={n.y} />)}</g>
        <circle cx="500" cy="215" r="57" fill="#071f45" />
        <text x="500" y="222" textAnchor="middle" className="hbs-center-label">HBS UK</text>
        {nodes.map((n, i) => <g key={n.label} className="hbs-node-group" style={{ animationDelay: `${i * .3}s` }}>
          <rect x={n.x - n.w / 2} y={n.y - 27} width={n.w} height="54" rx="12" />
          <text x={n.x} y={n.y + 6} textAnchor="middle" className="hbs-node-label">{n.label}</text>
        </g>)}
      </svg>
      <span className="diagram-caption">ONE CONNECTED WORKFORCE PLATFORM</span>
    </div>;
  }
  if (slug === 'lv-insurance') return <div className="diagram diagram-lv"><div className="pipeline">{['VB Macro', 'Oracle Forms', 'Documents', 'VB → Python', 'PDF Output'].map((x, i) => <React.Fragment key={x}><div className="pipeline-stage"><span className="pipeline-index">0{i + 1}</span><strong>{x}</strong><small>{['Initiate workflow', 'Process policies', 'Generate files', 'Convert · merge', 'Password encrypt'][i]}</small></div>{i < 4 && <ArrowRight className="pipeline-arrow" size={21} />}</React.Fragment>)}</div><span className="diagram-caption">POLICY ACCEPTANCE & COMPLETION AUTOMATION</span></div>;
  if (slug === 'shopko') return <div className="diagram diagram-shopko"><div className="bar-label">BEFORE <strong>90–180 min</strong></div><div className="bar-track"><motion.div className="bar-before" initial={false} animate={{ scaleX: active ? 1 : 0 }} transition={{ duration: 1.1 }} style={{ width: '100%', transformOrigin: 'left' }} /></div><div className="bar-label">AFTER <strong>~5 min</strong></div><div className="bar-track"><motion.div className="bar-after" initial={false} animate={{ scaleX: active ? 1 : 0 }} transition={{ duration: 1.1, delay: .25 }} style={{ width: '2.78%', transformOrigin: 'left' }} /></div><div className="bar-result">94–97% <span>less runtime</span></div><span className="diagram-caption">SQL QUERY OPTIMISATION · CRITICAL BATCH</span></div>;
  return <div className="diagram diagram-premia"><div className="migration"><div><strong>9i</strong><small>Premia 9</small></div><ArrowRight /><div><strong>11g</strong><small>Premia 10</small></div><ArrowRight /><div className="migration-progress"><strong>12c</strong><small>In progress at departure</small></div></div><span className="diagram-caption">ORACLE FORMS PRODUCT MODERNISATION</span></div>;
}

function HeroMesh() {
  const reduce = useReducedMotion();

  return (
    <svg
      className="hero-mesh"
      viewBox="0 0 550 440"
      aria-hidden="true"
    >
      {Array.from({ length: 13 }, (_, i) => (
        <motion.path
          key={i}
          d={`M ${-50 + i * 45} 0 Q ${380 - i * 24} ${80 + i * 21} ${60 + i * 35} 440`}
          fill="none"
          stroke={i % 3 === 0 ? "#ffeb3b" : "#9cdaed"}
          strokeWidth="1.4"
          pathLength={1}
          initial={reduce ? false : { opacity: 0, pathOffset: 1 }}
          animate={{ opacity: 0.3, pathOffset: 0 }}
          transition={{
            duration: 1.3,
            delay: i * 0.035,
          }}
        />
      ))}
    </svg>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) { return <div className={className}>{children}</div> }
function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) { const reduce = useReducedMotion(); return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .42, delay }}>{children}</motion.div> }
function ScrollTop() { const loc = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [loc.pathname]); return null }
function Header() { const [open, setOpen] = useState(false); const loc = useLocation(); useEffect(() => setOpen(false), [loc]); return <header className="site-header"><div className="nav-inner container"><Link to="/" className="logo" aria-label="Arun Kumar home">AK<span>↗</span></Link><nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation"><Link to="/#story">The story</Link><Link to="/#work">Selected work</Link><Link to="/#impact">Impact</Link><Link to="/#expertise">Expertise</Link><a href="https://www.linkedin.com/in/arun-kumar-maruthai-veeran-7a39711a/" target="_blank" rel="noreferrer" className="nav-contact">Let's connect <ArrowUpRight size={15} /></a></nav><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button></div></header> }
function Hero() { return <section className="hero" id="top"><div className="hero-grid container"><div className="hero-copy"><Reveal><div className="eyebrow light"><span className="status-dot" /> FULL-STACK WEB DEVELOPMENT · TECHNICAL LEAD · UK BASED</div></Reveal><Reveal delay={.1}><h1>BUILDING WEB<br /><span>APPLICATIONS.</span><br />ENGINEERING<br /><i>IMPACT.</i></h1></Reveal><Reveal delay={.2}><p>I'm <strong>Arun Kumar M.</strong> I'm a technical lead and software engineer focused on full-stack web development. I build business-focused applications across frontend experiences, backend workflows and databases, drawing on 15+ years in enterprise engineering.</p></Reveal><Reveal className="hero-actions" delay={.3}><Link className="button button-primary" to="/#work">Explore my work <ArrowUpRight size={18} /></Link><Link className="button button-outline" to="/#story">Discover my journey <ArrowDown size={18} /></Link></Reveal></div><motion.div className="hero-photo" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: .2 }}><div className="portrait-halo" /><HeroMesh /><img src="/images/arun-portrait.webp" alt="Professional portrait of Arun Kumar M" /><div className="photo-stamp"><span aria-label="15 plus years"><CountUp to={15} suffix="+" /></span><small>YEARS OF<br />ENGINEERING</small></div></motion.div></div><div className="hero-bottom container"><span>BOURNEMOUTH · UNITED KINGDOM</span><span>SCROLL TO EXPLORE ↓</span></div></section> }
function Intro() { return <section id="story" className="section intro"><div className="container intro-grid"><Reveal><div className="eyebrow">02 / THE JOURNEY</div><h2 className="display">BUILT ON<br />CURIOSITY.<br /><em>DRIVEN BY</em><br />IMPACT.</h2></Reveal><Reveal className="intro-side"><p className="large-copy">From Oracle insurance products to Python web applications and connected healthcare platforms, my journey has evolved toward building useful, end-to-end digital experiences.</p><p>I combine frontend and backend application development with enterprise databases, hands-on problem-solving, product understanding and technical leadership. Modern full-stack web engineering is where I want to keep growing.</p><div className="intro-quote">“I enjoy building the complete experience — from the interface people use to the services and data behind it.”</div></Reveal></div><div className="container career"><motion.div className="career-progress" aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: .85 }} style={{ transformOrigin: "top" }} /><Reveal><div className="career-item"><span>2011 — 2014</span><strong>3i InfoTech</strong><p>Insurance product engineering · Premia platform migrations</p></div></Reveal><Reveal><div className="career-item"><span>2014 — 2017</span><strong>HCL Technologies</strong><p>Retail systems · Team leadership · SQL performance engineering</p></div></Reveal><Reveal><div className="career-item"><span>2017 — PRESENT</span><strong>Hexaware Technologies</strong><p>LV= Insurance and HBS UK · Operations, technical leadership, automation and AI integration</p></div></Reveal><div className="technology-eras">ORACLE FORMS <ArrowRight size={14} /> SQL OPTIMISATION <ArrowRight size={14} /> PYTHON / DJANGO <ArrowRight size={14} /> AI INTEGRATION</div></div></section> }
function Work() {
  const [active, setActive] = useState(0);
  return <section className="section work" id="work"><div className="container"><Reveal><div className="eyebrow lemon">03 / SELECTED WORK</div><div className="section-heading"><h2 className="display">WORK THAT<br /><em>MATTERS.</em></h2><p>Explore four engineering chapters. Select a column to reveal its story.</p></div></Reveal>
    <div className="project-accordion" aria-label="Selected projects">
      {projects.map((p, i) => {
        const expanded = active === i; return <article key={p.slug} className={'project-panel ' + p.theme + (expanded ? ' is-active' : '')}>
          <button type="button" className="project-panel-trigger" aria-expanded={expanded} aria-controls={'project-detail-' + p.slug} onClick={() => setActive(i)}>
            <span className="project-panel-number">{p.index}</span><span className="project-panel-name">{p.name}</span><span className="project-panel-indicator" aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
           <div
              id={'project-detail-' + p.slug}
              className="project-panel-content"
              ref={(element) => {
                if (element) {
                  element.inert = !expanded;

                }
              }}
              aria-hidden={!expanded}
            >
            <div className="project-panel-copy"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p>{p.summary}</p><div className="pills">{p.tags.map(t => <span key={t}>{t}</span>)}</div><Link className="project-panel-link" to={'/work/' + p.slug}>Explore case study <ArrowUpRight size={18} /></Link></div>
            <div className="project-panel-visual" aria-hidden="true"><EngineeringArt slug={p.slug} active={expanded} /></div>
          </div></article>
      })}
    </div><p className="accordion-hint">Select HBS UK, LV= Insurance, Shopko or Premia to switch projects.</p>
  </div></section>
}
function Impact() { return <section className="section impact" id="impact"><div className="container"><Reveal><div className="eyebrow">04 / ENGINEERING IMPACT</div><h2 className="display">THE NUMBERS<br /><em>TELL A STORY.</em></h2></Reveal><div className="impact-grid"><Reveal className="impact-tile"><span className="impact-index">01 / PERFORMANCE</span><strong><CountUp from={180} to={5} /><span>min</span></strong><h3>From 90–180 minutes.</h3><p>Shopko: reduced a critical batch runtime through SQL query rewriting — approximately 94–97% faster.</p></Reveal><Reveal className="impact-tile"><span className="impact-index">02 / AUTOMATION</span><strong><CountUp to={10} /><span>+ years</span></strong><h3>A long-standing challenge solved.</h3><p>LV=: personally designed Policy Acceptance and Completion automation using Oracle Forms, VB macros and Python.</p></Reveal><Reveal className="impact-tile"><span className="impact-index">03 / EXPERIENCE</span><strong><CountUp to={15} /><span>+ years</span></strong><h3>Across enterprise technology.</h3><p>Engineering and leadership experience spanning insurance, retail and healthcare.</p></Reveal></div></div></section> }
function Expertise() { return <section className="section expertise" id="expertise"><div className="container"><Reveal><div className="eyebrow">05 / THE TOOLKIT</div><div className="section-heading"><h2 className="display">DEPTH MEETS<br /><em>VERSATILITY.</em></h2><p>From responsive interfaces to Python backends, SQL databases and AI integrations — a practical full-stack toolkit backed by enterprise experience.</p></div></Reveal><div className="expertise-grid">{expertise.map(({ icon: Icon, name, description }, i) => <Reveal className="expertise-card" key={name} delay={i * .04}><span className="skill-number">0{i + 1}</span><Icon size={27} strokeWidth={1.5} /><h3>{name}</h3><p>{description}</p></Reveal>)}</div></div></section> }
function Contact() { return <section className="section contact" id="contact"><div className="container"><Reveal><div className="eyebrow lemon">06 / THE NEXT CHAPTER</div><div className="v10-contact-layout"><div className="v10-contact-copy"><h2 className="display">LET'S BUILD<br /><em>SOMETHING</em><br />MEANINGFUL.</h2><p>I’m interested in opportunities to build thoughtful full-stack web applications, modernise enterprise systems and collaborate with engineering teams. Let’s talk about what we can build together.</p></div><div className="v10-contact-links" aria-label="Professional contact options"><a className="v10-contact-button" href="https://www.linkedin.com/in/arun-kumar-maruthai-veeran-7a39711a/" target="_blank" rel="noopener noreferrer"><Linkedin size={21} /><span>Connect on LinkedIn</span><ArrowUpRight size={19} /></a><a className="v10-contact-button" href="mailto:shyaru1@gmail.com"><Mail size={21} /><span>Send an Email</span><ArrowUpRight size={19} /></a><a className="v10-contact-button" href="https://github.com/orgs/ArunTheCreator/repositories" target="_blank" rel="noopener noreferrer"><Github size={21} /><span>Explore GitHub</span><ArrowUpRight size={19} /></a><a className="v10-contact-button" href="https://wa.me/447767935595" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp using my UK professional number"><MessageCircle size={21} /><span>Chat on WhatsApp</span><ArrowUpRight size={19} /></a><div className="v10-contact-button v10-contact-location" aria-label="Location: Bournemouth, United Kingdom"><MapPin size={21} /><span>Bournemouth, UK</span></div></div></div></Reveal><footer><span>© {new Date().getFullYear()} Arun Kumar M.</span><span>Designed with clarity. Built with purpose.</span><a href="#top">Back to top ↑</a></footer></div></section> }
const chapters = [
  { id: 'top', title: 'The Introduction', component: Hero },
  { id: 'story', title: 'The Journey', component: Intro },
  { id: 'work', title: 'Selected Work', component: Work },
  { id: 'impact', title: 'Engineering Impact', component: Impact },
  { id: 'expertise', title: 'The Toolkit', component: Expertise },
  { id: 'contact', title: "Let's Connect", component: Contact }
];
function Home() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const initial = Math.max(0, chapters.findIndex(c => c.id === location.hash.slice(1)));
  const [active, setActive] = useState(initial);
  const [direction, setDirection] = useState(1);
  const activeRef = useRef(active);
  const lockRef = useRef(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<number | null>(null);
  const change = (next: number) => {
    if (lockRef.current || next < 0 || next >= chapters.length || next === activeRef.current) return;
    setDirection(next > activeRef.current ? 1 : -1);
    activeRef.current = next;
    setActive(next);
    lockRef.current = true;
    window.history.replaceState(null, '', '#' + chapters[next].id);
    window.setTimeout(() => { lockRef.current = false }, reduce ? 60 : 640);
  };
  useEffect(() => {
    const next = chapters.findIndex(c => c.id === location.hash.slice(1));
    if (next >= 0 && next !== activeRef.current) { lockRef.current = false; change(next) }
  }, [location.hash]);
  useEffect(() => {
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8) return;
      const area = contentRef.current;
      if (area) {
        const canScroll = area.scrollHeight > area.clientHeight + 3;
        const atBottom = area.scrollTop + area.clientHeight >= area.scrollHeight - 3;
        const atTop = area.scrollTop <= 3;
        if (canScroll && ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop))) return;
      }
      event.preventDefault();
      change(activeRef.current + (event.deltaY > 0 ? 1 : -1));
    };
    const key = (event: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement)?.tagName)) return;
      if (event.key === 'ArrowDown' || event.key === 'PageDown') { event.preventDefault(); change(activeRef.current + 1) }
      if (event.key === 'ArrowUp' || event.key === 'PageUp') { event.preventDefault(); change(activeRef.current - 1) }
      if (event.key === 'Home') { event.preventDefault(); change(0) }
      if (event.key === 'End') { event.preventDefault(); change(chapters.length - 1) }
    };
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key) };
  }, [reduce]);
  useEffect(() => { if (contentRef.current) contentRef.current.scrollTop = 0 }, [active]);
  const Current = chapters[active].component;
  return <main className="chapter-experience" aria-label="Portfolio chapters">
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div key={chapters[active].id} className="chapter-scene" custom={direction}
        initial={reduce ? false : { opacity: 0, y: direction * 65, scale: .985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -direction * 55, scale: .985 }}
        transition={{ duration: reduce ? .01 : .3, ease: [.22, 1, .36, 1] }}>
        <div className="chapter-content" ref={contentRef} onTouchStart={e => { touchRef.current = e.touches[0].clientY }} onTouchMove={e => { if (touchRef.current !== null && contentRef.current && contentRef.current.scrollHeight <= contentRef.current.clientHeight + 3) { const delta = e.touches[0].clientY - touchRef.current; contentRef.current.style.transform = `translateY(${Math.max(-18, Math.min(18, delta * .12))}px)` } }} onTouchCancel={() => { if (contentRef.current) contentRef.current.style.transform = ''; touchRef.current = null }} onTouchEnd={e => {
          if (contentRef.current) contentRef.current.style.transform = '';
          if (touchRef.current === null) return;
          const delta = touchRef.current - e.changedTouches[0].clientY; touchRef.current = null;
          if (Math.abs(delta) < 75) return;
          const area = contentRef.current;
          if (area && area.scrollHeight > area.clientHeight + 3 && ((delta > 0 && area.scrollTop + area.clientHeight < area.scrollHeight - 3) || (delta < 0 && area.scrollTop > 3))) return;
          change(activeRef.current + (delta > 0 ? 1 : -1));
        }}><Current /></div>
      </motion.div>
    </AnimatePresence>
    <aside className={"chapter-rail " + (["story", "impact", "expertise"].includes(chapters[active].id) ? "chapter-rail-light" : "chapter-rail-dark")} aria-label="Chapter navigation"><div className="chapter-progress-track"><div className="chapter-progress-fill" style={{ transform: `scaleY(${(active + 1) / chapters.length})` }} /></div>
      <span className="chapter-count">{String(active + 1).padStart(2, '0')} / 06</span>
      {chapters.map((c, i) => <button key={c.id} className={'chapter-dot ' + (i === active ? 'selected' : '')} onClick={() => { lockRef.current = false; change(i) }} aria-label={'Go to ' + c.title} aria-current={i === active ? 'step' : undefined} title={c.title}><span /></button>)}
      <span className="chapter-current">{chapters[active].title}</span>
    </aside>
    <div className="chapter-controls"><button onClick={() => change(active - 1)} disabled={active === 0} aria-label="Previous chapter">↑</button><span>{chapters[active].title}</span><button onClick={() => change(active + 1)} disabled={active === chapters.length - 1} aria-label="Next chapter">↓</button></div>
  </main>;
}
function CaseStudy() {
  const loc = useLocation();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });
  const [expandedApp, setExpandedApp] = useState(0);
  const p = projects.find(item => loc.pathname.endsWith(item.slug));
  if (!p) return <div className="not-found container"><h1>Case study not found</h1><Link to="/">Back home</Link></div>;
  const hbs = p.slug === 'hbs-uk';
  const lv = p.slug === 'lv-insurance';
  const shopko = p.slug === 'shopko';
  const premia = p.slug === 'premia';
  const lvApps = [{ title: 'Evergreen', subtitle: 'Software lifecycle monitoring', tech: 'Django · Python · HTML · CSS · JavaScript', detail: 'A server-state web application for visibility into software status, supported versions and end-of-life dates. This is the clearest example of hands-on web development within the engagement.' }, { title: 'Commission Statement Processing', subtitle: 'Replacing an unsupported legacy application', tech: 'Python · Business process automation', detail: 'Developed a Python-based replacement for a Microsoft Access 2003 weekly commission statement process that was no longer supported during the Windows 7 to Windows 11 migration.' }, { title: 'Oracle Reports Monitoring', subtitle: 'Making reporting issues visible', tech: 'Python · Oracle Reports · Operational dashboard', detail: 'Developed a monitoring dashboard that collects Oracle Reports server showjobs data and helps identify missing or unexpectedly delayed report runs.' }];
  const lvMilestones = [{ date: 'Dec 2017', title: 'Team Lead', detail: 'Joined the LV= Insurance engagement through Hexaware in Chennai, leading business-as-usual application support.' }, { date: 'Jun 2018', title: 'UK knowledge transfer', detail: 'Visited the UK for business meetings and knowledge transfer, alongside growing development leadership responsibilities.' }, { date: 'Oct 2019', title: 'Policy automation design', detail: 'During a UK visit, personally designed an approach to Policy Acceptance and Completion automation, a long-standing challenge. Worked with the team on implementation.' }, { date: 'Mar 2020', title: 'Managed-services transition', detail: 'Supported a six-month UK transition and application handover, becoming Operational Manager and subject matter expert. Continued BAU leadership and Scrum coordination through June 2022.' }, { date: 'Jun 2022', title: 'UK operational leadership', detail: 'Returned to the UK as Operational Manager, continuing application delivery, support and improvements.' }, { date: '2025–Mar 2026', title: 'Python business applications', detail: 'Developed Evergreen, commission statement processing and Oracle Reports monitoring solutions.' }];
  const shopkoResponsibilities = [
    { title: 'Support team leadership', body: 'Led application support activities for Shopko retail systems, coordinating issue resolution and service continuity.' },
    { title: 'Requirements-driven development', body: 'Delivered application enhancements based on business requirements alongside BAU responsibilities.' },
    { title: 'Performance engineering', body: 'Investigated a critical startup batch bottleneck and rewrote SQL queries within the existing processing workflow.' },
    { title: 'Cross-technology support', body: 'Worked across Oracle, Linux, Micro Focus COBOL and Ab Initio in a complex retail application environment.' }
  ];
  const premiaPhases = [
    { date: '2011–2013', title: 'Customer-specific product development', body: 'Developed enhancements and features for customers using the Premia insurance product.' },
    { date: 'Premia 9 → 10', title: 'Product and platform migration', body: 'Contributed to the Premia version migration, including Oracle Forms 9i to 11g.' },
    { date: '2013–May 2014', title: 'Core product team', body: 'Joined the core product team, contributing to product features and the Oracle Forms 11g to 12c upgrade initiative.' }
  ];
  const areas = [
    { title: 'Project configuration', body: 'Projects, modalities, role requirements and revenue configurations.' },
    { title: 'Recruitment & sourcing', body: 'Resource requests, clinician submissions and agency coordination.' },
    { title: 'Rota & booking', body: 'Booking generation, clinician assignments, changes and confirmations.' },
    { title: 'Timesheets & outcomes', body: 'Outcome capture, coding, submission and approval workflows.' },
    { title: 'Finance & remittance', body: 'Reporting, payment calculations, expenses and finance extracts.' },
    { title: 'Clinician experience', body: 'Project visibility, allocations, timesheets, earnings and expenses.' }
  ];
  return <main className="case-study case-study-v6">
    <motion.div className="reading-progress" style={{ scaleX: smoothProgress, transformOrigin: "left", width: "100%" }} aria-hidden="true" />
    <div className="container">
      <Link to="/#work" className="back-link"><ChevronLeft size={17} /> All projects</Link>
      <header className="case-header">
        <div className="eyebrow lemon">{p.index} / {p.category}</div>
        <h1>{hbs ? 'From disconnected processes to a connected healthcare platform.' : p.title}</h1>
        <p>{p.summary}</p>
        <div className="case-header-meta"><span>{p.role}</span><span>{p.name}</span></div>
      </header>
      <div className={'case-visual ' + p.theme}><EngineeringArt slug={p.slug} /><div className="case-visual-caption">{p.name} / CONCEPTUAL ENGINEERING VISUAL</div></div>
      <nav className="case-anchor-nav" aria-label="On this case study">
        <a href="#case-context">Context</a>{lv && <a href="#lv-journey">Journey</a>}{premia && <a href="#premia-journey">Migration</a>}{shopko && <a href="#shopko-performance">Performance</a>}<a href="#case-approach">Approach</a>{lv && <a href="#lv-applications">Python apps</a>}{lv && <a href="#lv-ai">AI</a>}<a href="#case-contributions">Contributions</a><a href="#case-outcomes">Outcomes</a>
      </nav>
      <div className="case-process" aria-label="Case study process"><span>01 · Business challenge</span><ArrowRight size={17} /><span>02 · Engineering approach</span><ArrowRight size={17} /><span>03 · Business outcome</span></div>
      <div className="case-details">
        <aside className="case-sticky">
          <span>CLIENT / PRODUCT</span><strong>{p.name}</strong>{(lv || shopko) && <><span>EMPLOYER</span><strong>{shopko ? 'HCL Technologies' : 'Hexaware Technologies'}</strong><span>ENGAGEMENT</span><p>{shopko ? 'June 2014 – December 2017 · Shopko retail client' : 'December 2017 onward · Multiple responsibilities over time'}</p></>}
          {premia && <><span>EMPLOYER</span><strong>3i InfoTech</strong><span>PERIOD</span><p>March 2011 – May 2014</p></>}
          <span>MY ROLE</span><strong>{p.role}</strong>
          <span>TECHNOLOGIES</span><p>{p.stack}</p>
          <span>CASE STUDY</span><p>{hbs ? 'An integrated workforce platform built collaboratively on an existing onboarding foundation.' : lv ? 'An evolving client engagement spanning operational leadership, automation, Python applications and team-based AI integration.' : 'Enterprise engineering and leadership.'}</p>
        </aside>
        <article>
          <section id="case-context"><div className="eyebrow">01 / BUSINESS CONTEXT</div><h2>The challenge behind the work.</h2><p>{p.challenge}</p>
            {shopko && <p>Shopko LLC was the retail client while HCL Technologies was my employer. My work combined team leadership, application support, requirements-based development and a targeted performance improvement.</p>}
            {premia && <p>Premia was the insurance software product I worked on at 3i InfoTech. The work spanned customer-specific enhancements, migration to Premia 10 and a later core-product modernisation initiative.</p>}
            {lv && <p>LV= Insurance was the client; Hexaware Technologies was my employer throughout this engagement. The case study combines distinct responsibilities and initiatives over time rather than describing one single application.</p>}
            {hbs && <p>When I joined, clinician onboarding was already in place. The next challenge was connecting the wider operational journey, from staffing requirements and booking through to timesheets, financial processing and clinician self-service.</p>}
          </section>
          {lv && <section id="lv-journey"><div className="eyebrow">CAREER PROGRESSION</div><h2>From team leadership to hands-on application engineering.</h2><div className="lv-timeline v11-progress-timeline">{lvMilestones.map((m, i) => <ScrollReveal className="lv-milestone" key={m.date}><div className="lv-milestone-date">{m.date}</div><div className="lv-milestone-body"><span>0{i + 1}</span><h3>{m.title}</h3><p>{m.detail}</p></div></ScrollReveal>)}</div></section>}
          {premia && <section id="premia-journey"><div className="eyebrow">PRODUCT ENGINEERING JOURNEY</div><h2>From customer features to core product modernisation.</h2><div className="v8-premia-timeline v11-progress-timeline">{premiaPhases.map((phase, i) => <ScrollReveal className="v8-premia-phase" key={phase.title}><span>0{i + 1} / {phase.date}</span><h3>{phase.title}</h3><p>{phase.body}</p>{i === 2 && <strong className="v8-inprogress">IN PROGRESS WHEN I LEFT</strong>}</ScrollReveal>)}</div><div className="v8-note">The Oracle Forms 11g → 12c upgrade was underway when I left 3i InfoTech in May 2014. It is not represented as a completed delivery.</div></section>}
          {shopko && <section id="shopko-performance"><div className="eyebrow">VERIFIED PERFORMANCE HIGHLIGHT</div><h2>Reducing a critical startup batch from hours to minutes.</h2><p>Application users depended on a batch job that previously took 90–180 minutes. SQL query rewrites reduced its runtime to approximately five minutes, improving the time needed before the application was available.</p><div className="v8-benchmark"><div className="v8-benchmark-row"><div><span>BEFORE</span><strong>90–180 min</strong></div><div className="v8-benchmark-track"><motion.div className="v8-before-fill" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .45 }} transition={{ duration: 1.1 }} /></div></div><div className="v8-benchmark-row"><div><span>AFTER</span><strong>~5 min</strong></div><div className="v8-benchmark-track"><motion.div className="v8-after-fill" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .45 }} transition={{ duration: 1.1, delay: .2 }} /></div></div><div className="v8-benchmark-callout"><strong>~94–97%</strong><span>reduction in execution time, depending on the original runtime</span></div></div><p className="v8-footnote">The chart uses the 180-minute worst-case baseline for the visual bar widths. The range reflects both the 90-minute and 180-minute starting points.</p></section>}
          <section id="case-approach"><div className="eyebrow">02 / TECHNICAL APPROACH</div><h2>{shopko ? 'Optimising the existing batch workflow.' : premia ? 'Evolving an established insurance product.' : 'Building a connected system.'}</h2><p>{p.approach}</p>
            {lv && <div className="lv-process-detail"><h3>Policy Acceptance &amp; Completion automation</h3><p>The VB macro initiates the policy workflow in Oracle Forms. After the system generates the policy documents, a macro starts Python-based document processing to convert and merge PDFs and apply password encryption. I designed the approach and worked with the team on its delivery.</p><div className="lv-process-note">A conceptual workflow only; no client system screenshots or internal configuration are exposed.</div></div>}
            {hbs && <div className="case-architecture"><div className="architecture-title">Illustrative application architecture <span>Conceptual · not a production infrastructure diagram</span></div><div className="architecture-layer">ADMIN APPLICATION <small>Project setup · Recruitment · Rota · Finance · Reporting</small></div><div className="architecture-flow">↓ &nbsp; Shared application workflows and APIs &nbsp; ↓</div><div className="architecture-layer">CLINICIAN & AGENCY APPLICATIONS <small>Allocations · Timesheets · Expenses · Sourcing</small></div><div className="architecture-flow">↓ &nbsp; Application services &nbsp; ↓</div><div className="architecture-layer architecture-data">SQL SERVER <small>Projects · Bookings · Timesheets · Finance data</small></div></div>}
          </section>
          {shopko && <section id="shopko-responsibilities"><div className="eyebrow">BROADER RESPONSIBILITIES</div><h2>More than one optimisation.</h2><p>The batch improvement was a key technical achievement within a wider support and development role.</p><div className="case-capability-grid">{shopkoResponsibilities.map((item, i) => <ScrollReveal className="case-capability" key={item.title}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.body}</p></ScrollReveal>)}</div></section>}
          {premia && <section id="premia-platform"><div className="eyebrow">MIGRATION CONTEXT</div><h2>Three stages, two different delivery states.</h2><div className="v8-migration-detail"><div><span>01 / START</span><strong>Oracle Forms 9i</strong><small>Premia 9</small></div><ArrowRight /><div><span>02 / MIGRATION</span><strong>Oracle Forms 11g</strong><small>Premia 10</small></div><ArrowRight /><div className="v8-progress-stage"><span>03 / UNDERWAY</span><strong>Oracle Forms 12c</strong><small>Upgrade in progress at departure</small></div></div><p>This visual represents the product engineering work I contributed to; it does not imply that I individually owned the entire migration.</p></section>}
          {hbs && <section id="case-capabilities"><div className="eyebrow">PLATFORM CAPABILITIES</div><h2>One connected operating journey.</h2><div className="case-capability-grid">{areas.map((area, i) => <ScrollReveal className="case-capability" key={area.title}><span>0{i + 1}</span><h3>{area.title}</h3><p>{area.body}</p></ScrollReveal>)}</div></section>}
          {lv && <section id="lv-applications"><div className="eyebrow">HANDS-ON DEVELOPMENT</div><h2>Three Python applications. Three business problems.</h2><p>These were conventional Python business applications, not AI products. Evergreen was developed as a Django web application; the other applications are described without assigning an unconfirmed web framework.</p><div className="lv-app-accordion">{lvApps.map((app, i) => <div className={'lv-app-item ' + (expandedApp === i ? 'is-open' : '')} key={app.title}><button type="button" aria-expanded={expandedApp === i} aria-controls={'lv-app-panel-' + i} onClick={() => setExpandedApp(expandedApp === i ? -1 : i)}><span className="lv-app-number">0{i + 1}</span><span className="lv-app-heading"><strong>{app.title}</strong><small>{app.subtitle}</small></span><span aria-hidden="true">{expandedApp === i ? '−' : '+'}</span></button>{expandedApp === i && <div id={'lv-app-panel-' + i} className="lv-app-content"><p>{app.detail}</p><div className="lv-app-tech">{app.tech}</div></div>}</div>)}</div></section>}
          {lv && <section id="lv-ai"><div className="eyebrow">AI INTEGRATION / TEAM CONTRIBUTION</div><h2>AI-assisted proposal assessment.</h2><p>As a member of the development team, I contributed to a tool using OpenAI API and Ollama to assess sales proposals, identify weaknesses and generate assessment reports. This work is distinct from the three conventional Python applications above.</p><div className="lv-ai-flow"><span>Sales proposal</span><ArrowRight size={17} /><span>OpenAI API / Ollama</span><ArrowRight size={17} /><span>Assessment report</span></div><p className="lv-disclaimer">Team contribution — not presented as sole architecture or delivery ownership.</p></section>}
          <section id="case-contributions"><div className="eyebrow">03 / MY CONTRIBUTION</div><h2>What I helped deliver.</h2><p>{hbs ? 'As Technical Lead and Product SME, I led the technical team through implementation and integration work, translating operational requirements into application workflows. This was a collaborative programme involving multiple teams and leaders.' : 'My contributions across delivery, engineering and operational responsibilities included:'}</p><ul>{p.highlights.map(item => <li key={item}>{item}</li>)}</ul></section>
          <section id="case-outcomes"><div className="eyebrow">04 / OUTCOMES</div><h2>What changed.</h2><p>{p.outcome}</p>{shopko && <div className="case-outcome-note"><strong>Measured result, carefully stated.</strong><p>The batch execution improvement is supported by the reported before/after timings. No additional availability percentages or cost savings are assumed.</p></div>}{premia && <div className="case-outcome-note"><strong>Delivery status matters.</strong><p>The Premia 9-to-10 migration is described as work contributed to; the 12c upgrade remained in progress at departure.</p></div>}{hbs && <div className="case-outcome-note"><strong>Impact without invented metrics.</strong><p>This programme supported more connected processes and visibility across workforce operations. Quantitative impact figures can be added once validated and approved for public use.</p></div>}</section>
        </article>
      </div>
      <div className="case-next"><span>CONTINUE EXPLORING</span><Link to={'/work/' + projects[(projects.indexOf(p) + 1) % projects.length].slug}>{projects[(projects.indexOf(p) + 1) % projects.length].name}<ArrowRight /></Link></div>
    </div>
  </main>
}
function App() { return <BrowserRouter><ScrollTop /><Header /><Routes><Route path="/" element={<Home />} /><Route path="/work/:slug" element={<CaseStudy />} /></Routes></BrowserRouter> }

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
