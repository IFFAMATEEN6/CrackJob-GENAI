import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import './landing.scss'

// ── Tiny scroll-reveal hook (no external animation library needed) ──────────
function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children }) => {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

// ── Logo mark ─────────────────────────────────────────────────────────────
const Logo = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className="logo-mark">
    <defs>
      <linearGradient id="cj-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ff2d78" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="11" fill="url(#cj-grad)" />
    <circle cx="20" cy="20" r="10.5" stroke="white" strokeOpacity="0.9" strokeWidth="2" />
    <path d="M21.5 10.5 15 21h5l-1.5 8.5L25 19h-5l1.5-8.5z" fill="white" />
  </svg>
)

// ── Icons ─────────────────────────────────────────────────────────────────
const Icon = {
  resume: (<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>),
  match: (<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" /><path d="M8 12.5l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  questions: (<svg viewBox="0 0 24 24" fill="none"><path d="M12 17v.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.9.4-1.5 1-1.5 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" /></svg>),
  gaps: (<svg viewBox="0 0 24 24" fill="none"><path d="M4 19V10M12 19V5M20 19v-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>),
  plan: (<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4.5" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M3.5 9h17M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>),
  lock: (<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>),
  upload: (<svg viewBox="0 0 24 24" fill="none"><path d="M12 15V4M8 8l4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>),
  spark: (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" /></svg>),
  arrow: (<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  check: (<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  cross: (<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>),
  chevron: (<svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  clock: (<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" /><path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>),
}

const AREAS = [
  { icon: Icon.match, title: 'Job Match Score', copy: 'Our AI compares your resume and profile directly against the job description, so you know your fit before you apply.' },
  { icon: Icon.questions, title: 'Technical Questions', copy: 'Role-specific technical questions generated from the actual posting — not a generic bank of 100 recycled questions.' },
  { icon: Icon.resume, title: 'Behavioral Questions', copy: 'Likely behavioral questions paired with the interviewer\u2019s intent, so you understand what they\u2019re really asking.' },
  { icon: Icon.gaps, title: 'Skill Gap Detection', copy: 'See exactly which skills are missing from your profile, ranked by how much each one matters for this role.' },
  { icon: Icon.plan, title: 'Prep Roadmap', copy: 'A day-by-day plan telling you what to study and when, built around your real gaps \u2014 not a generic checklist.' },
]

const SPOTLIGHTS = [
  {
    tag: 'Resume Intelligence',
    title: 'Turn your resume into real insight',
    copy: 'Upload a PDF or just describe your experience \u2014 CrackJob reads what you\u2019ve actually done and lines it up against the role, so you get a match score grounded in your real background, not keyword guesses.',
    bullets: ['Works with a resume, a self-description, or both', 'No fake qualifications ever added', 'Understands context, not just keywords'],
  },
  {
    tag: 'Question Generation',
    title: 'Questions built from the actual job post',
    copy: 'Every question is generated from the specific job description you pasted in \u2014 each one comes with the interviewer\u2019s likely intention and guidance on how to answer it well.',
    bullets: ['Technical & behavioral questions, tailored', 'See the "why" behind every question', 'Practice answers before the real thing'],
  },
  {
    tag: 'Prep Planning',
    title: 'A study plan, not just a list',
    copy: 'Instead of a wall of questions to guess your way through, CrackJob gives you a day-by-day roadmap \u2014 prioritized by the skill gaps that matter most for this specific role.',
    bullets: ['Focused daily tasks, not overwhelm', 'Built around your real gaps', 'Know exactly where to start'],
  },
]

const COMPARISON = {
  with: [
    'Know your match score before you apply',
    'Practice real, role-specific questions',
    'Know exactly which skills to brush up on',
    'Walk in with a day-by-day study plan',
  ],
  without: [
    'Guessing what they might ask',
    'Generic answers that don\u2019t stand out',
    'Discovering skill gaps mid-interview',
    'Winging it and hoping for the best',
  ],
}

const FAQS = [
  { q: 'Is CrackJob free to use?', a: 'Yes. Create an account and generate your interview prep report at no cost.' },
  { q: 'What do I need to get started?', a: 'Just a job description, plus either your resume (PDF) or a short self-description of your experience.' },
  { q: 'Is my resume data kept private?', a: 'Your resume and description are used only to generate your personalized report.' },
  { q: 'What exactly do I get in my report?', a: 'A job match score, tailored technical and behavioral questions, a skill gap breakdown, and a day-by-day preparation plan.' },
  { q: 'How long does it take?', a: 'Usually under a minute from submitting your details to seeing your full report.' },
]

const CHIPS = ['Resume Parsing', 'AI Match Score', 'Node.js', 'React', 'MongoDB', 'Gemini AI']

// ── Decorative hero illustration ─────────────────────────────────────────
const HeroIllustration = () => (
  <svg viewBox="0 0 320 260" fill="none" className="hero-illustration">
    <defs>
      <linearGradient id="doc-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1c2230" />
        <stop offset="100%" stopColor="#161b22" />
      </linearGradient>
      <linearGradient id="lens-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ff2d78" />
      </linearGradient>
    </defs>
    <circle cx="160" cy="120" r="108" stroke="#2a3348" strokeWidth="1.2" strokeDasharray="4 7" />
    <g>
      <rect x="86" y="42" width="120" height="156" rx="10" fill="url(#doc-grad)" stroke="#2a3348" strokeWidth="1.4" />
      <rect x="104" y="66" width="60" height="8" rx="4" fill="#8b5cf6" opacity="0.9" />
      <rect x="104" y="84" width="84" height="6" rx="3" fill="#2a3348" />
      <rect x="104" y="98" width="84" height="6" rx="3" fill="#2a3348" />
      <rect x="104" y="112" width="60" height="6" rx="3" fill="#2a3348" />
      <rect x="104" y="134" width="84" height="6" rx="3" fill="#2a3348" />
      <rect x="104" y="148" width="70" height="6" rx="3" fill="#2a3348" />
      <rect x="104" y="162" width="84" height="6" rx="3" fill="#2a3348" />
    </g>
    <g className="hero-illustration__lens">
      <circle cx="214" cy="150" r="34" fill="rgba(139,92,246,0.08)" stroke="url(#lens-grad)" strokeWidth="3.5" />
      <line x1="238" y1="174" x2="262" y2="198" stroke="url(#lens-grad)" strokeWidth="7" strokeLinecap="round" />
      <path d="M199 150l10 10 18-20" stroke="#3fb950" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path className="hero-illustration__spark hero-illustration__spark--a" d="M54 74l3.4 8.6L66 86l-8.6 3.4L54 98l-3.4-8.6L42 86l8.6-3.4z" fill="#ff2d78" />
    <path className="hero-illustration__spark hero-illustration__spark--b" d="M258 60l2.6 6.4L267 69l-6.4 2.6L258 78l-2.6-6.4L249 69l6.4-2.6z" fill="#8b5cf6" />
    <circle className="hero-illustration__spark hero-illustration__spark--c" cx="62" cy="180" r="5" fill="#3fb950" opacity="0.8" />
  </svg>
)

const Wave = ({ flip = false }) => (
  <svg className={`wave ${flip ? 'wave--flip' : ''}`} viewBox="0 0 1440 90" preserveAspectRatio="none">
    <path d="M0 40 C 240 90 480 0 720 30 C 960 60 1200 10 1440 45 L1440 90 L0 90 Z" fill="currentColor" />
  </svg>
)

// Mini mock of your real q-card component, reused here purely as a visual
const QuestionMock = () => (
  <div className="mock-card">
    <div className="mock-card__q">
      <span className="mock-card__idx">Q3</span>
      <p>How would you handle a race condition in your Node.js authentication flow?</p>
    </div>
    <div className="mock-card__tag mock-card__tag--intent">Tests: async reasoning</div>
    <div className="mock-card__tag mock-card__tag--answer">Cover: mutex pattern, idempotency</div>
  </div>
)

// Mini mock of your real roadmap-day component
const RoadmapMock = () => (
  <div className="mock-card mock-card--roadmap">
    {[1, 2, 3].map((d) => (
      <div className="mock-roadmap-day" key={d}>
        <span className="mock-roadmap-day__dot" />
        <div>
          <span className="mock-roadmap-day__badge">Day {d}</span>
          <p>{d === 1 ? 'System design fundamentals' : d === 2 ? 'Mock behavioral round' : 'Company-specific deep dive'}</p>
        </div>
      </div>
    ))}
  </div>
)

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button className="faq-item__q" onClick={() => setOpen((o) => !o)}>
        {q}
        <span className="faq-item__chevron">{Icon.chevron}</span>
      </button>
      <div className="faq-item__a">
        <p>{a}</p>
      </div>
    </div>
  )
}

const Landing = () => {
  return (
    <main className="landing">
      <div className="landing-bg" aria-hidden="true">
        <div className="landing-bg__grid" />
        <div className="landing-bg__blob landing-bg__blob--1" />
        <div className="landing-bg__blob landing-bg__blob--2" />
        <div className="landing-bg__blob landing-bg__blob--3" />
      </div>

      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <header className="landing-nav">
        <div className="landing-nav__inner">
          <div className="landing-nav__brand">
            <Logo />
            CrackJob
          </div>
          <nav className="landing-nav__links">
            <a href="#features">Features</a>
            <a href="#spotlight">How it helps</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="landing-nav__actions">
            <Link to="/login" className="link-button">Sign In</Link>
            <Link to="/register" className="button button--sm">Sign Up</Link>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow">
            <span className="pill">{Icon.spark} AI-Powered Interview Prep</span>
          </Reveal>

          <Reveal as="h1" delay={80} className="hero__title">
            Walk into your next interview
            <span className="accent"> already prepared.</span>
          </Reveal>

          <Reveal delay={160} className="hero__subtitle">
            CrackJob reads your resume and the job description, then builds your
            match score, likely questions, skill gaps, and a day-by-day prep plan \u2014
            all in under a minute.
          </Reveal>

          <Reveal delay={240} className="hero__actions">
            <Link to="/register" className="button">
              Get Started Free {Icon.arrow}
            </Link>
            <Link to="/login" className="link-button link-button--lg">Sign In</Link>
          </Reveal>
          <Reveal delay={280} className="hero__note">No credit card required</Reveal>

          <Reveal delay={340} className="hero__chips">
            {CHIPS.map((c) => (<span key={c} className="chip">{c}</span>))}
          </Reveal>
        </div>

        <Reveal delay={200} className="hero__visual">
          <HeroIllustration />
          <div className="preview-card">
            <div className="preview-card__dots"><span /><span /><span /></div>
            <div className="preview-card__row">
              <div className="preview-card__label">Match Score</div>
              <div className="preview-card__ring">82%</div>
            </div>
            <div className="preview-card__bars">
              <div className="preview-bar"><span style={{ width: '86%' }} /></div>
              <div className="preview-bar"><span style={{ width: '64%' }} /></div>
              <div className="preview-bar"><span style={{ width: '92%' }} /></div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Honest "stat" style row (no fake numbers, just what you get) ── */}
      <Reveal className="stat-row">
        <div className="stat-row__item">
          <span className="stat-row__value">4</span>
          <span className="stat-row__label">outputs from one scan</span>
        </div>
        <div className="stat-row__divider" />
        <div className="stat-row__item">
          <span className="stat-row__value">&lt;60s</span>
          <span className="stat-row__label">to your full report</span>
        </div>
        <div className="stat-row__divider" />
        <div className="stat-row__item">
          <span className="stat-row__value">$0</span>
          <span className="stat-row__label">to get started</span>
        </div>
      </Reveal>

      <Wave />

      {/* ── Feature areas (numbered breakdown) ────────────────────────── */}
      <section id="features" className="areas">
        <Reveal as="p" className="eyebrow-label">what you get</Reveal>
        <Reveal as="h2" delay={60} className="section-title">
          Everything you need to <span className="accent">crack the interview</span>
        </Reveal>
        <Reveal as="p" delay={120} className="section-subtitle">
          One scan of your resume and the job post. Five things back.
        </Reveal>

        <div className="areas__grid">
          {AREAS.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="area-card">
              <span className="area-card__num">Area {String(i + 1).padStart(2, '0')}</span>
              <div className="area-card__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Alternating spotlight sections ────────────────────────────── */}
      <section id="spotlight" className="spotlight">
        <Reveal as="p" className="eyebrow-label">under the hood</Reveal>
        <Reveal as="h2" delay={60} className="section-title">
          Meet your <span className="accent">AI interview coach</span>
        </Reveal>

        {SPOTLIGHTS.map((s, i) => (
          <div className={`spotlight-row ${i % 2 === 1 ? 'spotlight-row--reverse' : ''}`} key={s.title}>
            <Reveal className="spotlight-row__copy">
              <span className="pill pill--muted">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.copy}</p>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}><span className="spotlight-row__check">{Icon.check}</span>{b}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="spotlight-row__visual">
              {i === 0 && (
                <div className="preview-card preview-card--static">
                  <div className="preview-card__dots"><span /><span /><span /></div>
                  <div className="preview-card__row">
                    <div className="preview-card__label">Match Score</div>
                    <div className="preview-card__ring">82%</div>
                  </div>
                  <div className="preview-card__bars">
                    <div className="preview-bar"><span style={{ width: '86%' }} /></div>
                    <div className="preview-bar"><span style={{ width: '64%' }} /></div>
                  </div>
                </div>
              )}
              {i === 1 && <QuestionMock />}
              {i === 2 && <RoadmapMock />}
            </Reveal>
          </div>
        ))}
      </section>

      <Wave flip />

      {/* ── Comparison ─────────────────────────────────────────────────── */}
      <section className="compare">
        <Reveal as="p" className="eyebrow-label">the difference</Reveal>
        <Reveal as="h2" delay={60} className="section-title">
          Prepared, <span className="accent">vs winging it</span>
        </Reveal>

        <div className="compare__grid">
          <Reveal className="compare-card compare-card--good">
            <h3>With CrackJob</h3>
            <ul>
              {COMPARISON.with.map((c) => (
                <li key={c}><span className="compare-card__icon compare-card__icon--good">{Icon.check}</span>{c}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="compare-card compare-card--bad">
            <h3>Without prep</h3>
            <ul>
              {COMPARISON.without.map((c) => (
                <li key={c}><span className="compare-card__icon compare-card__icon--bad">{Icon.cross}</span>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section id="faq" className="faq">
        <Reveal as="p" className="eyebrow-label">good to know</Reveal>
        <Reveal as="h2" delay={60} className="section-title">
          Frequently asked <span className="accent">questions</span>
        </Reveal>

        <div className="faq__list">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <FaqItem q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <Reveal as="section" className="cta">
        <div className="cta__glow" />
        <h2>Ready to walk in prepared?</h2>
        <p>Create your free account and generate your first interview strategy today.</p>
        <Link to="/register" className="button button--lg">
          Create Free Account {Icon.arrow}
        </Link>
      </Reveal>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="landing-footer">
        <div className="landing-footer__top">
          <div className="landing-footer__brand">
            <div className="landing-nav__brand">
              <Logo size={30} />
              CrackJob
            </div>
            <p>AI-powered interview prep, built from your resume and the job you actually want.</p>
          </div>

          <div className="landing-footer__col">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#spotlight">How it helps</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="landing-footer__col">
            <h4>Account</h4>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Sign Up</Link>
          </div>
        </div>

        <div className="landing-footer__bottom">
          <p>&copy; {new Date().getFullYear()} CrackJob. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}

export default Landing