import { useEffect, useRef, useState } from 'react'
import { projects } from './data/projects.js'
import { certificationCompanies, certifications } from './data/certifications.js'
import ProjectPreview from './components/ProjectPreview.jsx'

const email = 'mansoori280904@gmail.com'
const github = 'https://github.com/amaan-mansoori'
const linkedin = 'https://www.linkedin.com/in/amaan-mansoori-01b451285/'
const requestResume = `mailto:${email}?subject=${encodeURIComponent('Resume request — Amaan Mansoori')}`
const pageSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'TypeScript'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS'] },
  {
    title: 'Backend & APIs',
    items: ['FastAPI', 'Node.js', 'REST APIs', 'SQLAlchemy', 'Pydantic', 'JWT Authentication', 'Role-Based Access Control (RBAC)'],
  },
  {
    title: 'Databases & Messaging',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Firebase Firestore', 'Redis', 'Apache Kafka'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Docker', 'Docker Compose', 'Kubernetes', 'Oracle Cloud Infrastructure (OCI)', 'Google Cloud Platform (GCP)', 'Vercel', 'Render'],
  },
  {
    title: 'AI/ML & Engineering Tools',
    items: ['LLM Integration', 'Retrieval-Augmented Generation (RAG)', 'scikit-learn', 'TF-IDF', 'FastEmbed', 'pgvector', 'BigQuery ML', 'Git', 'GitHub', 'GitHub Actions', 'Postman', 'pytest', 'Ruff', 'Alembic'],
  },
  {
    title: 'Core Concepts',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'System Design', 'Distributed Systems', 'Asynchronous Processing', 'RESTful API Design', 'Idempotency', 'Concurrency Control', 'Transactional Outbox', 'CI/CD'],
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

function CompanyLogo({ company }) {
  const [logoAvailable, setLogoAvailable] = useState(Boolean(company.logo))

  return (
    <span className={`company-logo company-logo-${company.id}${logoAvailable ? ' has-logo' : ''}`}>
      {logoAvailable
        ? <img src={company.logo} alt={company.logoAlt} onError={() => setLogoAvailable(false)} />
        : <span className="company-logo-fallback">{company.name}</span>}
      {company.secondaryWordmark && <span className="company-secondary-wordmark">{company.secondaryWordmark}</span>}
    </span>
  )
}

