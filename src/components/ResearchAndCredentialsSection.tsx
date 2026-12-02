import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Award, BookOpen } from 'lucide-react';
import {
  CERTIFICATES,
  CertificateCategory,
  PUBLICATION
} from '../data/portfolio';
import { ARCHITECTURAL_EASE, Reveal } from './Reveal';

const CATEGORY_ORDER: CertificateCategory[] = [
  'hackathons',
  'programming',
  'softskills'
];

export function ResearchAndCredentialsSection() {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>('hackathons');

  const activeGroup = CERTIFICATES[activeCategory];

  return (
    <>
      {/* IEEE Publication Section */}
      <section id="research" className="py-20 border-t border-[#232329]/70">
        <div className="max-w-[1160px] mx-auto px-6">
          <Reveal>
            <div className="mb-10">
              <p className="text-xs font-mono text-[#6B94FF] mb-2">Peer-Reviewed Research</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6]">
                Research Publications
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="rounded-2xl bg-[#0C0C0F] border border-[#232329] hover:border-[#6B94FF]/45 transition-colors duration-200 p-7 sm:p-10">
              <p className="text-xs font-mono text-[#6B94FF] mb-3">
                {PUBLICATION.badge}
              </p>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F6] leading-snug max-w-4xl">
                {PUBLICATION.title}
              </h3>

              <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-[#9A9AA6]">
                <span>
                  <strong className="font-medium text-[#D4D4DC]">Venue:</strong>{' '}
                  {PUBLICATION.venue}
                </span>
                <span className="font-mono tabular-nums">
                  <strong className="font-sans font-medium text-[#D4D4DC]">DOI:</strong>{' '}
                  {PUBLICATION.doi}
                </span>
              </div>

              <p className="mt-6 pt-6 border-t border-[#232329] text-sm sm:text-base text-[#D4D4DC] leading-relaxed max-w-[75ch]">
                {PUBLICATION.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={PUBLICATION.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2E5CE6] text-white text-sm font-semibold hover:bg-[#3D6BF2] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View on IEEE Xplore</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PUBLICATION.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#232329] bg-[#141418] text-sm font-medium text-[#F4F4F6] hover:border-[#6B94FF]/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Award className="w-4 h-4 text-[#6B94FF]" />
                  <span>View Certificate</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Certificates & Achievements Section */}
      <section id="credentials" className="py-20 border-t border-[#232329]/70">
        <div className="max-w-[1160px] mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono text-[#6B94FF] mb-2">Recognition &amp; Credentials</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6]">
                  Certificates &amp; Achievements
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Certificate categories"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0C0C0F] border border-[#232329] self-start overflow-x-auto max-w-full"
              >
                {CATEGORY_ORDER.map((categoryKey) => {
                  const cat = CERTIFICATES[categoryKey];
                  const isActive = activeCategory === categoryKey;
                  return (
                    <button
                      key={categoryKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(categoryKey)}
                      className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] tabular-nums ${
                        isActive ? 'text-white font-semibold' : 'text-[#9A9AA6] hover:text-[#F4F4F6]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="credentialsTabActive"
                          transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                          className="absolute inset-0 rounded-lg bg-[#2E5CE6]"
                        />
                      )}
                      <span className="relative z-10">
                        {cat.label} ({cat.items.length})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="tabpanel"
              aria-label={activeGroup.label}
              className="rounded-2xl border border-[#232329] bg-[#0C0C0F] overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                  className="divide-y divide-[#232329]"
                >
                  {activeGroup.items.map((item) => (
                    <div
                      key={item.title}
                      className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#F4F4F6]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-mono text-[#9A9AA6]">
                          {activeGroup.label} · {item.issuerNote}
                        </p>
                      </div>

                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B94FF] hover:text-[#8EAEFF] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                        >
                          <span>View Credential</span>
                          <ExternalLink className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <span className="text-xs font-mono text-[#6E6E7A] whitespace-nowrap shrink-0">
                          Event Certificate Recorded
                        </span>
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
