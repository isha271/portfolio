import React, { useEffect, useRef } from 'react';
import { Award, ChevronLeft, ChevronRight, Download, ExternalLink, Github, X } from 'lucide-react';
import {
  CERTIFICATION,
  EDUCATION,
  PROFILE,
  PROJECTS,
  RESEARCH_PAPERS,
  STOPS,
  WELCOME_PILLARS,
  WORKSHOP_SKILL_GROUPS,
} from '../../data/portfolioData';
import type { LightboxAsset, StatItem } from '../../types/portfolio';
import { AvalancheDemo } from '../demos/AvalancheDemo';
import { PpgSignalDemo } from '../demos/PpgSignalDemo';
import { RagIntelDemo } from '../demos/RagIntelDemo';
import {
  AegisTraceVisuals,
  DocumentProVisuals,
  FinDocVisuals,
  InvertibleCipherVisuals,
  MessengerVisuals,
  SugarSyncVisuals,
} from '../projects/ProjectVisuals';
import { WelcomePortrait } from './WelcomePortrait';

interface StopPanelProps {
  entered: boolean;
  activeStop: number;
  onSelectStop: (index: number) => void;
  onStepStop: (delta: number) => void;
  onCopyEmail: () => void;
  onZoomImage: (asset: LightboxAsset) => void;
}

const StatsGrid: React.FC<{ items: StatItem[] }> = ({ items }) => (
  <div className="stats">
    {items.map((item) => (
      <div key={item.label}>
        <b>{item.value}</b>
        <span>{item.label}</span>
      </div>
    ))}
  </div>
);

const TagsList: React.FC<{ tags: string[] }> = ({ tags }) => (
  <div className="tags">
    {tags.map((tag) => (
      <span key={tag}>{tag}</span>
    ))}
  </div>
);

const CaseStudyBlock: React.FC<{ problem: string; built: string; result: string }> = ({
  problem,
  built,
  result,
}) => (
  <>
    <h3 className="g">The problem</h3>
    <p>{problem}</p>
    <h3 className="g">What I built</h3>
    <p>{built}</p>
    <h3 className="g">The result</h3>
    <p>{result}</p>
  </>
);

