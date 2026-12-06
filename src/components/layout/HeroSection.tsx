import type { MouseEvent } from 'react';
import { portfolioData } from '../../data/portfolioData';
import type { Profile } from '../../types/portfolio';

export interface HeroSectionProps {
  id?: string;
  profile?: Profile;
  headline?: string;
  projectsHref?: string;
  onViewProjects?: () => void;
  className?: string;
}

const DEFAULT_HEADLINE =
  'Electrical Engineering Undergraduate | Embedded Systems, IoT & Industrial Power Maintenance';

const PROJECT_SECTION_IDS = ['proyek', 'projects', 'proyek-hki', 'portfolio'];

export function HeroSection({
  id = 'tentang',
  profile = portfolioData.profile,
  headline = DEFAULT_HEADLINE,
  projectsHref = '#proyek',
  onViewProjects,
  className = '',
}: HeroSectionProps) {
  const hkiCount = portfolioData.projects.filter(
    (project) => project.achievements && project.achievements.length > 0
  ).length;

  const handleViewProjectsClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onViewProjects) {
      event.preventDefault();
      onViewProjects();
      return;
    }

    for (const candidateId of PROJECT_SECTION_IDS) {
      const target = document.getElementById(candidateId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${target.id}`);
        return;
      }
    }
  };

  return (
    <section
      id={id}
      aria-labelledby="hero-heading"
      className={`relative overflow-hidden border-b border-slate-200/80 bg-industrial-grid py-16 sm:py-24 lg:py-28 dark:border-slate-800/80 ${className}`}
    >
      {/* Alias anchors for flexible cross-component linking */}
      {id !== 'about' && <span id="about" className="sr-only" aria-hidden="true" />}
      {id !== 'hero' && <span id="hero" className="sr-only" aria-hidden="true" />}

      {/* Subtle Ambient Electric Blue / Cyan Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/15 via-cyan-400/12 to-transparent blur-3xl dark:from-sky-500/20 dark:via-cyan-400/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/10"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Engineering Identity & CTAs */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            {/* Institution & System Status Badge */}
            <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-500/25 bg-white/85 px-3.5 py-1.5 shadow-xs backdrop-blur-xs dark:border-cyan-400/25 dark:bg-slate-900/85">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-slate-700 dark:text-slate-200">
                {profile.role} · {profile.institution}
              </span>
            </div>

            {/* Full Name */}
            <h1
              id="hero-heading"
              className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] dark:text-white"
            >
              {profile.name}
            </h1>

            {/* Technical Headline */}
            <p className="mt-4 border-l-2 border-sky-500 pl-3.5 font-mono text-xs font-semibold leading-relaxed tracking-wide text-sky-700 sm:text-sm dark:border-cyan-400 dark:text-cyan-300">
              {headline}
            </p>

            {/* Bio Summary */}
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-300">
              {profile.bio}
            </p>

            {/* Focus Domain Chips */}
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Bidang Fokus Utama">
              {profile.focusAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300/80 bg-slate-100/90 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-xs bg-sky-500 dark:bg-cyan-400"
                    aria-hidden="true"
                  />
                  {area}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={projectsHref}
                onClick={handleViewProjectsClick}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-600 hover:to-indigo-500 hover:shadow-lg hover:shadow-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:from-sky-500 dark:to-cyan-500 dark:text-slate-950 dark:font-bold dark:focus-visible:ring-offset-slate-950"
              >
                <span>Lihat Proyek</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <a
                href={profile.contact.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 dark:focus-visible:ring-offset-slate-950"
              >
                <svg
                  className="h-4 w-4 text-slate-700 transition-colors group-hover:text-indigo-700 dark:text-slate-300 dark:group-hover:text-cyan-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                <span>GitHub {profile.contact.github.label}</span>
                <svg
                  className="h-3.5 w-3.5 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-700 dark:text-slate-400 dark:group-hover:text-cyan-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>

            {/* Key Engineering Telemetry Strip */}
            <dl className="mt-10 grid w-full grid-cols-3 gap-3 border-t border-slate-200/90 pt-6 sm:max-w-xl dark:border-slate-800/90">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Proyek Teknis
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  0{portfolioData.projects.length}
                  <span className="ml-1 text-xs font-normal text-indigo-700 dark:text-cyan-400">
                    Unit
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Sertifikasi HKI
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  0{hkiCount}
                  <span className="ml-1 text-xs font-normal text-indigo-700 dark:text-cyan-400">
                    Terdaftar
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Uji Trafo PKT
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  53,8
                  <span className="ml-1 text-xs font-normal text-indigo-700 dark:text-cyan-400">
                    kV BDV
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Modern Industrial Framed Avatar */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              {/* Outer Offset Technical Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl border border-dashed border-sky-500/30 bg-gradient-to-br from-sky-500/8 via-transparent to-cyan-500/12 dark:border-cyan-400/25"
              />

              {/* Corner Calibration Reticles */}
              <span
                aria-hidden="true"
                className="absolute -top-3.5 -left-3.5 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-sky-600 dark:border-cyan-400"
              />
              <span
                aria-hidden="true"
                className="absolute -top-3.5 -right-3.5 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-sky-600 dark:border-cyan-400"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-3.5 -left-3.5 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-sky-600 dark:border-cyan-400"
              />
              <span
                aria-hidden="true"
                className="absolute -right-3.5 -bottom-3.5 h-5 w-5 rounded-br-md border-r-2 border-b-2 border-sky-600 dark:border-cyan-400"
              />

              {/* Main Framed Card */}
              <div className="industrial-panel relative overflow-hidden rounded-2xl p-3">
                {/* Top Instrument Bar */}
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    ENG.PROFILE // ITK
                  </span>
                  <span className="text-indigo-700 dark:text-cyan-400">11/0.525 kV · MCU</span>
                </div>

                {/* Portrait Image Container */}
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
                  <img
                    src={profile.contact.avatar}
                    alt={`Foto profil ${profile.name}`}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
                  />

                  {/* Bottom Embedded Overlay Tag */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-white/15 bg-slate-950/75 px-3 py-2 text-white backdrop-blur-md">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                        Spesialisasi Inti
                      </p>
                      <p className="text-xs font-semibold text-slate-100">
                        Embedded · IoT · Power System
                      </p>
                    </div>
                    <span className="rounded-md bg-cyan-400/15 px-2 py-1 font-mono text-[10px] font-semibold text-cyan-300">
                      S1 TE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
