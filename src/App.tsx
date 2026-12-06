/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {
  ArrowUp,
  BookOpen,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

// ============================================================================
// EDITABLE RESOURCE LINKS
// Replace "ADD LINK" with a web URL (e.g., "https://...") to activate each
// button. Buttons left as "ADD LINK" appear in gray as disabled ("Link coming soon").
// ============================================================================
export const LINKS = {
  phase2Presentation: 'https://canva.link/py2mdlrlliyhjbh',
  phase2Video: 'https://youtu.be/PwKwqar_THY?si=0YKRjhqEc3j7fvp8',
  phase2Kit:
    'https://unadvirtualedu-my.sharepoint.com/:w:/g/personal/yclopezq_unadvirtual_edu_co/IQCErLzSQsNuTojyzT4aiEOUAfE-rl2Q_sJJ2_H094OZYNI?e=9mJAk5',
  phase3Unit:
    'https://unadvirtualedu-my.sharepoint.com/:b:/g/personal/yclopezq_unadvirtual_edu_co/IQD4nfGRgz0VQYzlug8j6eg4AbBY4QVhWuFb9-703jTuf1Y?e=5a8esG',
  phase3Lesson4:
    'https://unadvirtualedu-my.sharepoint.com/:w:/g/personal/yclopezq_unadvirtual_edu_co/IQAtGFJaGV_HQr682LcE_Eh8AUpuZKZ0peof1mNJG40H5Zw?e=mumCc1',
  phase3Infographic: 'https://canva.link/0q2o4hyn260iqyc',
  phase4LessonPlan:
    'https://unadvirtualedu-my.sharepoint.com/:b:/g/personal/yclopezq_unadvirtual_edu_co/IQDn93uf1II8SKkpxnvdnUrgAT14hE6-2aBzK0rTzwX7aBE?e=a23GDT',
  phase5Activity:
    'https://unadvirtualedu-my.sharepoint.com/:w:/g/personal/yclopezq_unadvirtual_edu_co/IQDrqvrgU10oRIiNaYc9Z2jFAYSN2IvTemHw3tcf4onXepc?e=iA78Mt',
  phase5ToolAnalysis:
    'https://unadvirtualedu-my.sharepoint.com/:w:/g/personal/yclopezq_unadvirtual_edu_co/IQDBusvw8xA5Soe55s3FIQhvAVxxkd0iEvj7aAnzFwG47xg?e=1NabVn',
  reflection:
    'https://unadvirtualedu-my.sharepoint.com/:w:/g/personal/yclopezq_unadvirtual_edu_co/IQAPn_IAC-tfR4oHio0iLJCrAQ2krwTQ-66TCLSbinD0oMM?e=itXb20',
} as const;

const TEACHING_DEMO_EMBED_URL = 'https://www.youtube.com/embed/vJn2IIwf6DU';
const REFERENCE_DOI_URL = 'https://doi.org/10.57884/DKKR-QF54';

type LinkKey = keyof typeof LINKS;

interface ResourceItem {
  id: LinkKey;
  label: string;
}

interface PhaseSectionConfig {
  id: string;
  navLabel: string;
  title: string;
  phaseIndex: string;
  pedagogicalPurpose: string;
  resources: ResourceItem[];
  videoEmbedUrl?: string;
  videoTitle?: string;
}

const NAVIGATION_ITEMS = [
  {id: 'home', label: 'Home', shortLabel: 'Home'},
  {
    id: 'phase-2',
    label: 'Phase 2 – Skill Expert: Writing',
    shortLabel: 'Phase 2: Writing',
  },
  {
    id: 'phase-3',
    label: 'Phase 3 – Didactic Unit (A2)',
    shortLabel: 'Phase 3: Unit (A2)',
  },
  {
    id: 'phase-4',
    label: 'Phase 4 – Teaching in Action',
    shortLabel: 'Phase 4: Action',
  },
  {
    id: 'phase-5',
    label: 'Phase 5 – AI-Enhanced Activity',
    shortLabel: 'Phase 5: AI Activity',
  },
  {
    id: 'critical-reflection',
    label: 'Critical Reflection on AI',
    shortLabel: 'Critical Reflection',
  },
  {id: 'references', label: 'References', shortLabel: 'References'},
] as const;

const PHASE_SECTIONS: PhaseSectionConfig[] = [
  {
    id: 'phase-2',
    navLabel: 'Phase 2 – Skill Expert: Writing',
    title: 'Phase 2 – Skill Expert: Writing',
    phaseIndex: '02',
    pedagogicalPurpose:
      'I assumed the role of Skill Expert in writing. I analyzed how writing is taught as a process (model text analysis, guided writing, free writing and feedback) and designed a one-hour B1 lesson with materials. It connects the Communicative Approach and CEFR descriptors with classroom decisions.',
    resources: [
      {id: 'phase2Presentation', label: 'Expert presentation'},
      {id: 'phase2Video', label: 'Expert video'},
      {id: 'phase2Kit', label: 'Instructional design kit'},
    ],
  },
  {
    id: 'phase-3',
    navLabel: 'Phase 3 – Didactic Unit (A2)',
    title: 'Phase 3 – Didactic Unit (A2)',
    phaseIndex: '03',
    pedagogicalPurpose:
      "A collaborative unit for A2 secondary students with four connected lessons: introducing myself, family and routines, hobbies, and the final challenge 'Meet My Friend'. My contribution was Lesson 4, the assessment design and a Gamification synthesis.",
    resources: [
      {id: 'phase3Unit', label: 'Didactic unit'},
      {id: 'phase3Lesson4', label: 'Lesson 4 plan and materials'},
      {id: 'phase3Infographic', label: 'Gamification infographic'},
    ],
  },
  {
    id: 'phase-4',
    navLabel: 'Phase 4 – Teaching in Action',
    title: 'Phase 4 – Teaching in Action',
    phaseIndex: '04',
    pedagogicalPurpose:
      "I revised Lesson 4 using High Impact Teaching Strategies and Rosenshine's Principles and recorded a simulated teaching demonstration in English. It turns planning into visible practice: explaining, modeling, scaffolding, checking understanding and giving feedback.",
    videoEmbedUrl: TEACHING_DEMO_EMBED_URL,
    videoTitle: 'Phase 4 – Teaching in Action simulated teaching demonstration',
    resources: [{id: 'phase4LessonPlan', label: 'Revised lesson plan'}],
  },
  {
    id: 'phase-5',
    navLabel: 'Phase 5 – AI-Enhanced Activity',
    title: 'Phase 5 – AI-Enhanced Activity',
    phaseIndex: '05',
    pedagogicalPurpose:
      "The activity 'Meet My Friend with an AI Partner' uses AI to prepare input and practice for A2 speaking (model dialogue, vocabulary task, role-play cards, comprehension questions, AI role-play partner, differentiated versions). The teacher reviews every output and the main communication stays between students.",
    resources: [
      {id: 'phase5Activity', label: 'AI-enhanced activity'},
      {id: 'phase5ToolAnalysis', label: 'AI tool analysis'},
    ],
  },
  {
    id: 'critical-reflection',
    navLabel: 'Critical Reflection on AI',
    title: 'Critical Reflection on AI',
    phaseIndex: '06',
    pedagogicalPurpose:
      "A critical reflection on how AI is transforming English language teaching and how the teacher's role is changing: opportunities, challenges, ethics, learner autonomy, critical thinking and human interaction.",
    resources: [{id: 'reflection', label: 'Read the reflection'}],
  },
];

function isConfiguredUrl(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed !== '' &&
    trimmed.toUpperCase() !== 'ADD LINK' &&
    /^https?:\/\//i.test(trimmed)
  );
}

