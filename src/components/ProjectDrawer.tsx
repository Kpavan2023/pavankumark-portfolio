import { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, ExternalLink, Star, GitFork, Calendar } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ARCHITECTURAL_EASE } from './Reveal';

export interface LiveRepoMeta {
  name: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  description: string | null;
}

interface ProjectDrawerProps {
  project: ProjectItem | null;
  repoMeta?: LiveRepoMeta;
  onClose: () => void;
}

export function ProjectDrawer({ project, repoMeta, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const formattedUpdate =
    repoMeta?.updatedAt && !Number.isNaN(Date.parse(repoMeta.updatedAt))
      ? new Date(repoMeta.updatedAt).toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric'
        })
      : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0C0C0F] border border-[#232329] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#232329]">
          <div>
            <p className="text-xs font-mono text-[#6B94FF]">
              {project.index} {project.domainLabel}
            </p>
            <h3
              id="project-drawer-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#F4F4F6]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#232329] bg-[#141418] text-[#D4D4DC] hover:text-[#F4F4F6] hover:border-[#6B94FF]/60 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-6 text-base text-[#D4D4DC] leading-relaxed">
          {project.summary}
        </p>

        {repoMeta && (
          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-mono text-[#9A9AA6] pb-5 border-b border-[#232329]">
            {repoMeta.language && <span>Primary Language: {repoMeta.language}</span>}
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#6B94FF]" />
              {repoMeta.stars} Stars
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <GitFork className="w-3.5 h-3.5 text-[#9A9AA6]" />
              {repoMeta.forks} Forks
            </span>
            {formattedUpdate && (
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-[#9A9AA6]" />
                Updated {formattedUpdate}
              </span>
            )}
          </div>
        )}

        <div className="mt-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#9A9AA6] mb-3">
            Implementation &amp; Engineering Highlights
          </h4>
          <ul className="space-y-3">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#D4D4DC] leading-relaxed">
                <span className="text-[#6B94FF] font-mono mt-0.5 shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 pt-5 border-t border-[#232329]">
          <p className="text-xs font-mono text-[#9A9AA6] mb-2">Technology Stack</p>
          <p className="text-sm font-mono text-[#F4F4F6]">
            {project.stack.join(' · ')}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2E5CE6] text-white text-sm font-semibold hover:bg-[#3D6BF2] transition-colors min-h-[44px]"
          >
            <span>Open Repository on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg border border-[#232329] text-sm font-medium text-[#D4D4DC] hover:text-[#F4F4F6] hover:border-[#6B94FF]/60 transition-colors min-h-[44px]"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
