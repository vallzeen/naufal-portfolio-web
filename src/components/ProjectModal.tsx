import type { Project } from '../types/portfolio';
import { useState, useEffect } from 'react';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedImage, setSelectedImage] = useState(project.images[0]);

  // Handle keyboard escape to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl animate-in fade-in zoom-in duration-200 dark:border-slate-700 dark:bg-gray-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-800 shadow-sm transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-black/60 dark:text-white dark:hover:bg-black"
          aria-label="Tutup modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-800 dark:text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Image Gallery */}
        <div className="relative">
          <img
            src={selectedImage}
            alt={`${project.title} - Detail`}
            className="w-full h-64 sm:h-96 object-cover"
          />
          {/* Thumbnail Slider */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {project.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === img
                      ? 'border-indigo-500 ring-2 ring-indigo-500 ring-offset-2 dark:border-cyan-400 dark:ring-cyan-400 dark:ring-offset-gray-900'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium capitalize text-indigo-800 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                {project.category}
              </span>
              {project.hkiCertified && (
                <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-medium text-amber-800 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Terdaftar HKI
                </span>
              )}
            </div>
            <h2 className="mb-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              {project.title}
            </h2>
            <p className="text-lg text-slate-600 dark:text-gray-300">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-gray-400">
              Teknologi
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-300 bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div className="mb-8">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
              Spesifikasi Teknis
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex flex-col rounded-lg border border-slate-300/80 bg-slate-50 p-3 dark:border-slate-700 dark:bg-gray-800/50"
                >
                  <span className="mb-1 text-xs text-slate-600 dark:text-gray-400">
                    {spec.label}
                  </span>
                  <span className="text-sm font-medium text-slate-900 dark:text-gray-200">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          {project.hkiCertified && project.hkiPdf && (
            <div className="flex gap-4">
              <a
                href={project.hkiPdf}
                download
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition-colors hover:bg-indigo-700 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Unduh Sertifikat HKI
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
