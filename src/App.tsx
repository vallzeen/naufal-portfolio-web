import { useEffect, useState } from 'react';
import ContactSection from './components/ContactSection';
import FilterTabs from './components/FilterTabs';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectModal } from './components/ProjectModal';
import ThemeToggle from './components/ThemeToggle';
import {
  Footer,
  HeroSection,
  MagangSection,
  Navbar,
  SkillsSection,
} from './components/layout';
import { contactInfo, portfolioData } from './data/portfolioData';
import type { Category, Project } from './types/portfolio';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    selectedCategory === 'all'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <>
      <Navbar
        themeToggle={
          <ThemeToggle
            isDark={isDark}
            onToggle={() => setIsDark((current) => !current)}
          />
        }
      />

      <main>
        <HeroSection />
        <MagangSection />

        <section
          id="proyek"
          aria-labelledby="projects-heading"
          className="relative border-b border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-cyan-300">
                Portfolio &amp; Studi Kasus
              </p>
              <h2
                id="projects-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              >
                Proyek Teknik &amp; HKI
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-300">
                Eksplorasi proyek embedded systems, IoT, dan rekayasa perangkat keras.
              </p>
            </div>

            <FilterTabs
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            {visibleProjects.length > 0 ? (
              <ProjectGrid
                projects={visibleProjects}
                onProjectSelect={setSelectedProject}
              />
            ) : (
              <p className="text-center text-sm text-slate-600 dark:text-slate-300" role="status">
                Belum ada proyek pada kategori ini.
              </p>
            )}
          </div>
        </section>

        <SkillsSection />

        <div id="kontak" className="scroll-mt-20">
          <ContactSection contactInfo={contactInfo} />
        </div>

        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
