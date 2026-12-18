import React, { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Github,
  Linkedin,
  Send,
  Mail,
  MessageCircle,
  Code2,
  Layers3,
  Globe2,
  Workflow,
  ChartNoAxesCombined,
  Smartphone,
  MapPin,
  Plus,
  Minus,
  Check,
  ExternalLink,
  ChevronUp,
  Cpu,
  Monitor,
  Sparkles,
  Copy,
} from 'lucide-react'
import {
  projects,
  services,
  capabilities,
  type Project,
  type ServiceCategory,
  type ServiceIconKey,
  EMAIL,
  PHONE,
  WHATSAPP,
  GITHUB,
  LINKEDIN,
  TELEGRAM,
} from './data'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/dm-sans'
import './style.css'

const HeroArt = lazy(() => import('./HeroArt'))
const PHOTO = '/portrait.jpg'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_ICONS: Record<ServiceIconKey, React.ComponentType<{ size?: number }>> = {
  layers: Layers3,
  globe: Globe2,
  workflow: Workflow,
  chart: ChartNoAxesCombined,
  smartphone: Smartphone,
  cpu: Cpu,
  monitor: Monitor,
  sparkles: Sparkles,
}

const CAPABILITY_ICONS = {
  code: Code2,
  cpu: Cpu,
  workflow: Workflow,
  monitor: Monitor,
  globe: Globe2,
  sparkles: Sparkles,
  chart: ChartNoAxesCombined,
} as const

type ServiceTab = 'all' | ServiceCategory

const NAV_SECTIONS = ['Work', 'Services', 'About', 'Contact'] as const

const PROCESS_STEPS = [
  {
    step: '01',
    icon: MessageCircle,
    title: 'Discover',
    text: 'Understand your goals, technical needs, budget and workflow—whether software or hardware.',
  },
  {
    step: '02',
    icon: Layers3,
    title: 'Design & Spec',
    text: 'Map the user experience or select compatible components tailored to performance and longevity.',
  },
  {
    step: '03',
    icon: Code2,
    title: 'Build & Tune',
    text: 'Develop, assemble, clean, test and refine every detail until performance feels effortless.',
  },
  {
    step: '04',
    icon: ArrowUpRight,
    title: 'Deliver',
    text: 'Hand over a ready-to-run system with practical guidance and ongoing remote or in-person support.',
  },
]

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={'brand ' + (footer ? 'brand-footer' : '')} href="#home" aria-label="Ephraim Twum-Ampofo home">
      <span className="monogram">
        ET<span>.</span>
      </span>
      <span className="brand-name">
        Ephraim
        <br />
        Twum-Ampofo
      </span>
    </a>
  )
}

function ProjectCard({
  p,
  onOpen,
  feature = false,
}: {
  p: Project
  onOpen: () => void
  feature?: boolean
}) {
  const card = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches || !card.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const rx = (0.5 - py) * 7.5
    const ry = (px - 0.5) * 9.5
    card.current.style.setProperty('--mx', `${px * 100}%`)
    card.current.style.setProperty('--my', `${py * 100}%`)
    card.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    card.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  }

  const handleLeave = () => {
    if (!card.current) return
    card.current.style.setProperty('--rx', '0deg')
    card.current.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      className={'project-card reveal ' + (feature ? 'featured' : '')}
      style={{ '--accent': p.accent } as React.CSSProperties}
    >
      <div className="project-media" ref={card} onPointerMove={handleMove} onPointerLeave={handleLeave}>
        <button className="project-preview" onClick={onOpen} aria-label={'View ' + p.name + ' project details'}>
          <div className="project-glow" />
          <div className="project-sheen" aria-hidden="true" />
          <div className="browser-frame">
            <div className="browser-top">
              <span className="browser-dots">
                <i />
                <i />
                <i />
              </span>
              <span>{new URL(p.url).hostname}</span>
              <ExternalLink size={13} />
            </div>
            <img
              src={p.image}
              alt={p.name + ' actual public website screenshot'}
              loading={feature ? 'eager' : 'lazy'}
              width="1280"
              height="800"
            />
          </div>
          <span className="view-disc" aria-hidden="true">
            <ArrowUpRight size={27} />
          </span>
        </button>
      </div>
      <div className="project-info">
        <div>
          <div className="project-meta">
            <span className="status">
              <i />
              {p.status}
            </span>
            <span>{p.category}</span>
          </div>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
        </div>
        <div className="project-actions">
          <button className="text-link" onClick={onOpen}>
            Project details <ArrowRight size={16} />
          </button>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="round-link magnetic"
            aria-label={'Open ' + p.name + ' live site'}
          >
            <ArrowUpRight size={23} />
          </a>
        </div>
      </div>
    </article>
  )
}