function ResourceButton({resource}: {resource: ResourceItem}) {
  const url = LINKS[resource.id];
  const configured = isConfiguredUrl(url);

  if (!configured) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${resource.label} — Link coming soon`}
        className="inline-flex min-h-[52px] max-w-full cursor-not-allowed flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-300 bg-slate-100 px-5 py-3.5 text-left text-base font-semibold text-slate-600 sm:flex-nowrap sm:px-6"
      >
        <span className="sm:whitespace-nowrap">{resource.label}</span>
        <span aria-hidden="true" className="text-slate-400">
          ·
        </span>
        <span className="text-sm font-medium text-slate-500 sm:whitespace-nowrap">
          Link coming soon
        </span>
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-[52px] max-w-full items-center justify-between gap-3 rounded-xl bg-[#0F766E] px-5 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#0C4A6E] sm:px-6"
    >
      <span className="sm:whitespace-nowrap">{resource.label}</span>
      <ExternalLink
        className="h-4 w-4 shrink-0 text-teal-100 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    const sectionIds = NAVIGATION_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0C4A6E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 text-sm font-bold tracking-tight text-[#0C4A6E] sm:text-base"
          >
            AI-Enhanced English Teaching Toolkit
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-3.5 lg:flex xl:gap-5"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  title={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'border-[#0F766E] text-[#0C4A6E]'
                      : 'border-transparent text-slate-700 hover:border-teal-600/50 hover:text-[#0C4A6E]'
                  }`}
                >
                  {item.shortLabel}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-[#0C4A6E] transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileMenuOpen ? (
              <>
                <X className="h-5 w-5" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-5 w-5" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile sections"
            className="border-t border-slate-200 bg-white px-4 py-3 shadow-sm lg:hidden sm:px-6"
          >
            <ul className="space-y-1">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F2F9FA] text-[#0C4A6E]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#0C4A6E]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Home / Hero */}
        <section
          id="home"
          aria-labelledby="home-heading"
          className="border-b border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-medium text-[#0F766E]">
                  Yessica Carolina López Quisovoni · Didactics of English (503438690) · UNAD
                </p>

                <h1
                  id="home-heading"
                  className="mt-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
                >
                  AI-Enhanced English Teaching Toolkit
                </h1>

                <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-slate-700">
                  Welcome to my professional teaching toolkit. My name is Yessica Carolina López
                  Quisovoni and I am a future English teacher at Universidad Nacional Abierta y a
                  Distancia (UNAD). This site gathers the main products I developed in the course
                  Didactics of English (503438690). It shows my growth as a teacher: from
                  understanding how a skill is taught, to designing a unit with colleagues,
                  implementing a lesson with intentional strategies and integrating technology
                  responsibly.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#phase-2"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0C4A6E] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#0F766E]"
                  >
                    Explore toolkit phases
                  </a>
                  <a
                    href="#critical-reflection"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-800 transition-colors duration-150 hover:border-[#0F766E] hover:bg-[#F2F9FA] hover:text-[#0C4A6E]"
                  >
                    Critical Reflection on AI
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-teal-50">
                  {!heroImageError ? (
                    <img
                      src="/src/assets/images/teaching_toolkit_hero_1796492685046.jpg"
                      alt="Minimalist English educator workspace featuring an open lesson-planning notebook, a teal methodology reference book, a silver pen, and a tablet displaying a geometric blue-teal diagram in natural window light."
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                      <BookOpen className="h-12 w-12 text-[#0F766E]" aria-hidden="true" />
                      <p className="mt-4 text-base font-semibold text-[#0C4A6E]">
                        AI-Enhanced English Teaching Toolkit
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Didactics of English (503438690) · UNAD
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Section Index Strip */}
            <nav
              aria-label="Toolkit sections overview"
              className="mt-12 grid grid-cols-1 gap-3 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-5"
            >
              {PHASE_SECTIONS.map((phase) => (
                <a
                  key={phase.id}
                  href={`#${phase.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-colors duration-150 hover:border-[#0F766E]/50 hover:bg-[#F2F9FA]"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#0F766E]">
                    {phase.phaseIndex}
                  </span>
                  <span className="mt-2 text-sm font-semibold leading-snug text-slate-900 group-hover:text-[#0C4A6E]">
                    {phase.title}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Phases 2 through Critical Reflection */}
        {PHASE_SECTIONS.map((section, index) => {
          const isTinted = index % 2 === 1;

          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={`border-b border-slate-200 ${
                isTinted ? 'bg-[#F4FAFB]' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="flex flex-col gap-8">
                  <div>
                    <p className="text-sm font-semibold tabular-nums text-[#0F766E]">
                      Section {section.phaseIndex}
                    </p>
                    <h2
                      id={`${section.id}-heading`}
                      className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                    <h3 className="text-lg font-semibold text-[#0C4A6E]">
                      Pedagogical purpose and value
                    </h3>
                    <p className="mt-3 max-w-[70ch] text-lg leading-relaxed text-slate-700">
                      {section.pedagogicalPurpose}
                    </p>

                    {section.videoEmbedUrl && (
                      <div className="mt-8">
                        <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
                          <iframe
                            src={section.videoEmbedUrl}
                            title={section.videoTitle || section.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-8 border-t border-slate-200 pt-7">
                      <h3 className="text-lg font-semibold text-[#0C4A6E]">Resources</h3>
                      <div className="mt-4 flex flex-wrap gap-3.5">
                        {section.resources.map((resource) => (
                          <ResourceButton key={resource.id} resource={resource} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* References */}
        <section
          id="references"
          aria-labelledby="references-heading"
          className="bg-white"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-sm font-semibold tabular-nums text-[#0F766E]">
              Section 07
            </p>
            <h2
              id="references-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              References
            </h2>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <p className="text-lg leading-relaxed text-slate-800">
                Peachey, N. (2024).{' '}
                <em>AI activities and resources for English language teachers</em>.
                British Council.{' '}
                <a
                  href={REFERENCE_DOI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F766E] underline decoration-[#0F766E]/40 underline-offset-4 transition-colors hover:text-[#0C4A6E] hover:decoration-[#0C4A6E]"
                >
                  <span>{REFERENCE_DOI_URL}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#F4FAFB]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-700 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-medium text-slate-800">
            Yessica Carolina López Quisovoni · Didactics of English (503438690) · UNAD · December
            2026
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 font-semibold text-[#0C4A6E] transition-colors hover:bg-white hover:text-[#0F766E]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