export const StopPanel: React.FC<StopPanelProps> = ({
  entered,
  activeStop,
  onSelectStop,
  onStepStop,
  onCopyEmail,
  onZoomImage,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isOpen = entered && activeStop >= 0;
  const meta = activeStop >= 0 ? STOPS[activeStop] : STOPS[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeStop]);

  const aegisTrace = PROJECTS.find((p) => p.id === 'aegistrace')!;
  const documentPro = PROJECTS.find((p) => p.id === 'documentpro')!;
  const finDoc = PROJECTS.find((p) => p.id === 'financial-doc-intel')!;
  const sugarSync = PROJECTS.find((p) => p.id === 'sugarsync')!;
  const invCipher = PROJECTS.find((p) => p.id === 'invertible-nn-encryption')!;
  const messenger = PROJECTS.find((p) => p.id === 'homomorphic-messenger')!;

  const renderStopContent = () => {
    switch (activeStop) {
      case 0:
        return (
          <>
            <WelcomePortrait />
            <p className="lead">
              ML engineer who builds end-to-end AI systems, from hardware signals to production
              interfaces. Open to Machine Learning, GenAI and Applied AI roles.
            </p>
            <StatsGrid
              items={[
                { value: '0.924', label: 'F1, DocumentPro 6-agent RAG' },
                { value: '0', label: 'PII leaks, AegisTrace vault' },
                { value: '0.868', label: 'R² for glucose estimation' },
                { value: '42 ms', label: 'avg retrieval latency' },
              ]}
            />
            <h3 className="g">What I bring</h3>
            <ul className="ul">
              {WELCOME_PILLARS.map((pillar) => (
                <li key={pillar.title}>
                  <b>{pillar.title}</b> {pillar.detail}
                </li>
              ))}
            </ul>
            <div className="row">
              <button type="button" className="btn" onClick={() => onSelectStop(1)}>
                Take the tour
              </button>
              <button type="button" className="btn o" onClick={() => onSelectStop(7)}>
                Contact
              </button>
              <a
                className="btn o"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <ExternalLink size={14} />
              </a>
            </div>
          </>
        );

      case 1:
        return (
          <>
            {sugarSync.badge && <span className="badge">{sugarSync.badge}</span>}
            <CaseStudyBlock
              problem={sugarSync.problem}
              built={sugarSync.built}
              result={sugarSync.result}
            />
            {sugarSync.stats && <StatsGrid items={sugarSync.stats} />}
            <SugarSyncVisuals variant="world" />
            <span className="badge live">Try it live</span>
            <PpgSignalDemo />
            <TagsList tags={sugarSync.tags} />
            {sugarSync.githubUrl && (
              <div className="row">
                <a
                  className="btn"
                  href={sugarSync.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>View SugarSync on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            )}
          </>
        );

      case 2:
        return (
          <>
            {aegisTrace.badge && <span className="badge">{aegisTrace.badge}</span>}
            <h3 className="g">{aegisTrace.title}</h3>
            <CaseStudyBlock
              problem={aegisTrace.problem}
              built={aegisTrace.built}
              result={aegisTrace.result}
            />
            {aegisTrace.stats && <StatsGrid items={aegisTrace.stats} />}
            <AegisTraceVisuals variant="world" />
            <TagsList tags={aegisTrace.tags} />
            <div className="row">
              {aegisTrace.githubUrl && (
                <a
                  className="btn"
                  href={aegisTrace.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>AegisTrace on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              )}
              {aegisTrace.demoUrl && (
                <a
                  className="btn o"
                  href={aegisTrace.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            <hr className="sep" />

            {documentPro.badge && <span className="badge">{documentPro.badge}</span>}
            <h3 className="g">{documentPro.title}</h3>
            <CaseStudyBlock
              problem={documentPro.problem}
              built={documentPro.built}
              result={documentPro.result}
            />
            {documentPro.stats && <StatsGrid items={documentPro.stats} />}
            <DocumentProVisuals variant="world" />
            <TagsList tags={documentPro.tags} />
            <div className="row">
              {documentPro.githubUrl && (
                <a
                  className="btn"
                  href={documentPro.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>DocumentPro on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              )}
              {documentPro.demoUrl && (
                <a
                  className="btn o"
                  href={documentPro.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            <hr className="sep" />

            <h3 className="g">{finDoc.title}</h3>
            <CaseStudyBlock
              problem={finDoc.problem}
              built={finDoc.built}
              result={finDoc.result}
            />
            {finDoc.stats && <StatsGrid items={finDoc.stats} />}
            <FinDocVisuals variant="world" />
            <span className="badge live">Try it live</span>
            <RagIntelDemo />
            <TagsList tags={finDoc.tags} />
            {finDoc.githubUrl && (
              <div className="row">
                <a
                  className="btn"
                  href={finDoc.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>View Repo on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            )}
          </>
        );

      case 3:
        return (
          <>
            <h3 className="g">Invertible neural-network encryption</h3>
            <CaseStudyBlock
              problem={invCipher.problem}
              built={invCipher.built}
              result={invCipher.result}
            />
            <InvertibleCipherVisuals variant="world" />
            <span className="badge live">Try it live</span>
            <AvalancheDemo />
            <hr className="sep" />
            <h3 className="g">Self-destructing messenger</h3>
            {messenger.badge && <span className="badge">{messenger.badge}</span>}
            <CaseStudyBlock
              problem={messenger.problem}
              built={messenger.built}
              result={messenger.result}
            />
            <MessengerVisuals variant="world" />
            <TagsList tags={['PyTorch', 'Normalizing flows', 'TenSEAL', 'Homomorphic encryption']} />
            {messenger.githubUrl && (
              <div className="row">
                <a
                  className="btn"
                  href={messenger.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>View Colour-Coded FHE on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            )}
          </>
        );

      case 4:
        return (
          <>
            <p>
              Design is how I relax and how I think. I treat a project like a composition: a clear
              structure, a deliberate palette, and nothing that doesn’t earn its place.
            </p>
            <p>
              This whole island is one of those pieces: my direction for the look, the world and the
              way it moves.
            </p>
          </>
        );

      case 5:
        return (
          <>
            {WORKSHOP_SKILL_GROUPS.map((group) => (
              <React.Fragment key={group.title}>
                <h3 className="g">{group.title}</h3>
                <TagsList tags={group.items} />
              </React.Fragment>
            ))}
          </>
        );

      case 6:
        return (
          <>
            <h3 className="g">
              DigiHIRE · Machine Learning Intern (AI QA and evaluation) · Jun to Jul 2025, 4 weeks
              remote
            </h3>
            <ul className="ul">
              <li>
                Tested an AI interview platform and its recommendation engine across 50+ edge cases,
                documenting failure patterns.
              </li>
              <li>
                Designed structured test cases to judge the quality of the engine’s decisions.
              </li>
              <li>
                Cut issue-identification time by 30% by streamlining QA and bug documentation.
              </li>
              <li>Certified “excellent” by the company’s Co-Founder and Director.</li>
            </ul>

            <hr className="sep" />
            <h3 className="g">Education</h3>
            <p>
              <b>{EDUCATION.institution}</b> · {EDUCATION.degree} ({EDUCATION.period})
            </p>

            <hr className="sep" />
            <h3 className="g">Research under review</h3>
            <ul className="ul">
              {RESEARCH_PAPERS.map((paper) => (
                <li key={paper.title}>{paper.title}</li>
              ))}
            </ul>

            <hr className="sep" />
            <h3 className="g">Certifications</h3>
            <p>
              <b>{CERTIFICATION.title}</b>
              <br />
              {CERTIFICATION.provider} · {CERTIFICATION.duration} · July 2026
            </p>
            <div className="row">
              <button
                type="button"
                className="btn"
                onClick={() =>
                  onZoomImage({
                    src: PROFILE.images.udemy,
                    alt: 'Udemy Machine Learning A-Z certificate',
                  })
                }
              >
                <Award size={15} />
                <span>View certificate</span>
              </button>
              <a
                className="btn o"
                target="_blank"
                rel="noopener noreferrer"
                href={CERTIFICATION.verifyUrl}
              >
                Verify <ExternalLink size={13} />
              </a>
            </div>
          </>
        );

      case 7:
        return (
          <>
            <p>
              I’m looking for Machine Learning, GenAI and Applied AI engineer roles. If you’d like to
              talk, send a signal.
            </p>
            <div className="row">
              <button type="button" className="btn" onClick={onCopyEmail}>
                Copy email address
              </button>
            </div>
            <div className="row">
              <a
                className="btn"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={14} />
                <span>View Résumé (PDF)</span>
              </a>
              <a
                className="btn o"
                href={PROFILE.resume}
                download="Isha_Shrivastava_Resume.pdf"
              >
                <Download size={14} />
                <span>Download PDF</span>
              </a>
            </div>
            <p className="contact-links">
              <a className="link" target="_blank" rel="noopener noreferrer" href={PROFILE.linkedin}>
                LinkedIn
              </a>
              <a className="link" target="_blank" rel="noopener noreferrer" href={PROFILE.github}>
                GitHub
              </a>
              <a
                className="link"
                target="_blank"
                rel="noopener noreferrer"
                href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
              >
                Compose in Gmail
              </a>
            </p>
            <p style={{ color: 'var(--soft)', fontSize: '0.88rem' }}>{PROFILE.location}</p>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <aside id="panel" className={isOpen ? 'on' : ''} aria-live="polite" aria-hidden={!isOpen}>
      <div className="ph">
        <span id="cnt">{activeStop >= 0 ? `${activeStop + 1} of ${STOPS.length}` : ''}</span>
        <div>
          <button
            type="button"
            id="prev"
            aria-label="Previous place"
            onClick={() => onStepStop(-1)}
          >
            <ChevronLeft size={16} />
          </button>
          <button type="button" id="next" aria-label="Next place" onClick={() => onStepStop(1)}>
            <ChevronRight size={16} />
          </button>
          <button type="button" id="close" aria-label="Back to map" onClick={() => onSelectStop(-1)}>
            <X size={16} />
          </button>
        </div>
      </div>

      <div id="pc" ref={scrollRef}>
        <p className="k">{meta.kicker}</p>
        <h2>{meta.title}</h2>
        {activeStop >= 0 && renderStopContent()}
      </div>
    </aside>
  );
};