function ProjectDialog({ p, close }: { p: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    d.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      d.close()
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="dialog-inner" style={{ '--accent': p.accent } as React.CSSProperties}>
        <div className="dialog-head">
          <span className="status">
            <i />
            {p.status}
          </span>
          <button autoFocus className="round-link" onClick={close} aria-label="Close project details">
            <X size={20} />
          </button>
        </div>
        <div className="dialog-image">
          <img src={p.image} alt={p.name + ' public interface'} />
        </div>
        <div className="dialog-content">
          <span className="section-kicker">{p.category}</span>
          <h2>{p.name}</h2>
          <p>{p.story}</p>
          <h3>Core capabilities</h3>
          <ul>
            {p.features.map((f) => (
              <li key={f}>
                <Check size={16} />
                {f}
              </li>
            ))}
          </ul>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="button primary">
            Open live project <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const root = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const [selected, setSelected] = useState<Project | null>(null)
  const [serviceTab, setServiceTab] = useState<ServiceTab>('all')
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(services[0].id)
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ name: '', email: '', service: '', budget: '', message: '' })
  const [contactStatus, setContactStatus] = useState('')
  const [inquiryPulse, setInquiryPulse] = useState(false)
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  const copyContact = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000)
    } catch {
      setContactStatus(`Copy ${value} manually if clipboard access is blocked.`)
    }
  }

  const displayedProjects = projects.filter(
    (p) =>
      filter === 'All' || (filter === 'Products' ? p.status !== 'Interactive demo' : p.status === 'Interactive demo')
  )

  const displayedServices =
    serviceTab === 'all' ? services : services.filter((s) => s.category === serviceTab)

  const softwareServices = services.filter((s) => s.category === 'software')
  const hardwareServices = services.filter((s) => s.category === 'hardware')

  const switchServiceTab = (tab: ServiceTab) => {
    setServiceTab(tab)
    const nextList = tab === 'all' ? services : services.filter((s) => s.category === tab)
    setExpandedServiceId(nextList[0]?.id ?? null)
  }

  const requestService = (title: string) => {
    setForm((prev) => ({ ...prev, service: title }))
    setInquiryPulse(false)
    requestAnimationFrame(() => setInquiryPulse(true))
    const contactEl = document.getElementById('contact')
    contactEl?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!inquiryPulse) return
    const timer = window.setTimeout(() => setInquiryPulse(false), 1400)
    return () => window.clearTimeout(timer)
  }, [inquiryPulse])

  // Nav scroll elevation + scroll-spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const ids = ['work', 'services', 'about', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  // Primary GSAP + Lenis + Magnetic interactions
  useEffect(() => {
    const noMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (noMotion) return

    let lenis: Lenis | undefined
    const tick = (t: number) => lenis?.raf(t * 1000)

    const isFinePointer = matchMedia('(pointer:fine)').matches
    if (isFinePointer) {
      lenis = new Lenis({ duration: 1.08, anchors: true, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      // Hero dramatic entrance
      gsap.fromTo(
        '.hero-line > span',
        { yPercent: 118, skewY: 4, opacity: 0 },
        { yPercent: 0, skewY: 0, opacity: 1, duration: 1.15, stagger: 0.11, ease: 'power4.out', delay: 0.06 }
      )
      gsap.fromTo(
        '.hero-intro, .hero-description, .hero-cta, .hero-foot',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.78, stagger: 0.11, delay: 0.38, ease: 'power3.out' }
      )
      gsap.fromTo(
        '.hero-visual',
        { opacity: 0, scale: 0.84, filter: 'blur(8px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.55, ease: 'power3.out' }
      )

      // Top scroll progress bar
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.45 },
      })

      // Hero deep parallax
      gsap.to('.hero-visual', {
        y: 110,
        scale: 0.92,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.15 },
      })
      gsap.to('.hero-grid', {
        y: 65,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      })

      // Section headings & content reveals
      for (const el of gsap.utils.toArray<HTMLElement>('.section-reveal')) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            ease: 'power3.out',
            duration: 0.85,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        )
      }

      // Luxury clip-path reveal + image parallax on About portrait
      const aboutFrame = document.querySelector<HTMLElement>('.about-visual')
      const aboutPortrait = document.querySelector<HTMLElement>('.about-visual .portrait')
      if (aboutFrame) {
        gsap.fromTo(
          aboutFrame,
          { clipPath: 'inset(10% 0% 10% 0% round 22px)', opacity: 0, y: 36 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 22px)',
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: { trigger: aboutFrame, start: 'top 86%', once: true },
          }
        )
      }
      if (aboutPortrait) {
        gsap.fromTo(
          aboutPortrait,
          { scale: 1.15, yPercent: -4 },
          {
            scale: 1.04,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          }
        )
      }

      // Subtle floating aura ring in About section
      gsap.to('.about-ring', {
        rotation: 28,
        ease: 'none',
        scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1.4 },
      })

      // Process cards staggered 3D rise + animated timeline connector beam
      gsap.fromTo(
        '.process-card',
        { opacity: 0, y: 42, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.process-grid', start: 'top 86%', once: true },
        }
      )

      const beam = document.querySelector<HTMLElement>('.process-beam-fill')
      if (beam) {
        gsap.fromTo(
          beam,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            duration: 1.15,
            scrollTrigger: { trigger: '.process-grid', start: 'top 82%', once: true },
          }
        )
      }

      // Contact direct rows stagger
      gsap.fromTo(
        '.contact-direct',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-copy', start: 'top 84%', once: true },
        }
      )

      // Magnetic micro-interactions on desktop fine pointers
      if (isFinePointer) {
        const magnetics = gsap.utils.toArray<HTMLElement>('.magnetic')
        for (const el of magnetics) {
          const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
          const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
          const onMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect()
            const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22
            const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22
            xTo(dx)
            yTo(dy)
          }
          const onLeave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' })
          }
          el.addEventListener('pointermove', onMove)
          el.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            el.removeEventListener('pointermove', onMove)
            el.removeEventListener('pointerleave', onLeave)
          })
        }
      }
    }, root)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])

  // Project cards entrance & desktop parallax on filter change
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card')
      cards.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 44, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'power3.out',
            duration: 0.78,
            delay: (idx % 2) * 0.08,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          }
        )
        if (matchMedia('(min-width: 900px)').matches) {
          const frame = el.querySelector('.browser-frame')
          if (frame) {
            gsap.fromTo(
              frame,
              { y: 24 },
              {
                y: -10,
                ease: 'none',
                scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
              }
            )
          }
        }
      })
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [filter])

  // Service items smooth staggered entrance when switching tabs
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-item',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [serviceTab])

  const handleHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = heroRef.current.getBoundingClientRect()
    heroRef.current.style.setProperty('--hx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    heroRef.current.style.setProperty('--hy', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  const handleCardSpotlight = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--cx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    e.currentTarget.style.setProperty('--cy', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  const contactBody = () =>
    `Hello Ephraim,\n\nI'd like to discuss a project or service.\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service || 'Not sure yet'}\nBudget: ${form.budget || 'To be discussed'}\n\nDetails:\n${form.message}\n`

  const contact = (mode: 'email' | 'whatsapp') => {
    if (mode === 'whatsapp') {
      window.open(WHATSAPP + '?text=' + encodeURIComponent(contactBody()), '_blank', 'noopener,noreferrer')
      setContactStatus('Review your inquiry in WhatsApp and send it there.')
    } else {
      window.location.href =
        'mailto:' +
        EMAIL +
        '?subject=' +
        encodeURIComponent('Service inquiry — ' + (form.service || 'New inquiry')) +
        '&body=' +
        encodeURIComponent(contactBody())
      setContactStatus('Your email app may open a draft. Review and send it there.')
    }
  }

  return (
    <div ref={root} className="site" id="home">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" />

      <header className={'nav ' + (scrolled ? 'scrolled' : '')}>
        <div className="nav-inner">
          <Brand />
          <nav className={menu ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {NAV_SECTIONS.map((x) => {
              const id = x.toLowerCase()
              return (
                <a
                  href={'#' + id}
                  key={x}
                  className={activeSection === id ? 'active' : ''}
                  onClick={() => setMenu(false)}
                >
                  {x}
                </a>
              )
            })}
          </nav>
          <a className="nav-cta magnetic" href="#contact">
            Let&apos;s talk <ArrowUpRight size={17} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" ref={heroRef} onPointerMove={handleHeroPointer}>
          <div className="hero-grid" />
          <div className="hero-spotlight" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="hero-intro">
                <span className="availability">
                  <i /> Available for projects
                </span>
                <span>Accra, Ghana · Remote &amp; in-person</span>
              </div>
              <h1>
                <span className="hero-line">
                  <span>Ideas into</span>
                </span>
                <span className="hero-line">
                  <span className="accent-text">useful</span>
                </span>
                <span className="hero-line">
                  <span>
                    tech<span className="period">.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                I&apos;m <strong>Ephraim Twum-Ampofo</strong>, an independent software developer and PC specialist
                building thoughtful digital solutions, custom PC builds, device consultations and hardware care.
              </p>
              <div className="hero-cta">
                <a className="button primary magnetic" href="#work">
                  Explore my work <ArrowUpRight size={18} />
                </a>
                <a className="button outline magnetic" href="#services">
                  View all services <ArrowRight size={18} />
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <Suspense fallback={<div className="art-core" />}>
                <HeroArt />
              </Suspense>
            </div>
          </div>
          <div className="container hero-foot">
            <a href="#work" className="scroll-hint">
              <span>
                <ArrowDown size={16} />
              </span>{' '}
              Scroll to explore
            </a>
            <p className="hero-foot-meta">Software Engineering · Custom PCs · Hardware Care</p>
          </div>
        </section>

        <div className="capability-strip" aria-label="Core capabilities">
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
                  {capabilities.map((cap) => {
                    const Icon = CAPABILITY_ICONS[cap.icon]
                    return (
                      <React.Fragment key={dup + '-' + cap.label}>
                        <span>
                          <Icon size={16} /> {cap.label}
                        </span>
                        <i aria-hidden="true" />
                      </React.Fragment>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section id="work" className="work section">
          <div className="container">
            <div className="section-heading section-reveal">
              <div>
                <span className="section-kicker">
                  <span /> SELECTED WORK
                </span>
                <h2>
                  Built with <em>purpose.</em>
                </h2>
              </div>
              <p>
                From real-world products to interactive software demonstrations, explore six projects built around
                distinct business needs.
              </p>
            </div>
            <div className="work-filter" role="group" aria-label="Filter projects">
              {['All', 'Products', 'Demos'].map((x) => (
                <button
                  key={x}
                  onClick={() => setFilter(x)}
                  className={x === filter ? 'active' : ''}
                  aria-pressed={x === filter}
                >
                  {x === 'All'
                    ? 'All projects'
                    : x === 'Products'
                      ? 'Commercial & in development'
                      : 'Interactive demos'}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {displayedProjects.map((p) => (
                <ProjectCard
                  p={p}
                  key={p.id}
                  feature={p.id === 'vontrade' || p.id === 'storefront'}
                  onOpen={() => setSelected(p)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="services section">
          <div className="container services-layout">
            <div className="services-intro section-reveal">
              <span className="section-kicker">
                <span /> WHAT I DO
              </span>
              <h2>
                Technology for
                <br /> <em>real needs.</em>
              </h2>
              <p>
                From custom web software and automation to tailored PC builds, device sourcing and deep hardware
                cleaning—delivered remotely or in person.
              </p>
              <div className="service-tabs" role="tablist" aria-label="Filter services by category">
                {(
                  [
                    { id: 'all', label: 'All services', count: services.length },
                    { id: 'software', label: 'Software & digital', count: softwareServices.length },
                    { id: 'hardware', label: 'PC & hardware', count: hardwareServices.length },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={serviceTab === tab.id}
                    className={serviceTab === tab.id ? 'active' : ''}
                    onClick={() => switchServiceTab(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <small>{tab.count}</small>
                  </button>
                ))}
              </div>
              <a href="#contact" className="text-link">
                Discuss your needs <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="services-list" role="tabpanel">
              {displayedServices.map((s) => {
                const Icon = SERVICE_ICONS[s.icon]
                const isExpanded = expandedServiceId === s.id
                return (
                  <section
                    className={'service-item ' + (isExpanded ? 'expanded ' : '') + 'cat-' + s.category}
                    key={s.id}
                  >
                    <button
                      className="service-button"
                      onClick={() => setExpandedServiceId(isExpanded ? null : s.id)}
                      aria-expanded={isExpanded}
                      aria-controls={'service-' + s.id}
                    >
                      <span className="service-icon">
                        <Icon size={22} />
                      </span>
                      <span className="service-heading">
                        <h3>{s.title}</h3>
                        <span className="service-cat-label">
                          {s.category === 'hardware' ? 'PC & Hardware' : 'Software & Digital'}
                        </span>
                      </span>
                      <span className="service-toggle">{isExpanded ? <Minus size={19} /> : <Plus size={19} />}</span>
                    </button>
                    <div id={'service-' + s.id} className="service-panel" inert={!isExpanded}>
                      <div>
                        <p>{s.description}</p>
                        <div className="service-tags">
                          {s.items.map((item, idx) => (
                            <span key={item} style={{ '--i': idx } as React.CSSProperties}>
                              {item}
                            </span>
                          ))}
                        </div>
                        <div className="service-panel-foot">
                          <span className="service-mode">
                            <i /> {s.availability}
                          </span>
                          <button
                            type="button"
                            className="service-cta"
                            onClick={() => requestService(s.title)}
                          >
                            Request this service <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="container about-layout">
            <div className="about-visual-wrap">
              <div className="about-ring" aria-hidden="true" />
              <div className="about-visual">
                {PHOTO ? (
                  <>
                    <img className="portrait" src={PHOTO} alt="Portrait of Ephraim Twum-Ampofo" loading="lazy" />
                    <div className="portrait-vignette" aria-hidden="true" />
                    <div className="portrait-badge">
                      <span>Accra, Ghana</span>
                      <span>Software · PC Systems</span>
                    </div>
                  </>
                ) : (
                  <div className="identity-art">
                    <div className="about-orbit" />
                    <div className="identity-mark">
                      ET<span>.</span>
                    </div>
                    <div className="identity-caption">
                      <span>Ephraim Twum-Ampofo</span>
                      <span>Accra / Ghana</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="about-copy section-reveal">
              <span className="section-kicker">
                <span /> ABOUT ME
              </span>
              <h2>
                Curious by nature.
                <br />
                <em>Practical by design.</em>
              </h2>
              <p className="lead">
                I&apos;m a technology enthusiast, software developer and PC specialist focused on helping businesses
                and individuals work smarter.
              </p>
              <p>
                My work bridges both software and hardware—from website development, dashboards, automation and
                independent software projects to custom PC building, unbiased device consultations and deep system
                cleaning.
              </p>
              <p>
                Whether you need a web platform built from scratch, help finding the right machine for your budget, or
                a custom desktop assembled and tuned to run cool and quiet, my goal stays the same: reliable technology
                built around real use.
              </p>
              <div className="about-socials">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="magnetic">
                  <Github size={19} /> GitHub <ArrowUpRight size={15} />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="magnetic">
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} />
                </a>
                <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="magnetic">
                  <Send size={18} /> Telegram <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="process section">
          <div className="container">
            <div className="section-heading section-reveal">
              <div>
                <span className="section-kicker">
                  <span /> HOW I WORK
                </span>
                <h2>
                  From idea to <em>execution.</em>
                </h2>
              </div>
              <p>
                A structured, transparent workflow whether we are shipping software or building and tuning your PC.
              </p>
            </div>
            <div className="process-wrap">
              <div className="process-beam" aria-hidden="true">
                <div className="process-beam-fill" />
              </div>
              <div className="process-grid">
                {PROCESS_STEPS.map((s) => (
                  <article className="process-card" key={s.title} onPointerMove={handleCardSpotlight}>
                    <div className="process-head">
                      <div className="process-icon">
                        <s.icon size={23} />
                      </div>
                      <span className="process-num">{s.step}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="container contact-layout">
            <div className="contact-copy section-reveal">
              <span className="section-kicker">
                <span /> LET&apos;S CONNECT
              </span>
              <h2>
                Have a project
                <br /> <em>in mind?</em>
              </h2>
              <p>
                Tell me what you&apos;re building, upgrading, looking to buy or need cleaned—available remotely and in
                person.
              </p>
              <div className="contact-direct-row">
                <a className="contact-direct" href={'mailto:' + EMAIL}>
                  <Mail size={22} />
                  <span>
                    <small>Email</small>
                    <strong>{EMAIL}</strong>
                  </span>
                  <ArrowUpRight size={19} className="contact-arrow" />
                </a>
                <button
                  type="button"
                  className={'copy-btn ' + (copiedField === 'email' ? 'copied' : '')}
                  onClick={() => copyContact('email', EMAIL)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="contact-direct-row">
                <a className="contact-direct" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={22} />
                  <span>
                    <small>WhatsApp</small>
                    <strong>{PHONE}</strong>
                  </span>
                  <ArrowUpRight size={19} className="contact-arrow" />
                </a>
                <button
                  type="button"
                  className={'copy-btn ' + (copiedField === 'phone' ? 'copied' : '')}
                  onClick={() => copyContact('phone', PHONE)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="contact-location">
                <MapPin size={17} /> Accra, Ghana · Remote &amp; in-person services
              </div>
            </div>

            <form
              className={'inquiry section-reveal ' + (inquiryPulse ? 'pulse-highlight' : '')}
              onSubmit={(e) => {
                e.preventDefault()
                contact('email')
              }}
            >
              <h3>Tell me what you need</h3>
              <div className="two-fields">
                <label>
                  Name
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    maxLength={100}
                  />
                </label>
                <label>
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    maxLength={150}
                  />
                </label>
              </div>
              <label>
                What do you need?
                <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                  <option value="">Select a service</option>
                  <optgroup label="Software & digital">
                    {softwareServices.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="PC & hardware">
                    {hardwareServices.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </optgroup>
                  <option value="Other / not sure yet">Other / not sure yet</option>
                </select>
              </label>
              <label>
                Estimated budget (optional)
                <input
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  placeholder="Your budget or to be discussed"
                  maxLength={100}
                />
              </label>
              <label>
                Project or device details
                <textarea
                  required
                  rows={4}
                  maxLength={2500}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your goals, PC specs, budget or preferred format (remote / in-person)…"
                />
              </label>
              <button className="button primary magnetic" type="submit">
                Open email inquiry <ArrowUpRight size={19} />
              </button>
              <button
                className="button outline magnetic"
                type="button"
                onClick={(e) => {
                  if (e.currentTarget.form?.reportValidity()) contact('whatsapp')
                }}
              >
                Continue in WhatsApp <MessageCircle size={18} />
              </button>
              <p className="form-note">
                This form opens a draft in your email app or WhatsApp. Nothing is submitted automatically.
              </p>
              {contactStatus && (
                <p className="form-status" role="status">
                  {contactStatus}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <Brand footer />
          <div>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">
              Telegram <ArrowUpRight size={14} />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
          <a href="#home" className="back-top">
            Back to top <ChevronUp size={18} />
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Ephraim Twum-Ampofo</span>
          <span>Software Engineering · PC Building · Hardware Care</span>
        </div>
      </footer>

      {selected && <ProjectDialog p={selected} close={() => setSelected(null)} />}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
