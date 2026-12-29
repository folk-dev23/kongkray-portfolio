import { useEffect, useState, type ReactNode } from 'react'
import HangingBadge from './HangingBadge'
import ProjectVisual from './ProjectVisual'
import { languages, translate, type Language } from './locales'

type IconName = 'arrow' | 'down' | 'github' | 'copy' | 'check' | 'menu' | 'close'
function Icon({ name, size = 18 }: { name: IconName, size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M6 18 18 6M8 6h10v10" />,
    down: <path d="M12 4v15m-6-6 6 6 6-6" />,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1 .1-1.5-.5-2 3-.3 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.3c.1-.4.6-1.7-.2-3.2 0 0-1.1-.4-3.5 1.3a12 12 0 0 0-6 0C7.1 4.6 6 5 6 5c-.8 1.5-.3 2.8-.2 3.2A4.7 4.7 0 0 0 4.5 11.5c0 4.5 3 5.7 6 6-.5.5-.6 1-.5 2V22" /></>,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" /></>,
    check: <path d="m4 12 5 5L20 6" />,
    menu: <path d="M3 8h18M3 16h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const sections = [
  { id: 'work', label: 'Work' }, { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' },
]
const projects = [
  { kind: 'network' as const, title: 'Network Programming', category: 'Networking / Protocols', description: 'A collection of network communication exercises in Node.js.', detail: 'Practice implementations covering TCP, UDP, HTTP, TLS and WebSocket communication.', stack: ['Node.js', 'TCP/UDP', 'TLS', 'WebSocket'] },
  { kind: 'auth' as const, title: 'Authentication System', category: 'Security / Full stack', description: 'An authentication service with refresh tokens, 2FA and email verification.', detail: 'Built with React, Node.js, Express and MongoDB. Includes JWT refresh tokens, CSRF protection and rate limiting.', stack: ['React', 'Node.js', 'Express', 'MongoDB'] },
  { kind: 'inventory' as const, title: 'Shop Inventory System', category: 'Business systems / Web', description: 'A PHP and MySQL inventory tool used in a shop’s daily operations.', detail: 'Built for the shop’s inventory workflow, including stock deduction and stock records.', stack: ['PHP', 'MySQL'] },
]
const jobs = [
  ['Jun 2026 – Aug 2026', 'Back Office & Data Management Officer', 'Green Space', 'Managed product data and coordinated the collection team.'],
  ['Oct 2023 – Apr 2024', 'Network Technician & IT Support', 'Chogun Network Co., Ltd.', 'Installed customer networks and cabling, configured routers and switches, and troubleshot connectivity and IT issues.'],
  ['Oct 2023 – Apr 2024', 'Shop Administrator', 'Daimiao', 'Built an inventory system and managed stock, customer communications, packing and delivery. Concurrent with Chogun under the same owner.'],
]

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('portfolio-language')
      return saved === 'th' || saved === 'ja' ? saved : 'en'
    } catch { return 'en' }
  })
  const t = (text: string) => translate(language, text)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [copyState, setCopyState] = useState('')
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage is optional. */ }
  }, [language])
  useEffect(() => {
    const update = () => {
      let current = ''
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= 120) current = section.id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contact'
      setActive(current)
    }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', onKey)
    }
  }, [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('kongkray.w@gmail.com')
      setCopyState('Email copied')
    } catch { setCopyState('Email: kongkray.w@gmail.com') }
  }
  return <>
    <a className="skip-link" href="#main">{t('Skip to content')}</a>
    <header className="header">
      <div className="header-inner wrap">
        <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}><span className="seal">KW</span><span>Kongkray Wongmorn</span></a>
        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label={t('Main navigation')}>
          {sections.map(section => <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{t(section.label)}</a>)}
        </nav>
        <div className="header-controls">
          <label className="language-picker"><span className="sr-only">{t('Language')}</span>
            <select value={language} onChange={event => setLanguage(event.target.value as Language)}>
              {languages.map(item => <option key={item.code} value={item.code} lang={item.code}>{item.label}</option>)}
            </select>
          </label>
          <button className="menu-button" type="button" aria-label={t('Menu')} aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button>
        </div>
      </div>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-layout wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span />{t('NETWORK ENGINEERING / DEVOPS')}</p>
            <h1>Kongkray<br />Wongmorn<span className="hero-period">.</span></h1>
            <p className="intro">{t('Network Engineering student at KMUTNB. I enjoy working with networks, troubleshooting systems and building web tools.')}</p>
            <p className="availability"><span />{t('Open to DevOps internships')}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">{t('View selected work')} <Icon name="down" size={17} /></a>
              <a className="quiet-link" href="https://github.com/folk-dev23" target="_blank" rel="noopener noreferrer"><Icon name="github" size={19} /> GitHub <Icon name="arrow" size={14} /></a>
            </div>
          </div>
          <HangingBadge t={t} />
        </div>
        <div className="hero-foot wrap"><span>{t('PATHUM THANI, TH')}</span><span>{t('Network Engineering · Expected 2028')}</span></div>
      </section>
      <section className="work-section section" id="work">
        <div className="wrap">
          <div className="section-head"><div><p className="section-label">01 / {t('Work')}</p><h2>{t('Selected work')}</h2></div>
            <a className="section-link" href="https://github.com/folk-dev23" target="_blank" rel="noopener noreferrer">{t('More on GitHub')} <Icon name="arrow" size={16} /></a>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => <article className={'project-card' + (index === 0 ? ' featured' : '')} key={project.kind}>
              <div className="project-art"><ProjectVisual kind={project.kind} /><span className="art-caption">{t('Concept diagram')}</span></div>
              <div className="project-body">
                <p className="project-category">{String(index + 1).padStart(2, '0')} / {t(project.category)}</p>
                <h3>{t(project.title)}</h3>
                <p className="project-description">{t(project.description)}</p>
                <div className="stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <details className="project-details"><summary>{t('Project details')} <span aria-hidden="true">+</span></summary><p>{t(project.detail)}</p></details>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="experience-section section" id="experience">
        <div className="wrap">
          <div className="section-head"><div><p className="section-label">02 / {t('Experience')}</p><h2>{t('Experience')}</h2></div></div>
          <div className="timeline">{jobs.map(([date, title, company, description]) => <article className="timeline-item" key={title}>
            <p className="date">{date}</p><div><h3>{t(title)}</h3><p className="company">{company}</p><p>{t(description)}</p></div>
          </article>)}</div>
        </div>
      </section>
      <section className="about-section section" id="about">
        <div className="wrap">
          <div className="section-head"><div><p className="section-label">03 / {t('About')}</p><h2>{t('About me')}</h2></div></div>
          <div className="about-grid">
            <div><h3>{t('Education')}</h3>
              <p><b>King Mongkut’s University of Technology North Bangkok</b><br />{t('Network Engineering · Expected 2028')}</p>
              <p><b>Phra Nakhon Si Ayutthaya Technical College</b><br />{t('Vocational and High Vocational Certificates · GPA 3.78')}</p>
              <p><b>Ayutthaya Wittayalai School</b><br />{t('Lower Secondary Education · GPA 3.45')}</p>
            </div>
            <div><h3>{t('Technical skills')}</h3>
              <p><b>{t('Networking')}</b><br />{t('Routers, switches, RJ45 cabling, TCP/UDP, TLS, troubleshooting')}</p>
              <p><b>{t('Development')}</b><br />JavaScript, PHP, React, Node.js, Express, MongoDB, MySQL, Git</p>
              <p><b>{t('Security & learning')}</b><br />{t('JWT, 2FA, CSRF protection, Linux (learning), TryHackMe Pre-Security (in progress)')}</p>
            </div>
          </div>
          <div className="awards"><h3>{t('Competition highlights')}</h3><ul>
            {['Network Technology — Central Region gold winner and national gold standard, 2025', 'Computer Programming — national gold, 4th runner-up, 2023', 'Elderly fall detection and alert system — gold winner at provincial and Central Region innovation contests, 2022'].map(award => <li key={award}>{t(award)}</li>)}
          </ul></div>
        </div>
      </section>
      <section className="contact-section section" id="contact">
        <div className="wrap contact-layout">
          <div><p className="section-label">04 / {t('Contact')}</p><h2>{t('Let’s connect')}</h2><p>{t('Open to DevOps internship opportunities.')}</p></div>
          <div className="contact-actions"><a className="primary-button" href="mailto:kongkray.w@gmail.com">{t('Email me')} <Icon name="arrow" size={17} /></a>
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
