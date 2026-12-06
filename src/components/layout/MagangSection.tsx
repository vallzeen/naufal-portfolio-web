import { useEffect, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import type { InternshipDetail } from '../../types/portfolio';

export interface MagangSectionProps {
  id?: string;
  internship?: InternshipDetail;
  /** Callback opsional jika aplikasi utama menyediakan modal global untuk pratinjau gambar */
  onPreviewPoster?: (posterSrc: string, title: string) => void;
  className?: string;
}

const MAX_BDV_SCALE_KV = 60;

function formatDecimalId(value: number): string {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

export function MagangSection({
  id = 'magang',
  internship = portfolioData.internship,
  onPreviewPoster,
  className = '',
}: MagangSectionProps) {
  const [posterModalOpen, setPosterModalOpen] = useState(false);

  const { bdvResults, assets } = internship;
  const posterUrl = assets.poster ?? '/assets/magang/poster-kp-trafo.jpg';
  const certificateUrl = assets.certificate ?? '/assets/magang/sertifikat-kp-pkt.pdf';

  const leakedPercent = Math.min(100, Math.round((bdvResults.leakedOil / MAX_BDV_SCALE_KV) * 100));
  const purifiedPercent = Math.min(
    100,
    Math.round((bdvResults.purifiedOil / MAX_BDV_SCALE_KV) * 100)
  );
  const deltaKv = bdvResults.purifiedOil - bdvResults.leakedOil;

  useEffect(() => {
    if (!posterModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPosterModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [posterModalOpen]);

  const handleOpenPoster = () => {
    if (onPreviewPoster) {
      onPreviewPoster(posterUrl, internship.title);
      return;
    }
    setPosterModalOpen(true);
  };

  return (
    <section
      id={id}
      aria-labelledby="magang-heading"
      className={`relative border-b border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80 ${className}`}
    >
      {/* Alias anchors for cross-component navigation */}
      {id !== 'pengalaman-magang' && (
        <span id="pengalaman-magang" className="sr-only" aria-hidden="true" />
      )}
      {id !== 'internship' && <span id="internship" className="sr-only" aria-hidden="true" />}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-600 dark:bg-cyan-400" aria-hidden="true" />
            Pengalaman Kerja Praktik · Industrial Power
          </div>

          <h2
            id="magang-heading"
            className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {internship.company}{' '}
            <span className="text-indigo-700 dark:text-cyan-400">
              — Pabrik 4 (Trafo 02-TR-321 11/0.525 kV)
            </span>
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300/80 bg-slate-100 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800/90">
              <svg
                className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M16 2v4" />
                <path d="M8 2v4" />
                <path d="M3 10h18" />
              </svg>
              {internship.period}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300/80 bg-slate-100 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800/90">
              <svg
                className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              {internship.department}
            </span>
          </div>
        </div>

        {/* Main Two-Column Industrial Grid */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column (7 cols): Technical Analysis, BDV Telemetry & Certificate Action */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Case Study Overview Card */}
            <div className="industrial-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Studi Kasus Pemeliharaan Trafo Distribusi
                </span>
                <span className="rounded-md bg-sky-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  02-TR-321 · 11/0.525 kV
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-slate-900 sm:text-lg dark:text-slate-100">
                {internship.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {internship.technicalDetails}
              </p>

              {/* BDV Dielectric Comparison Telemetry Module */}
              <div className="mt-6 rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-slate-800 dark:bg-slate-950/75">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                      Komparasi Uji Breakdown Voltage (BDV)
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Evaluasi kekuatan dielektrik isolasi cair berdasarkan standar{' '}
                      <strong className="font-mono font-semibold text-sky-700 dark:text-cyan-300">
                        {bdvResults.standard}
                      </strong>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-3 py-1 font-mono text-xs font-bold text-sky-700 dark:border-cyan-400/35 dark:bg-cyan-400/15 dark:text-cyan-300">
                    Standar {bdvResults.standard}
                  </span>
                </div>

                {/* Dual Metric Cards */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {/* Metric 1: Leaked Oil (9,8 kV) */}
                  <div className="rounded-xl border border-rose-500/30 bg-white p-4 shadow-sm dark:border-rose-500/30 dark:bg-slate-900/90">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        BDV Oli Rembes
                      </span>
                      <span className="inline-flex h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
                    </div>

                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400">
                        {formatDecimalId(bdvResults.leakedOil)}
                      </span>
                      <span                       className="font-mono text-sm font-bold text-rose-700 dark:text-rose-400">
                        kV
                      </span>
                    </div>

                    {/* Visual Gauge Bar */}
                    <div
                      className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                      role="progressbar"
                      aria-label="BDV Oli Rembes"
                      aria-valuenow={bdvResults.leakedOil}
                      aria-valuemin={0}
                      aria-valuemax={MAX_BDV_SCALE_KV}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-500"
                        style={{ width: `${leakedPercent}%` }}
                      />
                    </div>

                    <p className="mt-2.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                      Kategori:{' '}
                      <span                       className="font-semibold text-rose-700 dark:text-rose-400">
                        {bdvResults.leakedOilCategory}
                      </span>
                    </p>
                  </div>

                  {/* Metric 2: Purified Oil (53,8 kV) */}
                  <div className="rounded-xl border border-cyan-500/40 bg-white p-4 shadow-sm dark:border-cyan-400/35 dark:bg-slate-900/90">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
                        BDV Oli Purifikasi
                      </span>
                      <span className="rounded-sm bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        +{formatDecimalId(deltaKv)} kV
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span                       className="font-mono text-3xl font-extrabold tracking-tight text-indigo-700 dark:text-cyan-300">
                        {formatDecimalId(bdvResults.purifiedOil)}
                      </span>
                      <span className="font-mono text-sm font-bold text-indigo-700 dark:text-cyan-300">
                        kV
                      </span>
                    </div>

                    {/* Visual Gauge Bar */}
                    <div
                      className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                      role="progressbar"
                      aria-label="BDV Oli Purifikasi"
                      aria-valuenow={bdvResults.purifiedOil}
                      aria-valuemin={0}
                      aria-valuemax={MAX_BDV_SCALE_KV}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400"
                        style={{ width: `${purifiedPercent}%` }}
                      />
                    </div>

                    <p className="mt-2.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                      Kategori:{' '}
                      <span                       className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {bdvResults.purifiedOilCategory} ({bdvResults.standard})
                      </span>
                    </p>
                  </div>
                </div>

                {/* Scale Reference Footer */}
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-600 dark:text-slate-500">
                  <span>0 kV</span>
                  <span>Ambang Kritis &lt; 30 kV</span>
                  <span>Skala Uji {MAX_BDV_SCALE_KV} kV</span>
                </div>
              </div>

              {/* Engineering Recommendation Box */}
              <div className="mt-5 flex items-start gap-3.5 rounded-xl border border-sky-500/25 bg-sky-500/8 p-4 dark:border-cyan-400/25 dark:bg-cyan-400/8">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600/15 text-sky-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-cyan-300">
                    Rekomendasi Strategi Pemeliharaan
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {internship.recommendation}
                  </p>
                </div>
              </div>

              {/* Document Action Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-600 hover:to-indigo-500 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:from-sky-500 dark:to-cyan-500 dark:text-slate-950 dark:font-bold"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M9 15h6" />
                    <path d="M9 11h6" />
                  </svg>
                  <span>Buka Sertifikat KP</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={handleOpenPoster}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" x2="14" y1="3" y2="10" />
                    <line x1="3" x2="10" y1="21" y2="14" />
                  </svg>
                  <span>Perbesar Poster KP</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Poster KP Preview */}
          <div className="lg:col-span-5">
            <div className="industrial-panel overflow-hidden rounded-2xl p-3.5">
              {/* Top Instrument Header */}
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" aria-hidden="true" />
                  POSTER ILMIAH KP
                </span>
                <span>PKT · PABRIK 4</span>
              </div>

              <button
                type="button"
                onClick={handleOpenPoster}
                aria-label="Klik untuk memperbesar poster Kerja Praktik Trafo 02-TR-321"
                className="group relative block w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-800 dark:bg-slate-950"
              >
                <img
                  src={posterUrl}
                  alt="Poster Kerja Praktik Analisis Trafo 02-TR-321 di PT. Pupuk Kalimantan Timur"
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent p-4 opacity-95 transition-opacity group-hover:opacity-100">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
                      Pratinjau Dokumen Teknis
                    </p>
                    <p className="text-xs font-medium text-white">
                      Analisis Kebocoran &amp; Uji BDV Trafo 02-TR-321
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-slate-900/85 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                    Zoom
                  </span>
                </div>
              </button>

              <p className="mt-2.5 px-1 text-xs text-slate-600 dark:text-slate-400">
                Klik poster untuk melihat diagram hasil investigasi seal bushing dan tabel pengujian{' '}
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                  {bdvResults.standard}
                </span>{' '}
                resolusi penuh.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Built-in Accessible Poster Lightbox Modal */}
      {posterModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Penuh Poster Kerja Praktik PT. Pupuk Kalimantan Timur"
          onClick={() => setPosterModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md sm:p-6 dark:bg-slate-950/85"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 dark:border-slate-800">
              <div className="min-w-0 pr-4">
                <p className="truncate font-mono text-xs font-semibold text-indigo-700 dark:text-cyan-300">
                  POSTER KP · PT. PUPUK KALIMANTAN TIMUR (TRAFO 02-TR-321)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={posterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  Tab Baru
                </a>
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(false)}
                  aria-label="Tutup pratinjau poster"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-rose-500/50 dark:hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-slate-50 p-3 sm:p-5 dark:bg-slate-950">
              <img
                src={posterUrl}
                alt="Poster Kerja Praktik Analisis Trafo 02-TR-321 ukuran penuh"
                className="mx-auto h-auto max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default MagangSection;
