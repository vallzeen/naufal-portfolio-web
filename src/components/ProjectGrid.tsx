// Komponen ProjectGrid: Menampilkan grid kartu proyek
import type { Project } from '../types/portfolio';

interface ProjectGridProps {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
}

export function ProjectGrid({ projects, onProjectSelect }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <div
          key={project.id}
          className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-300/80 bg-white shadow-md transition-all duration-300 hover:border-indigo-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:shadow-sm dark:hover:border-cyan-400/50 dark:hover:shadow-md"
          onClick={() => onProjectSelect(project)}
        >
          {/* Thumbnail */}
          <div className="relative overflow-hidden">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {project.hkiCertified && (
              <div className="absolute top-3 right-3 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900 shadow-sm dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
                Terdaftar HKI
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {project.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-300 bg-slate-100 px-2 py-1 text-xs font-medium text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:font-normal dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Button */}
            <button className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
              Lihat Detail Studi Kasus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
