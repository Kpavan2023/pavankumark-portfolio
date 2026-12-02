import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ARCHITECTURAL_EASE, CountUp, MaskReveal, Reveal } from './Reveal';

interface HeroSectionProps {
  publicReposCount: number | null;
}

const BRAND_LOGO_SRC = '/src/assets/images/pk_logo.jpg';

export function HeroSection({ publicReposCount }: HeroSectionProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="home" className="pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Choreographed typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal immediate y={12} delay={0}>
              <p className="text-xs sm:text-sm font-mono text-[#9A9AA6] tracking-wide mb-4">
                {PROFILE.kicker}
              </p>
            </Reveal>

            <MaskReveal delay={0.05}>
              <h1 className="font-display text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F4F4F6] max-w-2xl">
                {PROFILE.name}
              </h1>
            </MaskReveal>

            <Reveal immediate y={14} delay={0.12}>
              <p className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#6B94FF]">
                {PROFILE.headlineRole}
              </p>

              <p className="mt-2 text-sm text-[#9A9AA6]">
                {PROFILE.disciplines}
              </p>
            </Reveal>

            <Reveal immediate y={14} delay={0.18}>
              <blockquote className="mt-6 text-base sm:text-lg text-[#D4D4DC] leading-relaxed max-w-xl">
                “{PROFILE.quote}”
              </blockquote>
            </Reveal>

            <Reveal immediate y={14} delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  whileTap={{ scale: 0.985 }}
                  href="#work"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2E5CE6] text-white text-sm font-semibold hover:bg-[#3D6BF2] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </motion.a>

                <motion.a
                  whileTap={{ scale: 0.985 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#232329] bg-[#0C0C0F] text-[#F4F4F6] text-sm font-medium hover:border-[#6B94FF]/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Get in Touch</span>
                </motion.a>

                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#9A9AA6] hover:text-[#F4F4F6] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal immediate y={12} delay={0.3}>
              <div className="mt-8 pt-6 border-t border-[#232329] flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#9A9AA6] hover:text-[#F4F4F6] transition-colors min-h-[40px]"
                >
                  <Github className="w-4 h-4 text-[#6B94FF]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#9A9AA6] hover:text-[#F4F4F6] transition-colors min-h-[40px]"
                >
                  <Linkedin className="w-4 h-4 text-[#6B94FF]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex items-center gap-2 text-sm text-[#9A9AA6] hover:text-[#F4F4F6] transition-colors min-h-[40px]"
                >
                  <Mail className="w-4 h-4 text-[#6B94FF]" />
                  <span>{PROFILE.links.email}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right column: Brand Logo & Architectural System Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full lg:h-full min-h-[340px] rounded-2xl bg-[#0C0C0F] border border-[#232329] p-8 flex flex-col justify-between relative overflow-hidden">
              {/* Subtle architectural coordinate hairlines */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
                viewBox="0 0 400 420"
                fill="none"
              >
                <line x1="0" y1="84" x2="400" y2="84" stroke="#232329" strokeWidth="1" />
                <line x1="0" y1="336" x2="400" y2="336" stroke="#232329" strokeWidth="1" />
                <line x1="80" y1="0" x2="80" y2="420" stroke="#232329" strokeWidth="1" />
                <line x1="320" y1="0" x2="320" y2="420" stroke="#232329" strokeWidth="1" />
              </svg>

              {/* Top monogram caption */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#9A9AA6]">
                <span>Kollipara Pavan Kumar</span>
                <span className="tabular-nums text-[#6B94FF]">Class of 2026</span>
              </div>

              {/* Centerpiece Generated Brand Logo */}
              <div className="relative z-10 my-8 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: ARCHITECTURAL_EASE }}
                  className="w-52 h-52 sm:w-56 sm:h-56 rounded-2xl border border-[#232329] bg-[#050505] overflow-hidden flex items-center justify-center"
                >
                  {!logoError ? (
                    <img
                      src={BRAND_LOGO_SRC}
                      alt="Kollipara Pavan Kumar PK architectural brand logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-6 py-4">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-[#F4F4F6]">
                        PK
                      </span>
                      <span className="w-1.5 h-10 bg-[#2E5CE6]" aria-hidden="true" />
                    </div>
                  )}
                </motion.div>
              </div>

              <p className="relative z-10 border-t border-[#232329] pt-5 text-center text-sm font-medium text-[#F4F4F6]">
                Software Engineering · Applied ML
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column quantitative proof strip with tabular count-up */}
        <Reveal delay={0.22}>
          <div className="mt-10 rounded-2xl border border-[#232329] bg-[#0C0C0F] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#232329]">
            <div className="p-6">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#F4F4F6]">
                <CountUp value={8.74} decimals={2} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#9A9AA6]">
                B.Tech CSE CGPA · 2026
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#F4F4F6]">
                {publicReposCount !== null ? (
                  <CountUp value={publicReposCount} />
                ) : (
                  <CountUp value={8} suffix="+" />
                )}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#9A9AA6]">
                Public GitHub Repositories
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#F4F4F6]">
                <CountUp value={1} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#9A9AA6]">
                IEEE ICAAIC 2025 Paper
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium text-[#F4F4F6]">
                <CountUp value={3} suffix="+" />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#9A9AA6]">
                Hackathon Citations
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
