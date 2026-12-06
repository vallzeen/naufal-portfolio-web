import type { ReactNode } from 'react';
import { portfolioData } from '../../data/portfolioData';

export interface SkillItem {
  name: string;
  tag: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: 'embedded' | 'power' | 'software';
  skills: SkillItem[];
  supportingTools: string[];
}

export interface SkillsSectionProps {
  id?: string;
  categories?: SkillCategory[];
  className?: string;
}

const DEFAULT_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'microcontrollers-embedded',
    code: 'MOD-01 // EMBEDDED & RF',
    title: 'Microcontrollers & Embedded',
    subtitle:
      'Perancangan perangkat keras sistem tertanam, akuisisi multi-sensor, aktuator presisi, dan jaringan sensor nirkabel jarak jauh.',
    icon: 'embedded',
    skills: [
      {
        name: 'Arduino',
        tag: 'MCU · Hardware Control',
        summary:
          'Kendali Robot Pemadam Api multi-sensor (terdaftar HKI) serta otomasi suhu-kelembapan alat Nectadry.',
      },
      {
        name: 'ESP32',
        tag: 'Edge Gateway · Wi-Fi',
        summary:
          'Gateway telemetri IoT real-time dan pengontrol sistem akses pintu otomatis berbasis solenoid.',
      },
      {
        name: 'LoRa',
        tag: 'Long-Range WSN',
        summary:
          'Komunikasi radio jarak jauh berdaya rendah untuk node deteksi dini kebakaran hutan (DHT22 & MQ-2).',
      },
    ],
    supportingTools: [
      'Flame Sensor Array',
      'DHT22 & MQ-2',
      'Motor Servo MG90S',
      'Driver L298N',
      'Relay & Solenoid',
    ],
  },
  {
    id: 'industrial-power',
    code: 'MOD-02 // HIGH VOLTAGE & PLANT',
    title: 'Industrial & Power',
    subtitle:
      `Diagnostik peralatan tegangan menengah/rendah dan keandalan aset distribusi tenaga listrik mengacu standar ${portfolioData.internship.bdvResults.standard}.`,
    icon: 'power',
    skills: [
      {
        name: 'Transformer BDV Testing IEC 60422',
        tag: `${portfolioData.internship.bdvResults.standard} · Dielectric`,
        summary:
          'Pengujian & evaluasi Breakdown Voltage isolasi oli Trafo 11/0.525 kV (9,8 kV oli rembes vs 53,8 kV hasil purifikasi).',
      },
      {
        name: 'Preventive Maintenance',
        tag: 'Proactive Reliability',
        summary:
          'Investigasi kegagalan komponen (wear-out seal bushing) & penyusunan jadwal perawatan berkala di PT. Pupuk Kalimantan Timur.',
      },
    ],
    supportingTools: [
      'Trafo Distribusi 11/0.525 kV',
      'Oil Purification Assessment',
      'Root Cause Failure Analysis',
      'Industrial Electrical Safety',
    ],
  },
  {
    id: 'software-iot-platforms',
    code: 'MOD-03 // FIRMWARE & CLOUD',
    title: 'Software & IoT Platforms',
    subtitle:
      'Pengembangan firmware deterministik, protokol pesan ringan M2M, visualisasi telemetri real-time, dan otomasi berbasis suara.',
    icon: 'software',
    skills: [
      {
        name: 'C++',
        tag: 'Embedded Firmware',
        summary:
          'Pemrograman mikrokontroler untuk pembacaan sensor analog/digital dan logika aktuasi respons cepat.',
      },
      {
        name: 'Python',
        tag: 'Scripting & Data',
        summary:
          'Otomasi pengolahan data pengujian teknis, integrasi skrip sistem, dan pemodelan parameter rekayasa.',
      },
      {
        name: 'MQTT',
        tag: 'Pub/Sub Telemetry',
        summary:
          'Transmisi paket data sensor ringan dan andal dari gateway ESP32 menuju server pemantauan cloud.',
      },
      {
        name: 'ThingsBoard',
        tag: 'IoT Dashboard',
        summary:
          'Visualisasi metrik suhu, kelembapan, dan konsentrasi asap/gas secara real-time untuk pemantauan lapangan.',
      },
      {
        name: 'Google Assistant Integration',
        tag: 'Voice Automation',
        summary:
          'Integrasi perintah suara smart door lock yang terhubung dengan logging aktivitas ke Telegram & Google Spreadsheets.',
      },
    ],
    supportingTools: ['Telegram Bot API', 'Google Spreadsheets Logging', 'Serial & I2C/SPI'],
  },
];

function CategoryIcon({ type }: { type: SkillCategory['icon'] }): ReactNode {
  switch (type) {
    case 'embedded':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2" />
          <path d="M15 20v2" />
          <path d="M2 15h2" />
          <path d="M2 9h2" />
          <path d="M20 15h2" />
          <path d="M20 9h2" />
          <path d="M9 2v2" />
          <path d="M9 20v2" />
        </svg>
      );
    case 'power':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'software':
      return (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export function SkillsSection({
  id = 'keahlian',
  categories = DEFAULT_SKILL_CATEGORIES,
  className = '',
}: SkillsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby="skills-heading"
      className={`relative border-b border-slate-200/80 bg-industrial-dots py-20 sm:py-24 dark:border-slate-800/80 ${className}`}
    >
      {id !== 'skills' && <span id="skills" className="sr-only" aria-hidden="true" />}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-sky-600 dark:bg-cyan-400"
                aria-hidden="true"
              />
              Matriks Kompetensi Teknis
            </div>
            <h2
              id="skills-heading"
              className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            >
              Arsitektur Keahlian{' '}
              <span className="text-indigo-700 dark:text-cyan-400">Embedded, Power &amp; IoT</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Kombinasi rekayasa perangkat keras lapangan, pengujian sistem tenaga berstandar
            internasional, serta integrasi perangkat lunak telemetri modern.
          </p>
        </div>

        {/* 3-Column Technical Matrix */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.id}
              className="industrial-panel flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                {/* Card Top Bar */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-700 dark:text-cyan-300">
                    {category.code}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <CategoryIcon type={category.icon} />
                  </div>
                </div>

                {/* Category Title & Subtitle */}
                <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.subtitle}
                </p>

                {/* Core Skill Items */}
                <ul className="mt-6 space-y-3" aria-label={`Keahlian ${category.title}`}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-xl border border-slate-300/80 bg-slate-50/85 p-3.5 shadow-md transition-all hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/65 dark:shadow-sm dark:hover:border-cyan-400/40 dark:hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                        <span className="rounded-md border border-sky-500/20 bg-sky-500/8 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
                          {skill.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Supporting Ecosystem Chips */}
              <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-500">
                  Perangkat &amp; Ekosistem Pendukung
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {category.supportingTools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
