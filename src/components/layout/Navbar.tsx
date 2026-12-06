import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { portfolioData } from '../../data/portfolioData';

export interface NavItem {
  label: string;
  href: string;
  targetIds: string[];
}

export interface NavbarProps {
  /** Slot utama untuk komponen ThemeToggle dari fitur eksternal */
  themeToggle?: ReactNode;
  /** Alias slot kanan untuk fleksibilitas integrasi */
  rightSlot?: ReactNode;
  /** Alias tambahan untuk aksi kanan pada navbar */
  actions?: ReactNode;
  /** Mendukung penyisipan langsung <Navbar><ThemeToggle /></Navbar> */
  children?: ReactNode;
  /** Daftar item navigasi opsional */
  items?: NavItem[];
  className?: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    label: 'Tentang',
    href: '#tentang',
    targetIds: ['tentang', 'about', 'hero', 'profil'],
  },
  {
    label: 'Pengalaman Magang',
    href: '#magang',
    targetIds: ['magang', 'pengalaman-magang', 'internship', 'experience'],
  },
  {
    label: 'Proyek & HKI',
    href: '#proyek',
    targetIds: ['proyek', 'projects', 'proyek-hki', 'portfolio'],
  },
  {
    label: 'Keahlian',
    href: '#keahlian',
    targetIds: ['keahlian', 'skills', 'kompetensi'],
  },
  {
    label: 'Kontak',
    href: '#kontak',
    targetIds: ['kontak', 'contact', 'hubungi', 'footer'],
  },
];

function findTargetElement(targetIds: string[]): HTMLElement | null {
  for (const id of targetIds) {
    const el = document.getElementById(id);
    if (el) return el;
  }
  return null;
}

export function Navbar({
  themeToggle,
  rightSlot,
  actions,
  children,
  items = DEFAULT_NAV_ITEMS,
  className = '',
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(items[0]?.href ?? '#tentang');

  const resolvedThemeSlot = themeToggle ?? rightSlot ?? actions ?? children;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const viewportOffset = 140;
      let currentActive = items[0]?.href ?? '#tentang';

      for (const item of items) {
        const el = findTargetElement(item.targetIds);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportOffset) {
            currentActive = item.href;
          }
        }
      }

      setActiveHref(currentActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    const target = findTargetElement(item.targetIds);
    setMobileMenuOpen(false);
    setActiveHref(item.href);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${target.id}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full glass-nav transition-shadow duration-300 ${
        isScrolled
          ? 'shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.65)]'
          : ''
      } ${className}`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#tentang"
          onClick={(e) => handleNavClick(e, items[0] ?? DEFAULT_NAV_ITEMS[0])}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${portfolioData.profile.name} — Kembali ke atas`}
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-100 via-cyan-50 to-white text-indigo-700 shadow-inner transition-colors group-hover:border-indigo-400 dark:border-cyan-400/30 dark:from-sky-500/20 dark:via-cyan-400/10 dark:to-slate-900 dark:text-cyan-300">
            <span className="font-mono text-xs font-bold tracking-tighter">NZF</span>
            <span
              className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-500 ring-2 ring-slate-50 dark:bg-cyan-400 dark:ring-slate-950"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 dark:text-slate-100 dark:group-hover:text-cyan-300">
              {portfolioData.profile.name}
            </span>
            <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-600 sm:block dark:text-slate-400">
              Electrical Eng · ITK
            </span>
          </div>
        </a>

        {/* Desktop Quick Navigation */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-800 dark:bg-cyan-400/12 dark:text-cyan-300'
                    : 'text-slate-700 hover:bg-slate-200/60 hover:text-indigo-800 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: ThemeToggle Slot & Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          {resolvedThemeSlot !== undefined && resolvedThemeSlot !== null && (
            <div
              data-slot="theme-toggle"
              className="flex items-center justify-center"
            >
              {resolvedThemeSlot}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/80 bg-white/80 text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 dark:focus-visible:ring-cyan-400"
          >
            {mobileMenuOpen ? (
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
            ) : (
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
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h11" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigasi Seluler"
          className="border-t border-slate-200/80 bg-slate-50/95 px-4 pt-2 pb-4 backdrop-blur-xl md:hidden dark:border-slate-800/80 dark:bg-slate-950/95"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {items.map((item, idx) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-cyan-400/12 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-200/70 hover:text-indigo-800 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-slate-600 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </span>
                  <svg
                    className={`h-4 w-4 transition-transform ${
                      isActive ? 'translate-x-0.5 text-cyan-500' : 'text-slate-400'
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
