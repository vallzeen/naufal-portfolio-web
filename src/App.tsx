import { portfolioData } from './data/portfolioData';

// Placeholder imports for the UI implementation owned by the UI agent.
// import { Header, Footer } from './components/layout';
// import { HeroSection, AboutSection, ExperienceSection, ProjectsSection, ContactSection } from './components/features';

function App() {
  return (
    <main className="min-h-screen bg-[#101114] text-white">
      {/* Replace this temporary shell with the layout and feature components. */}
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-24">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
          Portofolio · {portfolioData.profile.institution}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          {portfolioData.profile.name}
        </h1>
        <p className="mt-4 text-lg text-neutral-300">
          {portfolioData.profile.role}
        </p>
        <p className="mt-6 max-w-2xl leading-7 text-neutral-400">
          {portfolioData.profile.bio}
        </p>
        <p className="mt-8 text-sm text-neutral-400">
          {portfolioData.projects.length} proyek · Fokus pada{' '}
          {portfolioData.profile.focusAreas.join(', ')}
        </p>
      </div>
    </main>
  );
}

export default App;
