import { portfolioData } from '../../data/portfolioData';
import type { Profile, SocialLink } from '../../types/portfolio';

export interface FooterProps {
  id?: string;
  profile?: Profile;
  className?: string;
}

function SocialIcon({ icon }: { icon: SocialLink['icon'] }) {
  switch (icon) {
    case 'github':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );
    case 'instagram':
      return (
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
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'email':
      return (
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
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
  }
}

export function Footer({
  id = 'footer',
  profile = portfolioData.profile,
  className = '',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks: { key: string; title: string; link: SocialLink }[] = [
    { key: 'github', title: 'GitHub', link: profile.contact.github },
    { key: 'instagram', title: 'Instagram', link: profile.contact.instagram },
    { key: 'email', title: 'Email', link: profile.contact.email },
  ];

  return (
    <footer
      id={id}
      className={`relative border-t border-slate-200/90 bg-white/80 backdrop-blur-xs dark:border-slate-800/90 dark:bg-slate-950/90 ${className}`}
    >
      {/* Top Electric Hairline Highlight */}
      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-cyan-500/45 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Identity & Institution */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-indigo-200 bg-indigo-50 font-mono text-[10px] font-bold text-indigo-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
                NZF
              </span>
              <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                {profile.name}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {profile.role} · {profile.institution}
            </p>
          </div>

          {/* Social & Contact Links */}
          <ul className="flex flex-wrap items-center gap-2.5" aria-label="Tautan Sosial Media dan Kontak">
            {socialLinks.map(({ key, title, link }) => {
              const isExternal = link.url.startsWith('http');
              return (
                <li key={key}>
                  <a
                    href={link.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${title}: ${link.label}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                  >
                    <SocialIcon icon={link.icon} />
                    <span className="font-mono">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-200/70 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/70 dark:text-slate-400">
          <p>
            &copy; {currentYear} <span className="font-medium text-slate-700 dark:text-slate-200">{profile.name}</span>. Hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] text-slate-600 dark:text-slate-500">
            Embedded Systems · IoT · Industrial Power Maintenance
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
