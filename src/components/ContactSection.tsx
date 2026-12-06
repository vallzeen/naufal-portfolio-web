import { useState } from 'react';
import type { ContactInfo } from '../types/portfolio';

interface ContactSectionProps {
  contactInfo: ContactInfo;
}

const ContactSection = ({ contactInfo }: ContactSectionProps) => {
  const [toastMessage, setToastMessage] = useState<string>('');
  const [showToast, setShowToast] = useState<boolean>(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage('Email berhasil disalin ke clipboard!');
      setShowToast(true);
      
      setTimeout(() => {
        setShowToast(false);
        setToastMessage('');
      }, 3000);
    }).catch(() => {
      setToastMessage('Gagal menyalin email. Coba lagi.');
      setShowToast(true);
      
      setTimeout(() => {
        setShowToast(false);
        setToastMessage('');
      }, 3000);
    });
  };

  return (
    <section className="border-y border-slate-200 bg-slate-50 px-6 py-16 transition-colors duration-300 dark:border-slate-700 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Hubungi Saya
        </h2>
        
        <div className="flex justify-center gap-6 mb-12">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-6 py-3 text-slate-800 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:bg-slate-100 dark:border-slate-600 dark:bg-gray-700 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:bg-blue-900"
            aria-label="GitHub Profile"
          >
            <svg
              className="h-6 w-6 text-slate-600 transition-colors group-hover:text-indigo-600 dark:text-gray-300 dark:group-hover:text-blue-400"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              GitHub
            </span>
          </a>

          <a
            href={contactInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-6 py-3 text-slate-800 shadow-sm transition-all duration-300 hover:border-pink-300 hover:bg-pink-50 dark:border-slate-600 dark:bg-gray-700 dark:text-slate-100 dark:hover:border-pink-400/50 dark:hover:bg-pink-900"
            aria-label="Instagram Profile"
          >
            <svg
              className="h-6 w-6 text-slate-600 transition-colors group-hover:text-pink-600 dark:text-gray-300 dark:group-hover:text-pink-400"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              Instagram
            </span>
          </a>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Atau kirim email langsung ke:
          </p>
          
          <button
            onClick={() => copyToClipboard(contactInfo.email)}
            className="group relative flex w-full max-w-full flex-wrap items-center justify-center gap-3 rounded-lg bg-indigo-600 px-4 py-3 text-white shadow-sm transition-all duration-300 hover:bg-indigo-700 hover:shadow-md dark:bg-blue-600 dark:hover:bg-blue-500 sm:w-auto sm:px-6"
            aria-label="Salin email"
          >
            <svg
              className="w-6 h-6 group-hover:scale-110 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
              />
            </svg>
            <span className="min-w-0 break-all text-base font-medium sm:text-lg">
              {contactInfo.email}
            </span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>

        {/* Toast Notification */}
        <div
          className={`fixed bottom-6 right-6 z-50 transform transition-all duration-500 ${
            showToast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
          role="alert"
          aria-live="polite"
        >
          <div
            className={`px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 max-w-xs mx-auto ${
              toastMessage.includes('Berhasil')
                ? 'bg-green-600 text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            {toastMessage.includes('Berhasil') ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
