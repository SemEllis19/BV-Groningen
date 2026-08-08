import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Clock,
  Trophy,
  GraduationCap,
  CalendarDays,
  Users,
  School,
  Heart,
  Handshake,
  Menu,
  X,
  Upload,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Video assets (real Pexels footage)
---------------------------------------------------------------- */
const VIDEO_HERO = 'https://videos.pexels.com/video-files/5390845/5390845-uhd_2732_1440_30fps.mp4'
const VIDEO_FREE_THROW = 'https://videos.pexels.com/video-files/8979098/8979098-hd_1920_1080_30fps.mp4'
const VIDEO_AERIAL_COURT = 'https://videos.pexels.com/video-files/36155205/15332764_2560_1440_30fps.mp4'
const VIDEO_NIGHT_GAME = 'https://videos.pexels.com/video-files/19570050/19570050-uhd_2560_1440_24fps.mp4'

/* ----------------------------------------------------------------
   Constants / Content
---------------------------------------------------------------- */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: "Programma's", href: '#programma' },
  { label: 'Cijfers', href: '#cijfers' },
  { label: 'Traject', href: '#traject' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_FULL = [
  {
    icon: GraduationCap,
    title: 'Jeugdacademie',
    text: 'Een doorlopende leerlijn van eerste dribbels tot competitieniveau, begeleid door gediplomeerde trainers.',
  },
  {
    icon: CalendarDays,
    title: 'Basketbalkampen & Clinics',
    text: 'Vakantiekampen en clinics voor alle niveaus — een laagdrempelige manier om kennis te maken met de sport.',
  },
  {
    icon: Users,
    title: 'Lidmaatschap & Teams',
    text: "Van mini's tot senioren: sluit je aan bij een team dat past bij jouw leeftijd en niveau.",
  },
  {
    icon: School,
    title: 'Schoolsportprogramma',
    text: 'Wij brengen basketbal het klaslokaal uit — gastlessen en toernooien in samenwerking met Groningse scholen.',
  },
  {
    icon: Heart,
    title: 'Buurtprogramma',
    text: "Laagdrempelig basketbal in de wijk, inclusief walking basketball en programma's voor alle achtergronden.",
  },
  {
    icon: Handshake,
    title: 'Vrijwilligers & Coaches',
    text: 'Word coach, scheidsrechter of vrijwilliger — wij leiden je op en investeren in jouw ontwikkeling.',
  },
]

const TICKER_ITEMS = [
  'ZA 14 APR · BV Groningen U18 vs Donar Academy · MartiniPlaza',
  'ZO 15 APR · Senioren 1 vs Fribo · Uitslag 78–71 WIN',
  'VR 20 APR · Inschrijving jeugdkamp geopend',
  'ZA 21 APR · BV Groningen U14 vs Aris Jeugd · Sporthal Kardinge',
]

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-deep">
              <Trophy className="h-5 w-5 text-primary" strokeWidth={2.4} />
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/50 transition" />
            </span>
            <span
              className={`font-display font-bold tracking-tight text-lg ${
                scrolled ? 'text-ink' : 'text-white'
              } transition-colors`}
            >
              BV Groningen
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-tight lift-on-hover ${
                  scrolled ? 'text-ink/70 hover:text-primary' : 'text-white/90 hover:text-white'
                } transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
          >
            Meld je aan
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-bold text-xl text-ink">BV Groningen</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full"
          >
            Meld je aan
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero — asymmetric split (video bg, text bottom-left, floating scoreboard card)
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.8,
        stagger: 0.12,
      })
      gsap.from('.hero-score-card', { x: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.6 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline preload="auto" className="w-full h-full object-cover">
          <source src={VIDEO_HERO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/70 via-transparent to-transparent" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-end">
        <div className="px-6 sm:px-10 lg:px-16 pt-32 pb-16 max-w-7xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            {/* Left: headline */}
            <div className="max-w-2xl text-left">
              <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-white/70 mb-6">
                Basketbalvereniging Groningen
              </p>
              <h1 className="font-display font-extrabold text-white leading-[0.95] tracking-tight">
                <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl">Basketbal, dichtbij</span>
                <span
                  className="hero-line-2 block font-serif italic font-medium text-primary-light text-6xl sm:text-7xl md:text-8xl mt-2"
                  style={{ lineHeight: '0.92' }}
                >
                  en voor iedereen.
                </span>
              </h1>
              <p className="hero-meta max-w-xl text-white/75 text-base sm:text-lg mt-8 leading-relaxed">
                Van je eerste dribbel tot competitieniveau — BV Groningen is dé basketbalclub van de stad.
                <span className="text-white"> Iedereen is welkom op het veld.</span>
              </p>
              <div className="hero-cta mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-7 py-4 rounded-full shadow-2xl shadow-primary/40"
                >
                  Meld je aan
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="tel:+31501234567"
                  className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full"
                >
                  <Phone className="h-4 w-4" />
                  +31 50 123 4567
                </a>
              </div>
            </div>

            {/* Right: floating scoreboard card */}
            <div className="hero-score-card w-full lg:w-80 glass-dark border border-white/15 rounded-4xl p-6 shrink-0">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light">Volgende wedstrijd</span>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              </div>
              <p className="font-display font-bold text-xl text-white leading-tight">BV Groningen U18</p>
              <p className="font-serif italic text-white/60 text-lg -mt-1">vs Donar Academy</p>
              <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-white/40">Datum</p>
                  <p className="font-display font-semibold text-white text-sm">Za 14 apr, 15:00</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-white/40">Locatie</p>
                  <p className="font-display font-semibold text-white text-sm">MartiniPlaza</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Live fixture ticker — scrolling marquee strip
---------------------------------------------------------------- */
function LiveTicker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="relative bg-deep border-y border-white/10 py-3 overflow-hidden">
      <div className="ticker-track flex items-center gap-10 whitespace-nowrap" style={{ animation: 'ticker-scroll 28s linear infinite' }}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature widget — Jeugdtraject Shuffler
---------------------------------------------------------------- */
function JeugdtrajectShuffler() {
  const items = [
    { tag: 'U10', label: 'Bewegen & basisvaardigheden', temp: '2j' },
    { tag: 'U14', label: 'Techniek & teamtactiek', temp: '3j' },
    { tag: 'U18', label: 'Wedstrijdritme & doorstroom', temp: '4j' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-40 w-full">
      {stack.map((item, i) => {
        const offset = i
        const total = stack.length
        return (
          <div
            key={item.tag}
            style={{
              transform: `translate(${offset * 12}px, ${offset * 12}px) scale(${1 - offset * 0.05})`,
              zIndex: total - offset,
              opacity: 1 - offset * 0.25,
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-white/95 rounded-3xl p-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="font-mono text-xs text-muted">{item.temp}</span>
            </div>
            <div className="mt-3 font-display text-base font-semibold text-ink leading-tight">{item.label}</div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Signature widget — dark gym-night swish (Wedstrijddag)
---------------------------------------------------------------- */
function MatchDaySwish() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(7)

  const statuses = [
    { text: 'Rustig tempo · warming-up', label: 'Warmup', tone: 'primary' },
    { text: 'Time-out · coach bespreekt', label: 'Time-out', tone: 'accent' },
    { text: 'Laatste minuut · druk erop', label: 'Live', tone: 'primary' },
    { text: 'Eindsignaal · winst binnen', label: 'Eindstand', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Eindstand') {
          setCount((c) => c + 1)
        }
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const balls = [
    { left: '15%', delay: '0.0s', dur: '2.6s', size: 13 },
    { left: '30%', delay: '1.3s', dur: '3.0s', size: 10 },
    { left: '48%', delay: '0.6s', dur: '2.8s', size: 15 },
    { left: '65%', delay: '1.8s', dur: '2.4s', size: 11 },
    { left: '82%', delay: '0.9s', dur: '3.1s', size: 14 },
  ]

  const ripples = [
    { left: '25%', delay: '0.2s' },
    { left: '55%', delay: '1.0s' },
    { left: '80%', delay: '1.8s' },
  ]

  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-400' : status.tone === 'accent' ? 'text-accent' : 'text-primary-light'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-400' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary-light'

  return (
    <div
      className="relative h-full min-h-[220px] w-full rounded-3xl overflow-hidden border border-primary/25"
      style={{ background: 'linear-gradient(180deg, #241012 0%, #170a0b 70%, #0d0506 100%)' }}
    >
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-accent/10 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Trophy className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">Wedstrijddag Live</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-white tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">vandaag</span>
        </div>
      </div>

      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="1" width="400" height="3" fill="#FFFFFF" fillOpacity="0.55" />
        <ellipse cx="200" cy="10" rx="60" ry="4" fill="none" stroke="#D62828" strokeWidth="2.5" />
        {[150, 168, 186, 200, 214, 232, 250].map((x) => (
          <line key={x} x1={x} y1="12" x2={x < 200 ? x - 6 : x + 6} y2="19" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        ))}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {balls.map((d, i) => (
          <svg
            key={i}
            className="absolute top-0"
            style={{
              left: d.left,
              width: `${d.size}px`,
              height: `${d.size}px`,
              animation: `rain-fall ${d.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${d.delay} infinite`,
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
              transform: 'translateX(-50%)',
            }}
            viewBox="0 0 24 24"
          >
            <defs>
              <radialGradient id={`ball-${i}`} cx="35%" cy="30%">
                <stop offset="0%" stopColor="#E85C5C" />
                <stop offset="55%" stopColor="#D62828" />
                <stop offset="100%" stopColor="#A81F1F" />
              </radialGradient>
            </defs>
            <circle cx="12" cy="12" r="10" fill={`url(#ball-${i})`} />
            <path d="M2 12 H22 M12 2 V22 M4.5 4.5 C8 8 8 16 4.5 19.5 M19.5 4.5 C16 8 16 16 19.5 19.5" stroke="#0D0D0D" strokeOpacity="0.55" strokeWidth="0.8" fill="none" />
          </svg>
        ))}
      </div>

      <svg className="absolute bottom-9 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
        <path d="M0,10 L200,10" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" />
        <path d="M80,10 A20,10 0 0 1 120,10" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
      </svg>

      <div className="absolute bottom-[34px] left-3 right-3 h-2">
        {ripples.map((r, i) => (
          <span
            key={i}
            className="absolute top-0 -translate-x-1/2 rounded-full border border-accent/50"
            style={{ left: r.left, width: '4px', height: '4px', animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }}
          />
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>{status.label}</span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.4); opacity: 0.9; }
          80%  { transform: translateX(-50%) scale(3.5); opacity: 0; }
          100% { transform: translateX(-50%) scale(3.5); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Scheduler widget — Proeftraining
---------------------------------------------------------------- */
function ProeftrainingScheduler() {
  const days = ['M', 'D', 'W', 'D', 'V', 'Z', 'Z']
  const [step, setStep] = useState(0)
  const activeDay = 2

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 5)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 0:
        return { x: 8, y: 100, opacity: 0 }
      case 1:
        return { x: 60, y: 54, opacity: 1 }
      case 2:
        return { x: 60 + activeDay * 34, y: 54, opacity: 1 }
      case 3:
        return { x: 60 + activeDay * 34, y: 54, opacity: 1 }
      case 4:
        return { x: 126, y: 118, opacity: 1 }
      default:
        return { x: 8, y: 100, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-full min-h-[220px] w-full bg-white rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Week 14 · April</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">
          Boeking
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((d, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-background text-ink'
            }`}
          >
            <span className="font-mono text-[9px] text-muted">{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 7}</span>
          </div>
        ))}
      </div>

      <button
        className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${
          step === 4 ? 'bg-accent text-white scale-[1.02] shadow-md shadow-accent/30' : 'bg-divider/40 text-muted'
        }`}
      >
        {step >= 3 ? '✓ Proefles bevestigd' : 'Kies een dag'}
      </button>

      <div
        className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px`, opacity: cursorPos.opacity, transform: step === 3 ? 'scale(0.85)' : 'scale(1)' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#1A1A1A" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Programs Bento — merges services + interactive widgets into one
   asymmetric dark grid (replaces the old separate Features/Grid sections)
---------------------------------------------------------------- */
function ProgramsBento() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const [jeugd, kampen, lidmaatschap, school, buurt, vrijwilligers] = SERVICES_FULL

  return (
    <section id="programma" ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden rounded-t-6xl">
      <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover opacity-[0.07]">
        <source src={VIDEO_AERIAL_COURT} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-deep/85" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ Alles bij de club</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
            Het complete programma,
            <span className="block font-serif italic font-medium text-primary">onder één net.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[170px] [grid-auto-flow:dense]">
          {/* Featured: Jeugdacademie (large) */}
          <div className="bento-tile md:col-span-2 md:row-span-2 bg-white/[0.04] border border-white/10 rounded-4xl p-7 flex flex-col justify-between hover:border-primary/40 transition-colors">
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center">
                <jeugd.icon className="h-5 w-5 text-primary" strokeWidth={2} />
              </div>
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">01</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl mb-2">{jeugd.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed mb-5 max-w-sm">{jeugd.text}</p>
              <JeugdtrajectShuffler />
            </div>
          </div>

          {/* Signature: Wedstrijddag (tall) */}
          <div className="bento-tile md:row-span-2 flex flex-col">
            <MatchDaySwish />
          </div>

          {/* Small tiles */}
          {[kampen, lidmaatschap, school, buurt].map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="bento-tile bg-white/[0.04] border border-white/10 rounded-4xl p-6 hover:border-primary/40 hover:bg-white/[0.06] transition-colors">
                <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
                  <Icon className="h-4.5 w-4.5 text-primary" strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-base mb-1.5">{svc.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{svc.text}</p>
              </div>
            )
          })}

          {/* Scheduler: Proeftraining (wide) */}
          <div className="bento-tile md:col-span-2 bg-white/[0.04] border border-white/10 rounded-4xl p-6 flex flex-col sm:flex-row gap-5 items-stretch hover:border-primary/40 transition-colors">
            <div className="flex-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-light">Instappen</span>
              <h3 className="font-display font-bold text-xl mt-2 mb-2">Proeftraining</h3>
              <p className="text-white/55 text-sm leading-relaxed">Kom gratis meetrainen — geen verplichtingen, gewoon een bal en sportkleding.</p>
            </div>
            <div className="w-full sm:w-56 shrink-0">
              <ProeftrainingScheduler />
            </div>
          </div>

          {/* Vrijwilligers (small) */}
          <div className="bento-tile bg-white/[0.04] border border-white/10 rounded-4xl p-6 hover:border-primary/40 hover:bg-white/[0.06] transition-colors">
            <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
              <vrijwilligers.icon className="h-4.5 w-4.5 text-primary" strokeWidth={2} />
            </div>
            <h3 className="font-display font-bold text-base mb-1.5">{vrijwilligers.title}</h3>
            <p className="text-white/50 text-xs leading-relaxed">{vrijwilligers.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) {
                requestAnimationFrame(animate)
              } else {
                setCount(target)
              }
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={elemRef}>{count}</span>
}

/* ----------------------------------------------------------------
   Scoreboard — full-bleed stat band (replaces bordered pillar-card grid)
---------------------------------------------------------------- */
function Scoreboard() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { target: 500, suffix: '+', label: 'jeugdleden actief' },
    { target: 25, suffix: '+', label: 'teams in de competitie' },
    { target: 80, suffix: '+', label: 'coaches & vrijwilligers' },
  ]

  return (
    <section id="cijfers" ref={ref} className="relative bg-ink text-white py-20 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary-light">╱ De club in cijfers</span>
        </div>
        <div
          className={`flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-white/15 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {stats.map((s, i) => (
            <div key={i} className="flex-1 text-center px-8 py-6 sm:py-0">
              <div className="font-display font-extrabold text-6xl sm:text-7xl tabular-nums leading-none">
                <CountUp target={s.target} duration={1800 + i * 200} />
                <span className="font-serif italic text-primary-light">{s.suffix}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/50 mt-4">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pathway — click-driven tabs (replaces scroll-driven sticky stack)
---------------------------------------------------------------- */
function Pathway() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pathway-reveal', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      title: 'Kennismaking',
      tagline: 'Kom gratis meetrainen.',
      text: 'Meld je aan voor een gratis proeftraining bij het team van jouw leeftijd. Geen verplichtingen — gewoon een bal, sportschoenen en zin in basketbal.',
      video: VIDEO_FREE_THROW,
      meta: 'Instappen',
    },
    {
      num: '02',
      title: 'Team & Traject',
      tagline: 'Wij vinden jouw plek.',
      text: 'Op basis van leeftijd en niveau stellen we samen met de trainers het juiste team en trainingsschema vast.',
      video: VIDEO_AERIAL_COURT,
      meta: 'Team',
    },
    {
      num: '03',
      title: 'Wedstrijden & Community',
      tagline: 'Onderdeel van de club.',
      text: 'Van eerste wedstrijd tot seizoensafsluiting — je maakt deel uit van een hechte basketbalcommunity, op en naast het veld.',
      video: VIDEO_NIGHT_GAME,
      meta: 'Erbij',
    },
  ]

  return (
    <section id="traject" ref={sectionRef} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="pathway-reveal max-w-3xl mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Zo werkt het</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Drie stappen.
            <span className="block font-serif italic font-medium text-primary-dark">Naar het veld.</span>
          </h2>
        </div>

        <div className="pathway-reveal grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left: tab list / accordion */}
          <div className="flex flex-col gap-3">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`text-left rounded-3xl border transition-all duration-500 overflow-hidden ${
                  active === idx ? 'border-primary/50 bg-primary/5 shadow-lg shadow-primary/10' : 'border-divider bg-surface hover:border-primary/25'
                }`}
              >
                <div className="p-6 flex items-center gap-5">
                  <span
                    className={`font-display font-extrabold text-3xl transition-colors ${
                      active === idx ? 'text-primary' : 'text-ink/15'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{step.meta}</p>
                    <h3 className="font-display font-bold text-xl text-ink mt-0.5">{step.title}</h3>
                  </div>
                  <ArrowRight className={`h-5 w-5 shrink-0 transition-transform ${active === idx ? 'text-primary translate-x-0.5' : 'text-ink/20'}`} />
                </div>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: active === idx ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6">
                      <p className="font-serif italic text-primary-dark text-lg mb-2">{step.tagline}</p>
                      <p className="text-muted text-sm leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: swapping video panel */}
          <div className="relative rounded-6xl overflow-hidden min-h-[360px] lg:min-h-full bg-deep">
            <video key={active} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 w-full h-full object-cover">
              <source src={steps[active].video} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-deep/20" />
            <div className="absolute top-5 left-5 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5 shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Stap {steps[active].num}</span>
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-white/70">
              {steps[active].num} / BV Groningen
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact Form (with folded-in trust badges)
---------------------------------------------------------------- */
function Field({ label, type = 'text', required, value, onChange }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
      />
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', zip: '', message: '' })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const dropRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const handleFiles = (newFiles) => {
    setFiles((prev) => [...prev, ...Array.from(newFiles)].slice(0, 5))
  }

  const badges = [
    { Icon: ShieldCheck, title: 'Erkende Jeugdopleiding' },
    { Icon: Award, title: 'Community Partner' },
    { Icon: Clock, title: 'Elke Week Training' },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ Contact</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Klaar om
              <span className="block font-serif italic font-medium text-primary-dark">mee te trainen?</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              Meld je aan voor een gratis proeftraining of stel je vraag — we reageren binnen enkele dagen.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {badges.map(({ Icon, title }, i) => (
                <div key={i} className="bg-white border border-divider rounded-2xl p-3 text-center">
                  <Icon className="h-4 w-4 text-primary mx-auto mb-2" strokeWidth={1.8} />
                  <p className="text-[11px] font-medium text-ink leading-tight">{title}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <a href="tel:+31501234567" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Bel ons</span>
                  <span className="font-display font-semibold text-ink text-lg">+31 50 123 4567</span>
                </span>
              </a>

              <a href="mailto:info@bvgroningen.nl" className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Mail className="h-5 w-5 text-primary group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Mail ons</span>
                  <span className="font-display font-semibold text-ink text-lg">info@bvgroningen.nl</span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Thuisbasis</span>
                  <span className="font-display font-semibold text-ink text-lg">MartiniPlaza, Groningen</span>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Naam" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="E-mailadres" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <Field label="Telefoonnummer" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                    <Field label="Postcode" value={form.zip} onChange={(v) => setForm({ ...form, zip: v })} />
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">Je bericht *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      placeholder="Vertel ons iets over jezelf of je vraag..."
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>

                  <div
                    ref={dropRef}
                    onDragOver={(e) => {
                      e.preventDefault()
                      dropRef.current?.classList.add('!border-primary', '!bg-primary/5')
                    }}
                    onDragLeave={() => {
                      dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      dropRef.current?.classList.remove('!border-primary', '!bg-primary/5')
                      handleFiles(e.dataTransfer.files)
                    }}
                    className="mt-5 border-2 border-dashed border-divider rounded-3xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  >
                    <input type="file" multiple id="file-up" className="hidden" onChange={(e) => handleFiles(e.target.files)} accept="image/*" />
                    <label htmlFor="file-up" className="cursor-pointer block">
                      <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
                      <p className="font-display font-semibold text-ink text-sm">Voeg een foto of screenshot toe</p>
                      <p className="text-xs text-muted mt-1">Klik of sleep bestanden hierheen (max 5)</p>
                      {files.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 justify-center">
                          {files.map((f, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 bg-primary/10 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono">
                              <CheckCircle2 className="h-3 w-3" />
                              {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We reageren binnen enkele dagen. Velden met * zijn verplicht.</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50"
                    >
                      {status === 'sending' ? 'Versturen...' : 'Versturen'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">Bedankt voor je aanmelding</h3>
                  <p className="text-muted max-w-md mx-auto">We nemen binnen enkele dagen contact met je op.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-white rounded-t-6xl mt-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            Basketbal voor
            <span className="font-serif italic font-medium text-primary block">heel Groningen.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-white/50 max-w-md">BV Groningen — dé basketbalclub van de stad, voor elk niveau en elke leeftijd.</p>
            <a href="#contact" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto">
              Meld je aan
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display font-bold text-lg">BV Groningen</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Basketbalvereniging met een actieve jeugdacademie en buurtprogramma's, middenin de stad Groningen.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mt-6">KVK: 12345678</p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Programma's</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <a href="#programma" className="text-white/65 hover:text-primary transition text-sm">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Club</p>
            <ul className="space-y-2.5">
              <li><a href="#cijfers" className="text-white/65 hover:text-primary transition text-sm">Cijfers</a></li>
              <li><a href="#traject" className="text-white/65 hover:text-primary transition text-sm">Traject</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary transition text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a href="tel:+31501234567" className="text-white/65 hover:text-primary transition text-sm">
                  +31 50 123 4567
                </a>
              </li>
              <li>
                <a href="mailto:info@bvgroningen.nl" className="text-white/65 hover:text-primary transition text-sm">
                  info@bvgroningen.nl
                </a>
              </li>
              <li className="text-white/65 text-sm">Groningen, NL</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">Klaar voor het seizoen</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary transition">Privacybeleid</Link>
            <Link to="/terms" className="hover:text-primary transition">Voorwaarden</Link>
            <span>© 2026 BV Groningen</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <LiveTicker />
        <ProgramsBento />
        <Scoreboard />
        <Pathway />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
