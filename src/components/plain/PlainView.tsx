import React, { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, Github } from 'lucide-react';
import {
  CERTIFICATION,
  EDUCATION,
  ENGINEERING_STANDARDS,
  EXPERIENCE,
  HERO_STATS,
  PROFILE,
  PROJECTS,
  RESEARCH_PAPERS,
  ROLE_TITLES,
  SKILL_GROUPS,
} from '../../data/portfolioData';
import type { LightboxAsset } from '../../types/portfolio';
import {
  AegisTraceVisuals,
  DocumentProVisuals,
  FinDocVisuals,
  InvertibleCipherVisuals,
  MessengerVisuals,
  SugarSyncVisuals,
} from '../projects/ProjectVisuals';
import { PortfolioChat } from '../shared/PortfolioChat';
import { HologramHero } from '../world/HologramHero';

interface PlainViewProps {
  visible: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onZoomImage: (asset: LightboxAsset) => void;
}

const PLAIN_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const REEL_NAMES: Record<string, string> = {
  aegistrace: 'AegisTrace zero-trust RAG',
  documentpro: 'DocumentPro 6-agent RAG',
  'financial-doc-intel': 'Financial document intelligence',
  sugarsync: 'SugarSync glucose sensing',
  'invertible-nn-encryption': 'Neural-network encryption',
  'homomorphic-messenger': 'Self-destructing messenger',
};

const REEL_ACCENTS = ['#58d5ff', '#8be9a8', '#ff8a5b', '#7cf0c9', '#a99bff', '#ffd36e'];

