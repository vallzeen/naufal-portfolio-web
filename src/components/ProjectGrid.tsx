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
          className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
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
              <div className="absolute top-3 right-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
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
                  className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs rounded-md"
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
