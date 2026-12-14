import { useEffect } from 'react';
import {
  LEADERS,
  type CaseStudy,
  type GuideArticle,
  type PracticeColumn,
  type SprintPackage,
} from '../data/bigstepData';
import { MintButton } from './MintPrimitives';

export type ModalState =
  | { type: 'practice'; data: PracticeColumn }
  | { type: 'case'; data: CaseStudy }
  | { type: 'sprint'; data: SprintPackage }
  | { type: 'guide'; data: GuideArticle }
  | { type: 'leadership' }
  | { doc: 'security' | 'privacy' | 'terms'; type: 'legal' }
  | null;

interface DetailModalProps {
  modal: ModalState;
  onClose: () => void;
  onBookSprint: (sprint: SprintPackage) => void;
}

const LEGAL_CONTENT: Record<'security' | 'privacy' | 'terms', { title: string; subtitle: string; body: string[] }> = {
  security: {
    title: 'Security & SOC2 Readiness',
    subtitle: 'Private Cloud Isolation & Zero Lock-In',
    body: [
      'Every BigStep engagement deploys directly inside your company AWS, Google Cloud, or Microsoft Azure account. Your production data, prompts, embeddings, and customer records never reside on shared BigStep infrastructure.',
      'We implement least-privilege IAM roles, VPC peering, encrypted secret management, automated PII redaction in telemetry logs, and CI/CD security scanning aligned with SOC2 Type II controls.',
      'All source code repositories, Terraform/IaC templates, and eval suites are created in your GitHub or GitLab organization from day one.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data Handling & Confidentiality',
    body: [
      'BigStep Technologies collects only the contact details you voluntarily submit when requesting a strategy session or engineering roadmap call.',
      'We never sell client contact information or use client source code, proprietary datasets, or workflow documents to train external AI models.',
      'For privacy inquiries or data deletion requests, contact hello@bigsteptech.com.',
    ],
  },
  terms: {
    title: 'Terms & Cookies',
    subtitle: 'Engagement & Site Usage Terms',
    body: [
      'All fixed-scope sprint deliverables, timelines, and pricing bands are confirmed in writing during your roadmap session prior to kickoff.',
      'Clients retain 100% intellectual property ownership of custom software, prompts, and configurations produced during paid engagements.',
      'This site stores zero third-party advertising trackers or invasive behavioral cookies.',
    ],
  },
};

export function DetailModal({ modal, onClose, onBookSprint }: DetailModalProps) {
  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-tone="ink"
      className="fixed inset-0 z-90 flex items-center justify-center p-4 bg-[#07090B]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[20px] bg-[#11161A] border border-white/15 p-6 sm:p-8 text-white flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
          {modal.type === 'practice' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">
                {modal.data.number} · {modal.data.tag}
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">{modal.data.title}</h3>
            </div>
          )}

          {modal.type === 'case' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">{modal.data.regionLabel}</span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">{modal.data.title}</h3>
            </div>
          )}

          {modal.type === 'sprint' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">
                Package {modal.data.number} · {modal.data.duration}
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">{modal.data.title}</h3>
            </div>
          )}

          {modal.type === 'guide' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">{modal.data.categoryLabel}</span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">{modal.data.title}</h3>
            </div>
          )}

          {modal.type === 'leadership' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">180+ Full-Time Builders</span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">Engineering Leadership</h3>
            </div>
          )}

          {modal.type === 'legal' && (
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-[#3FC7F3]">
                {LEGAL_CONTENT[modal.doc].subtitle}
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl font-normal text-white">
                {LEGAL_CONTENT[modal.doc].title}
              </h3>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-[#0B0E11] border border-white/20 inline-flex items-center justify-center text-[#a6b0ac] hover:border-[#3FC7F3] hover:text-[#3FC7F3] transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Body Content */}
        {modal.type === 'practice' && (
          <div className="flex flex-col gap-6">
            <p className="font-body text-base text-[#a6b0ac]">{modal.data.overview}</p>
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <span className="font-label text-xs text-[#3FC7F3]">What You Get</span>
              <ul className="flex flex-col gap-2.5">
                {modal.data.outcomes.map((outcome) => (
                  <li key={outcome} className="font-body text-sm text-white">
                    · {outcome}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between flex-wrap pt-4 border-t border-white/10 gap-4">
              <span className="font-label text-xs text-[#8b9692]">{modal.data.typicalTimeline}</span>
              <MintButton label="See Fixed-Price Sprints" href="#sprints" onClick={onClose} size="sm" />
            </div>
          </div>
        )}

        {modal.type === 'case' && (
          <div className="flex flex-col gap-6">
            <div className="pb-4 border-b border-white/10 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-baseline gap-3">
                <span className="font-headline text-3xl text-[#3FC7F3] tabular-nums">
                  {modal.data.metricValue}
                </span>
                <span className="font-body text-sm text-[#a6b0ac]">{modal.data.metricLabel}</span>
              </div>
              <span className="font-body text-xs text-[#8b9692]">{modal.data.clientContext}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs text-[#8b9692]">The Challenge</span>
                <p className="font-body text-sm text-[#a6b0ac]">{modal.data.challenge}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-xs text-[#3FC7F3]">What We Built</span>
                <p className="font-body text-sm text-white">{modal.data.solution}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
              <span className="font-label text-xs text-[#8b9692]">Measured Impact</span>
              <ul className="flex flex-col gap-2">
                {modal.data.impactPoints.map((pt) => (
                  <li key={pt} className="font-body text-sm text-[#a6b0ac]">
                    · {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-white/10">
              <div className="font-label text-xs text-[#8b9692]">{modal.data.stack.join(' · ')}</div>
              <MintButton label="Discuss Similar Build" href="#book" onClick={onClose} size="sm" />
            </div>
          </div>
        )}

        {modal.type === 'sprint' && (
          <div className="flex flex-col gap-6">
            <div className="flex items-baseline justify-between flex-wrap gap-3">
              <span className="font-headline text-3xl text-[#3FC7F3] tabular-nums">{modal.data.price}</span>
              <span className="font-body text-sm text-[#a6b0ac]">{modal.data.idealFor}</span>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <span className="font-label text-xs text-[#3FC7F3]">Included Deliverables</span>
              <ul className="flex flex-col gap-2.5">
                {modal.data.deliverables.map((item) => (
                  <li key={item} className="font-body text-sm text-white">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <span className="font-label text-xs text-[#8b9692]">Execution Cadence</span>
              <div className="flex flex-col gap-2.5">
                {modal.data.weeklyPlan.map((step) => (
                  <div key={step.week} className="flex items-start gap-4 text-sm">
                    <span className="font-label text-xs text-[#3FC7F3] w-16 shrink-0 pt-0.5">
                      {step.week}
                    </span>
                    <span className="font-body text-[#a6b0ac]">{step.focus}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 min-h-[40px] font-body text-sm text-[#a6b0ac] hover:text-white cursor-pointer"
              >
                Close
              </button>
              <MintButton
                label="Select Package & Book Call"
                onClick={() => onBookSprint(modal.data)}
                size="sm"
              />
            </div>
          </div>
        )}

        {modal.type === 'guide' && (
          <div className="flex flex-col gap-6">
            <p className="font-body text-base text-[#a6b0ac]">{modal.data.summary}</p>
            <div className="flex flex-col gap-4">
              {modal.data.sections.map((sec) => (
                <div key={sec.heading} className="flex flex-col gap-1.5">
                  <h4 className="font-headline text-lg text-white">{sec.heading}</h4>
                  <p className="font-body text-sm text-[#a6b0ac] leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <span className="font-label text-xs text-[#3FC7F3]">Key Takeaways</span>
              <ul className="flex flex-col gap-2">
                {modal.data.keyTakeaways.map((tk) => (
                  <li key={tk} className="font-body text-sm text-white">
                    · {tk}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-white/10">
              <span className="font-label text-xs text-[#8b9692]">{modal.data.meta}</span>
              <MintButton label="Talk With Our Architects" href="#book" onClick={onClose} size="sm" />
            </div>
          </div>
        )}

        {modal.type === 'leadership' && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-sm text-[#a6b0ac]">
              Every client pod is led directly by senior BigStep engineering directors—no handoffs to anonymous
              account managers.
            </p>
            <div className="divide-y divide-white/10">
              {LEADERS.map((leader) => (
                <div key={leader.name} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="font-headline text-lg text-white">{leader.name}</span>
                    <span className="font-label text-xs text-[#3FC7F3]">{leader.tenure}</span>
                  </div>
                  <span className="font-body text-xs text-[#8b9692]">
                    {leader.role} · {leader.location}
                  </span>
                  <p className="font-body text-sm text-[#a6b0ac] pt-1">{leader.bio}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === 'legal' && (
          <div className="flex flex-col gap-4">
            {LEGAL_CONTENT[modal.doc].body.map((paragraph) => (
              <p key={paragraph} className="font-body text-sm text-[#a6b0ac] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