export const PlainView: React.FC<PlainViewProps> = ({
  visible,
  onClose,
  onCopyEmail,
  onZoomImage,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeNav, setActiveNav] = useState('about');
  const [typedRole, setTypedRole] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [counterValues, setCounterValues] = useState<string[]>(HERO_STATS.map(() => '0'));
  const countersAnimatedRef = useRef(false);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const [reelIdx, setReelIdx] = useState(0);
  const [reelPct, setReelPct] = useState(0);

  // Typing role effect
  useEffect(() => {
    if (!visible) return;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId = 0;

    const tick = () => {
      const current = ROLE_TITLES[roleIdx];
      if (!deleting) {
        charIdx++;
        setTypedRole(`> ${current.slice(0, charIdx)}`);
        if (charIdx >= current.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1700);
          return;
        }
      } else {
        charIdx--;
        setTypedRole(`> ${current.slice(0, charIdx)}`);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLE_TITLES.length;
        }
      }
      timeoutId = window.setTimeout(tick, deleting ? 30 : 70);
    };

    timeoutId = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timeoutId);
  }, [visible]);

  // Animate counters & reveal sections on scroll
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!visible || !scroller) return;

    const revealEls = scroller.querySelectorAll<HTMLElement>('.rv');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { root: scroller, threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));

    if (!countersAnimatedRef.current) {
      countersAnimatedRef.current = true;
      const start = performance.now();
      const duration = 1200;
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setCounterValues(
          HERO_STATS.map((st) => {
            const val = ((st.numeric ?? 0) * eased).toFixed(st.decimals ?? 0);
            return p < 1 ? val : `${val}${st.suffix ?? ''}`;
          })
        );
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    const onScroll = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      setScrollPct(max > 0 ? (scroller.scrollTop / max) * 100 : 0);

      let cur = 'about';
      for (const sec of PLAIN_SECTIONS) {
        const el = scroller.querySelector<HTMLElement>(`#plain-${sec.id}`);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
          cur = sec.id;
        }
      }
      setActiveNav(cur);

      // Project reel: scroll position drives which project is on stage
      const reel = reelRef.current;
      const stick = reel?.firstElementChild as HTMLElement | null;
      if (reel && stick && window.getComputedStyle(stick).position === 'sticky') {
        const stickTop = parseFloat(window.getComputedStyle(stick).top) || 0;
        const total = reel.offsetHeight - stick.offsetHeight;
        const scrolled = scroller.getBoundingClientRect().top + stickTop - reel.getBoundingClientRect().top;
        const p = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0;
        setReelPct(p);
        setReelIdx(Math.round(p * (PROJECTS.length - 1)));
      }
    };
    onScroll();

    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      scroller.removeEventListener('scroll', onScroll);
    };
  }, [visible]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
    card.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 6}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const scrollToSection = (id: string) => {
    const target = scrollerRef.current?.querySelector<HTMLElement>(`#plain-${id}`);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const goToProject = (i: number) => {
    const scroller = scrollerRef.current;
    const reel = reelRef.current;
    const stick = reel?.firstElementChild as HTMLElement | null;
    if (!scroller || !reel || !stick) return;
    if (window.getComputedStyle(stick).position !== 'sticky') {
      reel.querySelectorAll<HTMLElement>('.reel-pane')[i]?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const stickTop = parseFloat(window.getComputedStyle(stick).top) || 0;
    const total = reel.offsetHeight - stick.offsetHeight;
    const scrolled = scroller.getBoundingClientRect().top + stickTop - reel.getBoundingClientRect().top;
    const desired = (i / (PROJECTS.length - 1)) * total;
    scroller.scrollBy({ top: desired - scrolled, behavior: 'smooth' });
  };

  const renderProjectVisual = (projectId: string) => {
    switch (projectId) {
      case 'aegistrace':
        return <AegisTraceVisuals variant="plain" />;
      case 'documentpro':
        return <DocumentProVisuals variant="plain" />;
      case 'financial-doc-intel':
        return <FinDocVisuals variant="plain" />;
      case 'sugarsync':
        return <SugarSyncVisuals variant="plain" />;
      case 'invertible-nn-encryption':
        return <InvertibleCipherVisuals variant="plain" />;
      case 'homomorphic-messenger':
        return <MessengerVisuals variant="plain" />;
      default:
        return null;
    }
  };

  if (!visible) return null;

  return (
    <div id="plain" className="on" role="region" aria-label="Plain view portfolio">
      <div id="pbar">
        <b>Isha Shrivastava · plain view</b>
        <button type="button" className="pill" id="plainx" onClick={onClose}>
          Back to the world
        </button>
      </div>

      <div id="plain-scroller" ref={scrollerRef}>
        <div id="plain-bar" style={{ width: `${scrollPct}%` }} />

        <header className="plain-header">
          <a
            href="#plain-top"
            className="plain-logo"
            onClick={(e) => {
              e.preventDefault();
              scrollerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Isha<i>.</i>S
          </a>
          <nav className="plain-nav">
            {PLAIN_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#plain-${s.id}`}
                className={activeNav === s.id ? 'on' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(s.id);
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="p-btn p"
            onClick={() => scrollToSection('contact')}
          >
            Hire me
          </button>
        </header>

        <main id="plain-top">
          <section className="plain-hero">
            <div className="shell hg">
              <div className="hg-main">
                <h1>
                  I turn messy real-world data into <em>ML you can trust.</em>
                </h1>
                <p className="p-role">{typedRole}</p>
                <p className="p-lead">
                  Hi, I’m {PROFILE.name}, a {EDUCATION.institution} CSE (AI &amp; ML) graduate,
                  class of 2026. I build the sensor, train the model, explain every prediction
                  and ship the dashboard, so the people using it know why it says what it says.
                </p>

                <div
                  className="p-card qf"
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                >
                  <p className="mo">30-second summary</p>
                  <ul>
                    <li>
                      {EDUCATION.degree}, {EDUCATION.institution}, 2026
                    </li>
                    <li>
                      4 end-to-end projects: financial-risk classification, glucose estimation from
                      custom hardware, neural encryption, homomorphic messenger
                    </li>
                    <li>2 papers under review · 4-week AI QA internship (letter: “excellent”)</li>
                  </ul>
                </div>
              </div>

              <HologramHero />

              <div className="p-row hg-actions">
                <button type="button" className="p-btn p" onClick={() => scrollToSection('projects')}>
                  See my work ↓
                </button>
                <a className="p-btn" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
                  Résumé ↗
                </a>
                <button type="button" className="p-btn" onClick={() => setChatOpen(true)}>
                  Ask my AI
                </button>
              </div>
            </div>
          </section>

          <div className="strip">
            {HERO_STATS.map((st, idx) => (
              <div key={st.label}>
                <b>{counterValues[idx]}</b>
                <i>{st.label}</i>
              </div>
            ))}
          </div>

          <section className="sec" id="plain-about">
            <div className="shell rv">
              <p className="pk">01 — About</p>
              <div className="two">
                <div>
                  <h2>
                    Hardware, models and <em>interfaces.</em>
                  </h2>
                </div>
                <div>
                  <p className="p-lead" style={{ marginTop: 0 }}>
                    I’m a 2026 B.Tech graduate in Computer Science (AI &amp; ML) from{' '}
                    {EDUCATION.institution}. I like problems where the model has to be right{' '}
                    <em>and</em> defensible: health signals, financial risk, encryption.
                  </p>
                  <p className="p-lead">
                    I build end to end: design the hardware, engineer the features, train and
                    evaluate, explain with SHAP, LIME and LRP, then ship with FastAPI and React.
                  </p>
                  <div
                    className="p-card"
                    style={{ marginTop: '1rem' }}
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <p className="mo">Education &amp; Certification</p>
                    <h3>{EDUCATION.institution}</h3>
                    <p className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                      {EDUCATION.degree} · {EDUCATION.period}
                    </p>
                    <p
                      className="p-lead"
                      style={{ fontSize: '0.84rem', margin: '0.75rem 0 0', lineHeight: 1.5 }}
                    >
                      Certification: {CERTIFICATION.provider} {CERTIFICATION.title} ({CERTIFICATION.duration},{' '}
                      {CERTIFICATION.date}) ·{' '}
                      <button
                        type="button"
                        onClick={() =>
                          onZoomImage({
                            src: PROFILE.images.udemy,
                            alt: 'Udemy Machine Learning A-Z certificate',
                          })
                        }
                        style={{
                          background: 'none',
                          border: 0,
                          padding: 0,
                          color: 'var(--a)',
                          cursor: 'pointer',
                          font: 'inherit',
                          textDecoration: 'underline',
                        }}
                      >
                        View certificate
                      </button>{' '}
                      ·{' '}
                      <a
                        href={CERTIFICATION.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--a)' }}
                      >
                        Verify ↗
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="sec" id="plain-experience">
            <div className="shell rv">
              <p className="pk">02 — Experience</p>
              <h2>
                Evaluation and QA on a <em>live AI product.</em>
              </h2>
              <div className="two" style={{ marginTop: '2rem' }}>
                <div>
                  <article
                    className="p-card"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <p className="mo">{EXPERIENCE.period}</p>
                    <h3>{EXPERIENCE.role}</h3>
                    <p className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                      {EXPERIENCE.company}
                    </p>
                    <ul>
                      {EXPERIENCE.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div className="p-tags">
                      {EXPERIENCE.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                </div>

                <div>
                  <article
                    className="p-card"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <p className="mo">Verified outcomes</p>
                    <h3>QA Impact &amp; Endorsement</h3>
                    <div className="met">
                      <span>50+ edge cases</span>
                      <span>30% faster bug triage</span>
                      <span>Rated: Excellent</span>
                    </div>
                    <p className="p-lead" style={{ fontSize: '0.96rem', margin: '0.7rem 0 0' }}>
                      {EXPERIENCE.endorsement}
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className="sec reel-sec" id="plain-projects">
            <div className="shell rv">
              <p className="pk">03 — Projects</p>
              <h2>
                Four projects, <em>end to end.</em>
              </h2>
            </div>

            <div
              className="reel"
              ref={reelRef}
              style={{ '--reel-steps': PROJECTS.length - 1 } as React.CSSProperties}
            >
              <div className="reel-stick">
                <div className="shell reel-frame">
                  <nav className="reel-rail" aria-label="Projects">
                    <div className="reel-line" aria-hidden="true">
                      <i style={{ height: `${reelPct * 100}%` }} />
                    </div>
                    {PROJECTS.map((proj, i) => (
                      <button
                        key={proj.id}
                        type="button"
                        className={i === reelIdx ? 'on' : ''}
                        style={{ '--pa': REEL_ACCENTS[i % REEL_ACCENTS.length] } as React.CSSProperties}
                        onClick={() => goToProject(i)}
                        aria-current={i === reelIdx}
                      >
                        <span>{REEL_NAMES[proj.id] ?? proj.title}</span>
                        <small>{proj.category}</small>
                      </button>
                    ))}
                    <p className="reel-hint" aria-hidden="true">
                      scroll to turn the page
                    </p>
                  </nav>

                  <div className="reel-stage">
                    {PROJECTS.map((proj, i) => (
                      <article
                        key={proj.id}
                        className={`reel-pane${i === reelIdx ? ' on' : ''}${i < reelIdx ? ' past' : ''}`}
                        style={{ '--pa': REEL_ACCENTS[i % REEL_ACCENTS.length] } as React.CSSProperties}
                        aria-hidden={i !== reelIdx}
                      >
                        <div className="reel-info">
                          <p className="mo">
                            {proj.category}
                            {proj.badge ? ` · ${proj.badge}` : ''}
                          </p>
                          <h3>{proj.title}</h3>
                          <p className="reel-sub">{proj.subtitle}</p>
                          {proj.stats && (
                            <div className="reel-stats">
                              {proj.stats.map((st) => (
                                <div key={st.label}>
                                  <b>{st.value}</b>
                                  <span>{st.label}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          <ul>
                            {proj.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                          <div className="p-tags">
                            {proj.tags.map((t) => (
                              <span key={t}>{t}</span>
                            ))}
                          </div>
                          {(proj.githubUrl || proj.demoUrl) && (
                            <div className="reel-link" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                              {proj.githubUrl && (
                                <a
                                  className="p-btn"
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={i === reelIdx ? 0 : -1}
                                >
                                  <Github size={15} />
                                  <span>View on GitHub</span>
                                  <ExternalLink size={13} />
                                </a>
                              )}
                              {proj.demoUrl && (
                                <a
                                  className="p-btn p"
                                  href={proj.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={i === reelIdx ? 0 : -1}
                                >
                                  <span>Live Demo</span>
                                  <ExternalLink size={13} />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="reel-visual">{renderProjectVisual(proj.id)}</div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="shell">
              <p style={{ margin: '1.5rem 0 0' }}>
                <a className="p-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  Browse all code on GitHub ↗
                </a>
              </p>
            </div>
          </section>

          <section className="sec" id="plain-research">
            <div className="shell rv">
              <p className="pk">04 — Research</p>
              <h2>
                Two papers <em>under review.</em>
              </h2>
              <div className="p-grid">
                {RESEARCH_PAPERS.map((paper) => (
                  <article
                    key={paper.title}
                    className="p-card"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <p className="mo">{paper.status}</p>
                    <h3>{paper.title}</h3>
                    <p className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                      {paper.authors}
                    </p>
                    <div className="met">
                      {paper.metrics.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                    <ul>
                      <li>{paper.summary}</li>
                    </ul>
                    <div className="p-tags">
                      {paper.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="sec" id="plain-architecture">
            <div className="shell rv">
              <p className="pk">05 — Architecture</p>
              <h2>
                System architecture &amp; <em>engineering standards.</em>
              </h2>
              <div className="p-grid">
                {ENGINEERING_STANDARDS.map((std) => (
                  <article
                    key={std.code}
                    className="p-card"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <p className="mo">{std.code}</p>
                    <h3>{std.title}</h3>
                    <div className="met">
                      <span>{std.metric}</span>
                    </div>
                    <p className="p-lead" style={{ fontSize: '0.9rem', margin: '0.4rem 0 0' }}>
                      {std.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="sec" id="plain-skills">
            <div className="shell rv">
              <p className="pk">06 — Skills</p>
              <h2>
                The <em>toolkit.</em>
              </h2>
              <div className="p-grid">
                {SKILL_GROUPS.map((grp) => (
                  <article
                    key={grp.plainTitle}
                    className="p-card"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                  >
                    <h3>{grp.plainTitle}</h3>
                    <div className="p-tags">
                      {grp.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="sec" id="plain-contact">
            <div className="shell rv">
              <p className="pk">07 — Contact</p>
              <h2>
                Let’s build something <em>reliable.</em>
              </h2>
              <p className="p-lead">
                Looking for Machine Learning, GenAI and Applied AI Engineer roles. The fastest way to
                reach me is email.
              </p>
              <div className="cts">
                <button type="button" className="ct" onClick={onCopyEmail}>
                  <b>Copy email ⧉</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    {PROFILE.email}
                  </span>
                </button>
                <a
                  className="ct"
                  href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}&su=Opportunity%20for%20Isha`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>Compose in Gmail ↗</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    opens a new draft
                  </span>
                </a>
                <a
                  className="ct"
                  href={`https://outlook.office.com/mail/deeplink/compose?to=${PROFILE.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>Compose in Outlook ↗</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    opens a new draft
                  </span>
                </a>
                <a
                  className="ct"
                  href={`mailto:${PROFILE.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>Open mail app</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    mailto link
                  </span>
                </a>
                <a
                  className="ct"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>LinkedIn ↗</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    isha-shrivastava
                  </span>
                </a>
                <a
                  className="ct"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>GitHub ↗</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    isha271
                  </span>
                </a>
                <a
                  className="ct"
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <b>View Résumé (PDF) ↗</b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    opens PDF in new tab
                  </span>
                </a>
                <a
                  className="ct"
                  href={PROFILE.resume}
                  download="Isha_Shrivastava_Resume.pdf"
                >
                  <b>
                    Download Résumé <Download size={14} style={{ display: 'inline' }} />
                  </b>
                  <span className="mo" style={{ textTransform: 'none', letterSpacing: 0 }}>
                    Isha_Shrivastava_Resume.pdf
                  </span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="plain-footer">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </footer>
      </div>

      <PortfolioChat
        open={chatOpen}
        onToggle={() => setChatOpen((o) => !o)}
        variant="plain"
      />
    </div>
  );
};
