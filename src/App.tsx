import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, MapPin, Sparkles, Code2, Database, BrainCircuit, Palette, Moon, Sun, FileText, MoveUpRight } from 'lucide-react'

const projects = [
  { n:'01', category:'DATA ANALYTICS / EXCEL', title:'Social Media\nAnalysis', desc:'An interactive dashboard built with 500 records to explore social media performance, compare engagement metrics and uncover content patterns.', stack:['Excel','PivotTables','Formulas','Pivot Charts'], link:'https://github.com/Niriksha-007/Excel', accent:'mint', mark:'01' },
  { n:'02', category:'AI / COMPUTER VISION / AAVISHKAR', title:'FaceShield AI', desc:'A web-based facial-scanning awareness application focused on photo misuse. Contributed across frontend and backend while leading a four-member team.', stack:['Python','Flask','OpenCV','MySQL','HTML / CSS / JS'], link:'https://github.com/Niriksha-007/Faceshield_AI', accent:'violet', mark:'AI' },
  { n:'03', category:'FIELD RESEARCH / LARGE LANGUAGE MODELS', title:'AI Hallucination\nin LLMs', desc:'A research project investigating factual inaccuracies in AI-generated responses, supported by a review of 6–7 research papers and a survey of 27 responses.', stack:['Google Scholar','Mendeley','Google Forms','Google Sheets'], link:'', accent:'orange', mark:'LLM' },
]
const skills = [
  { icon:Code2, title:'Programming', text:'Python · C · C++ · JavaScript · Java · PHP · PL/SQL' },
  { icon:Database, title:'Data & databases', text:'Excel · SQL · MySQL · Oracle 11g · Data cleaning · Visualization' },
  { icon:BrainCircuit, title:'Development', text:'HTML · CSS · Flask · OpenCV · React.js · Node.js' },
  { icon:Palette, title:'Creative toolkit', text:'Figma · Canva · Photoshop · CorelDRAW · XAMPP' },
]
const interests = ['Data Science','AI & Machine Learning','Python Development','Software Development','Creative Technology']

