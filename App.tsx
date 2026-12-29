import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { languages, translate, type Language } from './locales'

type IconName = 'arrow' | 'down' | 'github' | 'shield' | 'network' | 'box' | 'copy' | 'check' | 'menu' | 'close'

function Icon({ name, size = 20 }: { name: IconName, size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M6 18 18 6M8 6h10v10" /></>,
    down: <><path d="M12 4v15m-6-6 6 6 6-6" /></>,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1 .1-1.5-.5-2 3-.3 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.3c.1-.4.6-1.7-.2-3.2 0 0-1.1-.4-3.5 1.3a12 12 0 0 0-6 0C7.1 4.6 6 5 6 5c-.8 1.5-.3 2.8-.2 3.2A4.7 4.7 0 0 0 4.5 11.5c0 4.5 3 5.7 6 6-.5.5-.6 1-.5 2V22" /></>,
    shield: <><path d="m12 3 8 3v5c0 5-3.6 8.2-8 10-4.4-1.8-8-5-8-10V6z" /><path d="m8.5 11.5 2.4 2.4 4.8-5" /></>,
    network: <><rect x="9" y="2.5" width="6" height="5" rx="1" /><rect x="2" y="16.5" width="6" height="5" rx="1" /><rect x="16" y="16.5" width="6" height="5" rx="1" /><path d="M12 7.5v5M5 16.5v-4h14v4" /></>,
    box: <><path d="m12 3 9 5-9 5-9-5 9-5zm-9 5v9l9 5 9-5V8M12 13v9m-4.5-16.5 9 5" /></>,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" /></>,
    check: <path d="m4 12 5 5L20 6" />,
    menu: <><path d="M3 8h18M3 16h18" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const sections = [
  { id: 'work', label: 'Work' }, { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' },
]
const projects: { title: string, category: string, icon: IconName, color: string, description: string, detail: string, stack: string[] }[] = [
  { title: 'Authentication System', category: 'Security / Full stack', icon: 'shield', color: 'ochre', description: 'An authentication service with refresh tokens, 2FA and email verification.', detail: 'Built with React, Node.js, Express and MongoDB. Includes JWT refresh tokens, CSRF protection and rate limiting.', stack: ['React', 'Node.js', 'Express', 'MongoDB'] },
  { title: 'Network Programming', category: 'Networking / Protocols', icon: 'network', color: 'sage', description: 'A collection of network communication exercises in Node.js.', detail: 'Practice implementations covering TCP, UDP, HTTP, TLS and WebSocket communication.', stack: ['Node.js', 'TCP/UDP', 'TLS', 'WebSocket'] },
  { title: 'Shop Inventory System', category: 'Business systems / Web', icon: 'box', color: 'clay', description: 'A PHP and MySQL inventory tool used in a shop’s daily operations.', detail: 'Built for the shop’s inventory workflow, including stock deduction and stock records.', stack: ['PHP', 'MySQL'] },
]

function HangingBadge({ t }: { t: (text: string) => string }) {
  const badge = useRef<HTMLButtonElement>(null)
  const motion = useRef({ angle: 0, velocity: 0, frame: 0, dragging: false, startX: 0, startAngle: 0 })
  const [dragging, setDragging] = useState(false)
  const paint = useCallback(() => {
    const m = motion.current
    if (badge.current) badge.current.style.setProperty('--swing', m.angle + 'deg')
  }, [])
  const settle = useCallback(() => {
    const m = motion.current
    cancelAnimationFrame(m.frame)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      m.angle = 0
      m.velocity = 0
      paint()
      return
    }
    const tick = () => {
      if (m.dragging) return
      m.velocity = (m.velocity - m.angle * 0.045) * 0.89
      m.angle += m.velocity
      if (Math.abs(m.angle) < 0.025 && Math.abs(m.velocity) < 0.025) {
        m.angle = 0
        m.velocity = 0
        paint()
        return
      }
      paint()
      m.frame = requestAnimationFrame(tick)
    }
    m.frame = requestAnimationFrame(tick)
  }, [paint])
  useEffect(() => () => cancelAnimationFrame(motion.current.frame), [])
  function start(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    const m = motion.current
    cancelAnimationFrame(m.frame)
    m.dragging = true
    m.startX = event.clientX
    m.startAngle = m.angle
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }
  function move(event: PointerEvent<HTMLButtonElement>) {
    const m = motion.current
    if (!m.dragging) return
    m.angle = Math.max(-22, Math.min(22, m.startAngle - (event.clientX - m.startX) * 0.17))
    paint()
  }
  function end() {
    const m = motion.current
    if (!m.dragging) return
    m.dragging = false
    m.velocity = 0
    setDragging(false)
    settle()
  }
  return <div className="badge-stage">
    <svg className="straps" viewBox="0 0 330 154" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <path d="M91 -8 159 139M239 -8 171 139" stroke="#171a16" strokeWidth="17" />
        <path d="M91 -8 159 139M239 -8 171 139" stroke="#977345" strokeWidth="13" />
        <path d="M91 -8 159 139M239 -8 171 139" stroke="#d0aa72" strokeWidth="1.2" strokeDasharray="2 4" />
      </g>
    </svg>
    <button ref={badge} className={'id-badge' + (dragging ? ' is-dragging' : '')} type="button"
      aria-label={t('Swing the portfolio badge')} onPointerDown={start} onPointerMove={move}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onClick={event => { if (event.detail === 0) { motion.current.angle = 12; paint(); settle() } }}>
      <span className="badge-clip" aria-hidden="true"><i /></span>
      <span className="badge-paper">
        <span className="badge-heading"><span>{t('PORTFOLIO')}</span><span lang="ja">名札</span></span>
        <img src="./portrait.jpg" alt="" draggable={false} width="850" height="1062" />
        <span className="badge-name">Kongkray Wongmorn</span>
        <span className="badge-role">{t('Network Engineering')}</span>
        <svg className="barcode" viewBox="0 0 160 16" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 0v16m4-16v16m3-16v16m6-16v16m2-16v16m5-16v16m3-16v16m7-16v16m3-16v16m2-16v16m6-16v16m4-16v16m6-16v16m2-16v16m5-16v16m7-16v16m3-16v16m2-16v16m6-16v16m5-16v16m3-16v16m6-16v16m4-16v16m2-16v16m7-16v16m3-16v16m5-16v16m2-16v16m7-16v16m4-16v16m3-16v16m6-16v16m4-16v16m7-16v16m2-16v16m6-16v16m3-16v16m6-16v16m3-16v16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
    </button>
    <span className="badge-hint">{t('Drag the badge')}</span>
  </div>
}

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('portfolio-language')
      return saved === 'th' || saved === 'ja' ? saved : 'en'
    } catch { return 'en' }
  })
  const t = (text: string) => translate(language, text)
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage is optional. */ }
  }, [language])
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [openProject, setOpenProject] = useState<number | null>(null)
  const [copyState, setCopyState] = useState('')
  const progress = useRef<HTMLDivElement>(null)
  const copyTimer = useRef<number>(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')'
      let current = ''
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= 130) current = section.id
      }
      if (max > 0 && window.scrollY >= max - 3) current = 'contact'
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveal.unobserve(entry.target) }
      })
    }, { threshold: 0.08 })
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('motion-ready')
      document.querySelectorAll('.reveal').forEach(element => reveal.observe(element))
    }
    return () => {
      cancelAnimationFrame(frame)
      reveal.disconnect()
      document.documentElement.classList.remove('motion-ready')
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); window.clearTimeout(copyTimer.current) }
  }, [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('kongkray.w@gmail.com')
      setCopyState('Email copied')
    } catch {
      setCopyState('Email: kongkray.w@gmail.com')
    }
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState(''), 4000)
  }

  return <>
    <a className="skip-link" href="#main">{t('Skip to content')}</a>
    <header className="header">
      <div className="progress" ref={progress} />
      <div className="header-inner wrap">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}><span className="seal">KW</span><span>Kongkray <b>Wongmorn</b></span></a>
        <div className="header-controls">
          <label className="language-picker">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg>
            <span className="sr-only">{t('Language')}</span>
            <select value={language} onChange={event => setLanguage(event.target.value as Language)}>
              {languages.map(item => <option key={item.code} value={item.code} lang={item.code}>{item.label}</option>)}
            </select>
          </label>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /> {t('Menu')}</button>
        </div>
        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label={t('Main navigation')}>
          {sections.map(section => <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{t(section.label)}</a>)}
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-layout wrap">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="rule" /> {t('NETWORK ENGINEERING / DEVOPS')}</p>
            <p className="greeting" lang="ja">はじめまして</p>
            <h1>Kongkray<br />Wongmorn<span className="hero-period">.</span></h1>
            <p className="intro">{t('Network Engineering student at KMUTNB. I enjoy working with networks, troubleshooting systems and building web tools.')}</p>
            <p className="availability"><span /> {t('Open to DevOps internships')}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">{t('View selected work')} <Icon name="down" size={17} /></a>
              <a className="quiet-link" href="https://github.com/folk-dev23" target="_blank" rel="noopener noreferrer"><Icon name="github" size={19} /> GitHub <Icon name="arrow" size={14} /></a>
            </div>
          </div>
          <HangingBadge t={t} />
        </div>
        <div className="hero-foot wrap"><span>{t('PORTFOLIO')}</span><span lang="ja">ネットワーク工学</span><span>{t('PATHUM THANI, TH')}</span></div>
      </section>
      <section className="work-section section" id="work">
        <div className="wrap">
          <div className="section-head reveal">
            <div><p className="section-label">{t('01 / PROJECTS')}</p><h2>{t('Selected work')}</h2></div>
            <span className="jp-label" lang="ja">制作実績</span>
          </div>
          <div className="project-list">
            {projects.map((project, index) => <article key={project.title} className={'project reveal ' + project.color}>
              <button className="project-trigger" type="button" aria-expanded={openProject === index} aria-controls={'detail-' + index} onClick={() => setOpenProject(openProject === index ? null : index)}>
                <span className="project-icon"><Icon name={project.icon} size={30} /></span>
                <span className="project-text"><span className="project-category">{t(project.category)}</span><strong>{t(project.title)}</strong><span className="project-description">{t(project.description)}</span></span>
                <span className="project-toggle" aria-hidden="true">{openProject === index ? '−' : '+'}</span>
              </button>
              <div className={'project-expand' + (openProject === index ? ' expanded' : '')} id={'detail-' + index} aria-hidden={openProject !== index}>
                <div><p>{t(project.detail)}</p><p className="stack">{project.stack.join(' / ')}</p></div>
              </div>
            </article>)}
          </div>
          <a className="section-link reveal" href="https://github.com/folk-dev23" target="_blank" rel="noopener noreferrer">{t('More on GitHub')} <Icon name="arrow" size={16} /></a>
        </div>
      </section>
      <section className="experience-section section" id="experience">
        <div className="wrap">
          <div className="section-head reveal"><div><p className="section-label">{t('02 / CAREER')}</p><h2>{t('Experience')}</h2></div><span className="jp-label" lang="ja">経歴</span></div>
          <div className="timeline">
            {[
              ['Jun 2026 – Aug 2026', 'Back Office & Data Management Officer', 'Green Space', 'Managed product data and coordinated the collection team.'],
              ['Oct 2023 – Apr 2024', 'Network Technician & IT Support', 'Chogun Network Co., Ltd.', 'Installed customer networks and cabling, configured routers and switches, and troubleshot connectivity and IT issues.'],
              ['Oct 2023 – Apr 2024', 'Shop Administrator', 'Daimiao', 'Built an inventory system and managed stock, customer communications, packing and delivery. Concurrent with Chogun under the same owner.'],
            ].map(([date, title, company, description]) => <article className="timeline-item reveal" key={title}>
              <p className="date">{date}</p><div><h3>{t(title)}</h3><p className="company">{company}</p><p>{t(description)}</p></div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="about-section section" id="about">
        <div className="wrap">
          <div className="section-head reveal"><div><p className="section-label">{t('03 / BACKGROUND')}</p><h2>{t('About me')}</h2></div><span className="jp-label" lang="ja">自己紹介</span></div>
          <div className="about-grid">
            <div className="reveal"><h3>{t('Education')}</h3>
              <p><b>King Mongkut’s University of Technology North Bangkok</b><br />{t('Network Engineering · Expected 2028')}</p>
              <p><b>Phra Nakhon Si Ayutthaya Technical College</b><br />{t('Vocational and High Vocational Certificates · GPA 3.78')}</p>
              <p><b>Ayutthaya Wittayalai School</b><br />{t('Lower Secondary Education · GPA 3.45')}</p>
            </div>
            <div className="reveal"><h3>{t('Technical skills')}</h3>
              <p><b>{t('Networking')}</b><br />{t('Routers, switches, RJ45 cabling, TCP/UDP, TLS, troubleshooting')}</p>
              <p><b>{t('Development')}</b><br />JavaScript, PHP, React, Node.js, Express, MongoDB, MySQL, Git</p>
              <p><b>{t('Security & learning')}</b><br />{t('JWT, 2FA, CSRF protection, Linux (learning), TryHackMe Pre-Security (in progress)')}</p>
            </div>
          </div>
          <div className="awards reveal"><h3>{t('Competition highlights')}</h3><ul>
            {['Network Technology — Central Region gold winner and national gold standard, 2025', 'Computer Programming — national gold, 4th runner-up, 2023', 'Elderly fall detection and alert system — gold winner at provincial and Central Region innovation contests, 2022'].map(award => <li key={award}>{t(award)}</li>)}
          </ul></div>
        </div>
      </section>
      <section className="contact-section section" id="contact">
        <div className="wrap contact-layout reveal">
          <div><p className="section-label">{t('04 / CONTACT')}</p><h2>{t('Let’s connect')}</h2><p>{t('Open to DevOps internship opportunities.')}</p></div>
          <div className="contact-actions">
            <a className="primary-button" href="mailto:kongkray.w@gmail.com">{t('Email me')} <Icon name="arrow" size={17} /></a>
            <button className="copy-button" type="button" onClick={copyEmail}><Icon name={copyState === 'Email copied' ? 'check' : 'copy'} size={17} /> {t('Copy email')}</button>
            <span className="copy-status" role="status">{t(copyState)}</span>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Kongkray Wongmorn</span><a href="#top">{t('Back to top')} ↑</a></div></footer>
  </>
}
export default App

