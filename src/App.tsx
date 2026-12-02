import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDrawer, LiveRepoMeta } from './components/ProjectDrawer';
import { AboutSection } from './components/AboutSection';
import { ResearchAndCredentialsSection } from './components/ResearchAndCredentialsSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE, ProjectItem } from './data/portfolio';

interface GitHubApiResponse {
  available: boolean;
  profile: {
    publicRepos: number;
    followers: number | null;
    htmlUrl: string;
  };
  repos: Record<string, LiveRepoMeta>;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [githubData, setGithubData] = useState<GitHubApiResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubApiResponse | null) => {
        if (!cancelled && data) {
          setGithubData(data);
        }
      })
      .catch(() => {
        // Silent graceful fallback to static verified defaults
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const publicReposCount =
    githubData?.available && typeof githubData.profile?.publicRepos === 'number'
      ? githubData.profile.publicRepos
      : null;

  const followersCount =
    githubData?.available && typeof githubData.profile?.followers === 'number'
      ? githubData.profile.followers
      : null;

  const reposMap = githubData?.repos ?? {};

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F4F4F6] flex flex-col">
        <Navbar />

        <main className="flex-1">
          <HeroSection publicReposCount={publicReposCount} />

          <ProjectsSection
            reposMap={reposMap}
            followersCount={followersCount}
            publicReposCount={publicReposCount}
            onSelectProject={setSelectedProject}
          />

          <AboutSection />

          <ResearchAndCredentialsSection />

          <ContactSection />
        </main>

        <footer className="border-t border-[#232329] bg-[#050505] py-8">
          <div className="max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9A9AA6]">
            <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4F4F6] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4F4F6] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="hover:text-[#F4F4F6] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {selectedProject && (
            <ProjectDrawer
              key={selectedProject.id}
              project={selectedProject}
              repoMeta={reposMap[selectedProject.repoName]}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