function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [interest, setInterest] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setInterest(v => (v + 1) % interests.length), 2300)
    const move = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', move)
    return () => { window.clearInterval(timer); window.removeEventListener('mousemove', move) }
  }, [])
  const close = () => setMenuOpen(false)
  return <main className={dark ? 'app dark' : 'app light'}>
    <div className="cursor-aura" aria-hidden="true" />
    <header className="topbar">
      <a className="logo" href="#home" onClick={close}>N<span>.</span>P</a>
      <nav className={menuOpen ? 'nav open' : 'nav'}><a href="#home" onClick={close}>Home</a><a href="#about" onClick={close}>About</a><a href="#projects" onClick={close}>Projects</a><a href="#contact" onClick={close}>Contact</a></nav>
      <div className="top-actions"><button className="theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle colour theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? 'LIGHT MODE' : 'DARK MODE'}</span></button><a className="resume-pill" href="/resume.pdf" download="Niriksha-Prasad-Resume.pdf"><Download size={15}/> Resume</a><button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> OPEN TO INTERNSHIPS & COLLABORATIONS</div>
          <p className="overline">HELLO, WORLD. I'M</p>
          <h1>Niriksha<br/><span>Prasad<span className="name-dot">.</span></span></h1>
          <div className="hero-role"><span className="role-line"/> <span>ASPIRING DATA & AI PROFESSIONAL</span></div>
          <p className="hero-desc">Curious about how <b>data, intelligent systems</b> and thoughtful design can turn ideas into useful experiences.</p>
          <div className="hero-ctas"><a className="primary-cta" href="#projects">Explore my work <MoveUpRight size={17}/></a><a className="secondary-cta" href="/resume.pdf" download="Niriksha-Prasad-Resume.pdf">Download Resume <Download size={15}/></a></div>
          <div className="hero-meta"><span><MapPin size={13}/> MUMBAI, INDIA</span><span>PORTFOLIO / 2026</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/>
          <div className="photo-frame"><img src="/assets/niriksha-prasad.png" alt="Portrait of Niriksha Prasad"/><div className="photo-glaze"/></div>
          <div className="floating-note note-top"><span className="note-icon"><Sparkles size={15}/></span><span>BUILDING<br/><b>WHAT'S NEXT</b></span></div>
          <div className="floating-note note-bottom"><span className="mini-bars"><i/><i/><i/><i/></span><span>LEARN · BUILD · REPEAT</span></div>
          <div className="visual-index">NP / 001</div>
        </div>
      </div>
      <div className="hero-foot"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>DESIGNING MY OWN PATH <i>✳</i></span></div>
    </section>

    <section className="ticker" aria-label="Areas of interest"><div className="ticker-track"><span>DATA SCIENCE</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>SOFTWARE DEVELOPMENT</span><i>✳</i><span>CREATIVE TECHNOLOGY</span><i>✳</i><span>DATA SCIENCE</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>SOFTWARE DEVELOPMENT</span><i>✳</i></div></section>

    <section className="about section" id="about">
      <div className="section-top"><span>01 / THE HUMAN BEHIND THE SCREEN</span><span>ABOUT ME</span></div>
      <div className="about-layout"><div className="about-title"><p className="eyebrow">A LITTLE INTRODUCTION</p><h2>Not just<br/>writing code.<br/><em>Connecting dots.</em></h2><div className="scribble">✳</div></div><div className="about-text"><p className="lead">I'm a BSc Information Technology student who loves exploring the intersection of <span>data, AI and software.</span></p><p>My learning journey is shaped by curiosity and hands-on work. From building Excel dashboards to developing a computer-vision awareness project and researching AI reliability, I like turning concepts into something tangible.</p><p>I'm still discovering where I can make the biggest impact—and enjoying every experiment along the way.</p><div className="exploring"><span>CURRENTLY EXPLORING</span><strong key={interest}>{interests[interest]}<b className="typing-bar"/></strong></div><a className="under-link" href="/resume.pdf" download="Niriksha-Prasad-Resume.pdf">A closer look at my journey <Download size={15}/></a></div></div>
      <div className="about-stats"><div><strong>03</strong><span>FEATURED PROJECTS</span></div><div><strong>500<span>+</span></strong><span>DATA ROWS ANALYSED</span></div><div><strong>27</strong><span>RESEARCH SURVEY RESPONSES</span></div><div><strong>∞</strong><span>THINGS LEFT TO LEARN</span></div></div>
    </section>

    <section className="projects section" id="projects"><div className="section-top"><span>02 / SELECTED EXPERIMENTS</span><span>THINGS I'VE MADE & EXPLORED</span></div><div className="projects-heading"><h2>Curiosity in<br/><em>action.</em></h2><p>Not just finished work—each project is a snapshot of a question I wanted to explore and a skill I wanted to stretch.</p></div>
      <div className="project-grid">{projects.map(p => <article className={`project-card ${p.accent}`} key={p.n}><div className="project-card-top"><span>{p.n} / FEATURED PROJECT</span><span className="card-arrow">↗</span></div><div className="project-art"><div className="art-grid"/><div className="art-symbol">{p.mark}</div><div className="art-orbit"/><div className="art-caption">NIRIKSHA / LAB NOTES</div></div><div className="project-info"><span className="project-category">{p.category}</span><h3>{p.title.split('\n').map((s,i)=><span key={i}>{s}</span>)}</h3><p>{p.desc}</p><div className="stack">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-bottom">{p.link ? <a href={p.link} target="_blank" rel="noreferrer">VIEW ON GITHUB <ArrowUpRight size={15}/></a> : <span className="research-note"><FileText size={14}/> RESEARCH / NO PUBLIC REPOSITORY</span>}<span>0{p.n}</span></div></div></article>)}</div>
    </section>

    <section className="toolkit section"><div className="section-top"><span>03 / THE TOOLKIT</span><span>ALWAYS A WORK IN PROGRESS</span></div><div className="toolkit-head"><h2>Tools of the<br/><em>trade.</em></h2><p>Building strong fundamentals one day at a time. These are the technologies and creative tools I've been learning and using in my work.</p></div><div className="skill-grid">{skills.map(({icon:Icon,title,text},i)=><article className="skill-tile" key={title}><div className="skill-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{title}</h3><p>{text}</p><div className="tile-line"/></article>)}</div><div className="education"><div><span className="eyebrow">EDUCATION</span><h3>BSc Information Technology</h3><p>K. V. Pendharkar College · University of Mumbai · 2025–2028</p></div><div><span className="eyebrow">ADDITIONAL LEARNING</span><h3>Data Science & Data Analysis</h3><p>IT Vedant · Sep 2026 – Apr 2027 · Currently pursuing</p></div></div></section>

    <section className="contact section" id="contact"><div className="contact-glow"/><div className="section-top"><span>04 / THE NEXT CHAPTER</span><span>LET'S CONNECT</span></div><div className="contact-main"><p className="eyebrow">HAVE AN IDEA, OPPORTUNITY OR JUST WANT TO SAY HI?</p><h2>Let's build<br/><em>something</em><br/>meaningful<span>.</span></h2><a className="email-link" href="mailto:nirikshaprasad0@gmail.com">nirikshaprasad0@gmail.com <ArrowUpRight size={22}/></a><div className="contact-actions"><a href="https://www.linkedin.com/in/nikirsha-prasad-83629b3a1/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="https://github.com/Niriksha-007" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="/resume.pdf" download="Niriksha-Prasad-Resume.pdf"><Download size={17}/> DOWNLOAD RESUME</a></div></div></section>
    <footer className="footer"><a className="logo" href="#home">N<span>.</span>P</a><span>DESIGNED WITH CURIOSITY BY NIRIKSHA PRASAD</span><span>© 2026 · KEEP EXPLORING <i>✳</i></span></footer>
  </main>
}
export default App
