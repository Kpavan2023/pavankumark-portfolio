import { motion } from 'motion/react';
import { EDUCATION, PROFILE, SKILL_GROUPS } from '../data/portfolio';
import { ARCHITECTURAL_EASE, Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-t border-[#232329]/70">
      <div className="max-w-[1160px] mx-auto px-6">
        <Reveal>
          <div className="mb-12">
            <p className="text-xs font-mono text-[#6B94FF] mb-2">Background &amp; Capabilities</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F4F6] max-w-xl">
              Building Reliable Systems One Line at a Time
            </h2>
          </div>
        </Reveal>

        {/* Two-column narrative + academic timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal delay={0.06} className="lg:col-span-7 space-y-6">
            {PROFILE.bioParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base text-[#D4D4DC] leading-relaxed max-w-[68ch]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-6 border-t border-[#232329]">
              <h3 className="font-display text-lg font-bold text-[#F4F4F6] mb-2">
                What Drives Me
              </h3>
              <p className="text-sm sm:text-base text-[#9A9AA6] leading-relaxed max-w-[68ch] mb-4">
                {PROFILE.driveStatement}
              </p>
              <p className="text-xs sm:text-sm font-mono text-[#D4D4DC]">
                {PROFILE.focusAreas.join(' · ')}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0C0C0F] border border-[#232329] p-7 sm:p-8">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#9A9AA6] mb-6">
                Academic Timeline
              </h3>

              <div className="divide-y divide-[#232329]">
                {EDUCATION.map((edu, index) => (
                  <motion.div
                    key={edu.period}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + index * 0.08,
                      ease: ARCHITECTURAL_EASE
                    }}
                    className={index === 0 ? 'pb-6' : 'pt-6'}
                  >
                    <p className="text-xs font-mono tabular-nums text-[#6B94FF] mb-1.5">
                      {edu.period}
                    </p>
                    <h4 className="font-display text-lg font-bold text-[#F4F4F6]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-[#9A9AA6]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 text-xs font-mono tabular-nums text-[#D4D4DC]">
                      {edu.metric}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Structured Technical Stack Matrix with row-by-row stagger */}
        <div className="mt-14">
          <Reveal>
            <div className="mb-6">
              <p className="text-xs font-mono text-[#6B94FF] mb-1.5">Technical Foundation</p>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F6]">
                Skills &amp; Technologies
              </h3>
            </div>
          </Reveal>

          <div className="rounded-2xl border border-[#232329] bg-[#0C0C0F] divide-y divide-[#232329] overflow-hidden">
            {SKILL_GROUPS.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.055,
                  ease: ARCHITECTURAL_EASE
                }}
                className="p-5 sm:px-8 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#9A9AA6]">
                    {group.category}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <p className="text-sm sm:text-base font-medium text-[#F4F4F6] leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
