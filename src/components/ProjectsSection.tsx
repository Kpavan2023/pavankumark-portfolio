import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, PROFILE, ProjectItem } from '../data/portfolio';
import { LiveRepoMeta } from './ProjectDrawer';
import { ARCHITECTURAL_EASE, Reveal } from './Reveal';

type ProjectFilter = 'all' | 'ai' | 'systems';

interface ProjectsSectionProps {
  reposMap: Record<string, LiveRepoMeta>;
  followersCount: number | null;
  publicReposCount: number | null;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: Array<{ id: ProjectFilter; label: string }> = [
  { id: 'all', label: 'All Systems' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'systems', label: 'Security & Full-Stack' }
];

export function ProjectsSection({
  reposMap,
  followersCount,
  publicReposCount,
  onSelectProject
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-20 border-t border-[#232329]/70">
      <div className="max-w-[1160px] mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono text-[#6B94FF] mb-2">Selected Systems</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6]">
                Featured Engineering Work
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by domain"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0C0C0F] border border-[#232329] self-start"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                      isActive ? 'text-white font-semibold' : 'text-[#9A9AA6] hover:text-[#F4F4F6]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterActive"
                        transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#2E5CE6]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const liveRepo = reposMap[project.repoName];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: ARCHITECTURAL_EASE
                  }}
                  className="group w-full rounded-2xl bg-[#0C0C0F] border border-[#232329] hover:border-[#6B94FF]/60 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#9A9AA6] mb-3">
                      <span>
                        {project.index} {project.domainLabel}
                      </span>
                      {liveRepo && (
                        <span className="tabular-nums text-[#D4D4DC]">
                          {liveRepo.language ? `${liveRepo.language} · ` : ''}
                          {liveRepo.stars} ★
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F6] mb-3">
                      {project.title}
                    </h3>

                    <ul className="space-y-2.5 text-sm text-[#B8B8C6] leading-relaxed">
                      {project.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="text-[#6B94FF] font-mono shrink-0">—</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#232329]">
                    <p className="text-xs font-mono text-[#9A9AA6] leading-relaxed mb-4">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B94FF] hover:text-[#8EAEFF] transition-colors min-h-[40px]"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4D4DC] hover:text-[#F4F4F6] transition-colors min-h-[40px]"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Full-width GitHub archive callout */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-[#232329] bg-[#0C0C0F] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F6]">
                Explore More Systems on GitHub
              </h3>
              <p className="mt-1.5 text-sm text-[#9A9AA6] max-w-2xl">
                {publicReposCount !== null
                  ? `${publicReposCount} public repositories${
                      followersCount !== null ? ` · ${followersCount} followers` : ''
                    } — spanning AI systems, real-time monitoring, and full-stack applications.`
                  : 'And 4+ additional projects on GitHub covering AI systems, real-time applications, and full-stack tools.'}
              </p>
            </div>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#232329] bg-[#141418] text-sm font-semibold text-[#F4F4F6] hover:border-[#6B94FF]/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Github className="w-4 h-4 text-[#6B94FF]" />
              <span>View GitHub Profile</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