function ProjectCard({ project, expanded, onToggle, onPointerMove, onPointerLeave }) {
  return (
    <article
      className="project-card"
      data-reveal
      key={project.id}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div
        className="project-visual"
        role={project.screenshot ? 'img' : undefined}
        aria-label={project.screenshot ? `${project.title} screenshot` : undefined}
      >
        {project.screenshot ? (
          <img
            className="project-screenshot"
            src={project.screenshot}
            alt={`${project.title} project screenshot`}
            loading="lazy"
          />
        ) : (
          <ProjectPreview project={project} />
        )}
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <span className="card-index">{project.number}</span>
          <h3>{project.title}</h3>
        </div>
        {project.status && <p className="project-status">{project.status}</p>}
        <p>{project.description}</p>
        <div className="project-tags">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        {project.dataSource && <p className="project-dataset">Data source: {project.dataSource}</p>}
        <div className="project-actions">
          {project.repositories?.map((repository) => (
            <ExternalLink className="text-link" href={repository.url} key={repository.url}>
              {repository.label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          ))}
          {project.demoUrl && (
            <ExternalLink className="text-link" href={project.demoUrl}>
              Live demo <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
          {project.caseStudy && (
            <button
              type="button"
              className="text-link case-study-button"
              aria-expanded={expanded}
              onClick={onToggle}
            >
              Case study <span aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
          )}
        </div>
        {expanded && project.caseStudy && (
          <div className="project-case-study">
            <p>{project.caseStudy}</p>
            {project.screenshots?.length > 1 && (
              <div className="project-screenshot-gallery" aria-label={`${project.title} screenshots`}>
                {project.screenshots.map((screenshot, screenshotIndex) => (
                  <img
                    src={screenshot}
                    alt={`${project.title} screenshot ${screenshotIndex + 1}`}
                    loading="lazy"
                    key={screenshot}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function HeroArtwork() {
  const [Sculpture, setSculpture] = useState(null)
  const [canRenderScene, setCanRenderScene] = useState(false)

  useEffect(() => {
    let active = true
    let importStarted = false
    const viewportQuery = window.matchMedia('(min-width: 761px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const supports3D = () => {
      const { connection, deviceMemory, hardwareConcurrency } = navigator
      const prefersLowPower = connection?.saveData
        || (hardwareConcurrency && hardwareConcurrency <= 2)
        || (deviceMemory && deviceMemory <= 2)
      return viewportQuery.matches && motionQuery.matches && !prefersLowPower
    }
    const updateSceneAvailability = () => {
      const available = supports3D()
      setCanRenderScene(available)
      if (available && !importStarted) {
        importStarted = true
        import('./components/MetallicSculpture.jsx').then(({ default: Component }) => {
          if (active) setSculpture(() => Component)
        })
      }
    }
    const subscribe = (query) => {
      if (query.addEventListener) query.addEventListener('change', updateSceneAvailability)
      else query.addListener(updateSceneAvailability)
    }
    const unsubscribe = (query) => {
      if (query.removeEventListener) query.removeEventListener('change', updateSceneAvailability)
      else query.removeListener(updateSceneAvailability)
    }

    updateSceneAvailability()
    subscribe(viewportQuery)
    subscribe(motionQuery)
    return () => {
      active = false
      unsubscribe(viewportQuery)
      unsubscribe(motionQuery)
    }
  }, [])

  return Sculpture && canRenderScene
    ? <Sculpture />
    : <div className="sculpture-fallback" aria-hidden="true"><span /></div>
}

export default function App() {
  const rootRef = useRef(null)
  const certificatePanelRef = useRef(null)
  const companyTabRefs = useRef([])
  const cardMotionFramesRef = useRef(new WeakMap())
  const [activeProjectCategory, setActiveProjectCategory] = useState('All')
  const [expandedProject, setExpandedProject] = useState(null)
  const [activeCompany, setActiveCompany] = useState(certificationCompanies[0].id)
  const [activeSection, setActiveSection] = useState('home')
  const [navigationVisible, setNavigationVisible] = useState(true)

  useEffect(() => {
    let previousScrollY = window.scrollY
    let frame = 0

    const updateActiveSection = () => {
      frame = 0
      const viewingLine = window.innerHeight * 0.42
      const currentSection = pageSections.find(({ id }) => {
        const section = document.getElementById(id)
        if (!section) return false
        const bounds = section.getBoundingClientRect()
        return bounds.top <= viewingLine && bounds.bottom > viewingLine
      })
      if (currentSection) setActiveSection(currentSection.id)
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - previousScrollY
      if (currentScrollY < 48) {
        setNavigationVisible(true)
      } else if (Math.abs(scrollDelta) > 4) {
        setNavigationVisible(scrollDelta < 0)
      }
      previousScrollY = currentScrollY
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    const handleResize = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!root || reducedMotion) return undefined

    let active = true
    let cleanup = () => {}
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, scrollTriggerModule]) => {
      if (!active) return
      const gsap = gsapModule.default
      const { ScrollTrigger } = scrollTriggerModule
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        gsap.from('[data-hero]', {
          autoAlpha: 0,
          y: 22,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.12,
          clearProps: 'transform,opacity,visibility',
        })
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            autoAlpha: 0,
            y: 24,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })
      }, root)

      cleanup = () => {
        context.revert()
      }
    })

    return () => {
      active = false
      cleanup()
    }
  }, [])

  useEffect(() => () => {
    rootRef.current?.querySelectorAll('.project-card').forEach((card) => {
      const frame = cardMotionFramesRef.current.get(card)
      if (frame) window.cancelAnimationFrame(frame)
    })
  }, [])

  useEffect(() => {
    const panel = certificatePanelRef.current
    if (!panel) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.style.opacity = '1'
      panel.style.transform = 'none'
      return undefined
    }

    let active = true
    let animation
    import('gsap').then(({ default: gsap }) => {
      if (!active) return
      animation = gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform' },
      )
    })

    return () => {
      active = false
      animation?.kill()
    }
  }, [activeCompany])

  const handleCardMove = (event) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) return
    const card = event.currentTarget
    const previousFrame = cardMotionFramesRef.current.get(card)
    if (previousFrame) window.cancelAnimationFrame(previousFrame)
    const { clientX, clientY } = event
    const frame = window.requestAnimationFrame(() => {
      cardMotionFramesRef.current.delete(card)
      const bounds = card.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const x = Math.max(-0.5, Math.min(0.5, (clientX - bounds.left) / bounds.width - 0.5))
      const y = Math.max(-0.5, Math.min(0.5, (clientY - bounds.top) / bounds.height - 0.5))
      card.style.setProperty('--pointer-x', `${((x + 0.5) * 100).toFixed(1)}%`)
      card.style.setProperty('--pointer-y', `${((y + 0.5) * 100).toFixed(1)}%`)
      card.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`)
      card.style.setProperty('--tilt-y', `${(x * 3).toFixed(2)}deg`)
      card.classList.add('is-tilting')
    })
    cardMotionFramesRef.current.set(card, frame)
  }

  const resetCard = (event) => {
    const card = event.currentTarget
    const pendingFrame = cardMotionFramesRef.current.get(card)
    if (pendingFrame) window.cancelAnimationFrame(pendingFrame)
    cardMotionFramesRef.current.delete(card)
    card.classList.remove('is-tilting')
    card.style.removeProperty('--pointer-x')
    card.style.removeProperty('--pointer-y')
    card.style.removeProperty('--tilt-x')
    card.style.removeProperty('--tilt-y')
  }

  const handleAnchorNavigation = (event) => {
    if (!(event.target instanceof Element)) return
    const link = event.target.closest('a[href^="#"]')
    if (!link) return
    const hash = link.getAttribute('href')
    const target = hash && document.querySelector(hash)
    if (!target) return

    event.preventDefault()
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const projectCategories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = activeProjectCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeProjectCategory)
  const activeCertifications = certifications.filter((credential) => credential.issuerId === activeCompany)
  const activeCompanyDetails = certificationCompanies.find((company) => company.id === activeCompany)

  const handleCompanyKeyDown = (event, index) => {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % certificationCompanies.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + certificationCompanies.length) % certificationCompanies.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = certificationCompanies.length - 1
    else return

    event.preventDefault()
    const nextCompany = certificationCompanies[nextIndex]
    setActiveCompany(nextCompany.id)
    companyTabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="site-shell" ref={rootRef} onClickCapture={handleAnchorNavigation}>
      <header className={`site-header${navigationVisible ? '' : ' is-hidden'}`}>
        <a className="wordmark" href="#home" aria-label="Amaan Mansoori, home">
          <span className="wordmark-mark">AM</span>
          <span className="wordmark-name">Amaan Mansoori</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {pageSections.map(({ id, label }) => (
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={requestResume}>
          Resume on request <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-label" data-hero>
              <span className="status-dot" /> SOFTWARE ENGINEER · BHOPAL, INDIA
            </p>
            <h1 id="hero-title" data-hero>
              Hello, I’m
              <br />
              <span>Amaan Mansoori.</span>
            </h1>
            <p className="hero-role" data-hero>
              Software Engineer <span> / </span> Computer Science Graduate
            </p>
            <p className="hero-intro" data-hero>
              I build thoughtful software across full-stack development and AI—turning complex
              problems into clear, useful experiences.
            </p>
            <div className="hero-actions" data-hero>
              <a className="button button-primary" href="#projects">
                Explore projects <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-quiet" href={requestResume}>
                Request resume <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-socials" data-hero>
              <ExternalLink href={github}>GitHub <span aria-hidden="true">↗</span></ExternalLink>
              <ExternalLink href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></ExternalLink>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract metallic sculpture">
            <HeroArtwork />
            <p className="art-caption">FORM / FUNCTION / FEELING</p>
            <span className="art-index">01 — 04</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / A little about me" title="Curious by nature. An engineer by craft." />
          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p>
                I’m a Computer Science graduate from <strong>LNCT, Bhopal</strong>, passionate
                about building scalable web and AI-powered applications that solve real-world
                problems.
              </p>
              <p>
                My work spans full-stack development, AI engineering, and the fundamentals of
                problem-solving. I also mentor learners and help make technical concepts more
                approachable.
              </p>
            </div>
            <div className="impact-card" data-reveal>
              <span className="impact-label">MENTORSHIP / COMMUNITY</span>
              <span className="impact-number">3,000<span>+</span></span>
              <p>learners mentored across college communities</p>
              <span className="impact-rule" />
              <p className="impact-note">Mentorship · Peer learning · Community</p>
            </div>
          </div>
        </section>

        <section className="expertise section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="02 / Skills"
            title="A considered engineering toolkit."
            description="Technologies and engineering practices from my latest resume."
          />
          <div className="skill-grid">
            {skills.map((group, index) => (
              <article className="skill-card" data-reveal key={group.title}>
                <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
                <ul className="skill-list">
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 / Selected work"
            title="Projects, built with intent."
            description="Six featured projects, grounded in their repository documentation."
          />
          <div className="project-filters" aria-label="Filter projects" data-reveal>
            {projectCategories.map((category) => (
              <button
                type="button"
                className={activeProjectCategory === category ? 'active' : ''}
                aria-pressed={activeProjectCategory === category}
                onClick={() => {
                  setActiveProjectCategory(category)
                  setExpandedProject(null)
                }}
                key={category}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="project-group-heading">
            <h3>Featured projects</h3>
            <span>{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <ProjectCard
                project={project}
                expanded={expandedProject === project.id}
                onToggle={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                onPointerMove={handleCardMove}
                onPointerLeave={resetCard}
                key={project.id}
              />
            ))}
          </div>
        </section>

        <section className="credentials section-wrap section-block" id="credentials">
          <SectionHeading
            eyebrow="04 / Credentials"
            title="Learning, by platform."
            description="Explore certifications and job simulations by issuer."
          />
          <div className="company-selector" role="tablist" aria-label="Certification issuers">
            {certificationCompanies.map((company, index) => {
              const count = certifications.filter((credential) => credential.issuerId === company.id).length
              const isSelected = activeCompany === company.id
              return (
                <button
                  type="button"
                  className={`company-tab${isSelected ? ' active' : ''}`}
                  id={`company-tab-${company.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="company-certifications"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCompany(company.id)}
                  onKeyDown={(event) => handleCompanyKeyDown(event, index)}
                  ref={(element) => { companyTabRefs.current[index] = element }}
                  key={company.id}
                >
                  <CompanyLogo company={company} />
                  <span className="company-tab-meta">
                    <span>{company.name}</span>
                    <span>{count} {count === 1 ? 'certification' : 'certifications'}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <div
            className="certification-panel"
            id="company-certifications"
            role="tabpanel"
            aria-labelledby={`company-tab-${activeCompany}`}
            ref={certificatePanelRef}
          >
            <div className="certification-panel-heading">
              <div>
                <p className="eyebrow">{activeCompanyDetails?.name}</p>
                <h3>Credentials</h3>
              </div>
              <span>{String(activeCertifications.length).padStart(2, '0')} CERTIFICATIONS</span>
            </div>
            <div
              className="credential-list"
              role="region"
              aria-label={`${activeCompanyDetails?.name} certificate list`}
            >
              <div className="credential-grid">
                {activeCertifications.map((credential, index) => (
                  <article className="credential-card" key={credential.id}>
                    <span className="credential-number">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h4>{credential.title}</h4>
                      <p>{credential.issuer}</p>
                      {credential.completionDate && <span className="credential-date">{credential.completionDate}</span>}
                    </div>
                    {credential.verificationUrl && (
                      <ExternalLink className="credential-link" href={credential.verificationUrl}>
                        View credential <span aria-hidden="true">↗</span>
                      </ExternalLink>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <SectionHeading eyebrow="05 / Contact" title="Let’s build something meaningful." />
          <div className="contact-panel" data-reveal>
            <div className="contact-primary">
              <p className="contact-lead">Open to software engineering opportunities and thoughtful collaborations.</p>
              <a className="contact-email" href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-aside">
              <div className="contact-mark" aria-hidden="true">AM</div>
              <p className="contact-aside-label">SOFTWARE ENGINEER<br />BHOPAL, INDIA</p>
              <div className="contact-links" aria-label="Connect elsewhere">
                <ExternalLink href={linkedin}>LinkedIn <span aria-hidden="true">↗</span></ExternalLink>
                <ExternalLink href={github}>GitHub <span aria-hidden="true">↗</span></ExternalLink>
                <a href={requestResume}>Request resume <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
          <footer className="site-footer">
            <a className="wordmark" href="#home"><span className="wordmark-mark">AM</span><span className="wordmark-name">Amaan Mansoori</span></a>
            <nav className="footer-nav" aria-label="Footer navigation">
              {pageSections.filter(({ id }) => id !== 'contact').map(({ id, label }) => (
                <a href={`#${id}`} key={id}>{label}</a>
              ))}
            </nav>
            <p>Designed with intent. Built with care.</p>
            <span>© {new Date().getFullYear()} Amaan Mansoori</span>
          </footer>
        </section>
      </main>
    </div>
  )
}
