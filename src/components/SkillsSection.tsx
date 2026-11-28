import { Compass, Users, ClipboardCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILLS_DATA, SkillItem } from '../data/portfolioData';

function renderSkillIcon(iconName: SkillItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#14243A] transition-colors duration-200 group-hover:text-[#C5A46D]';
  switch (iconName) {
    case 'compass':
      return <Compass className={iconClass} strokeWidth={1.6} />;
    case 'users':
      return <Users className={iconClass} strokeWidth={1.6} />;
    case 'clipboard':
      return <ClipboardCheck className={iconClass} strokeWidth={1.6} />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[#14243A]/10 bg-[#F2EFE8] py-20 sm:py-28 text-[#292D32]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9F7D43]">
              02 — Core Capabilities
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#14243A]">
              What I Bring to the Table
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#292D32]/75">
            Practical event capabilities refined through academic MICE projects, committee leadership, and live field operations.
          </p>
        </motion.div>

        {/* Three Editorial Skill Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {SKILLS_DATA.map((skill, idx) => (
            <motion.article
              key={skill.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between border border-[#14243A]/12 bg-[#F7F5F0] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#C5A46D]"
            >
              <div>
                {/* Top Index + Minimalist Icon */}
                <div className="flex items-center justify-between border-b border-[#14243A]/10 pb-5">
                  <span className="font-editorial text-2xl font-semibold italic tabular-nums text-[#C5A46D]">
                    {skill.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#14243A]/15 bg-[#F2EFE8] transition-colors duration-200 group-hover:border-[#C5A46D] group-hover:bg-[#14243A]">
                    {renderSkillIcon(skill.iconName)}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="mt-6 font-editorial text-2xl font-semibold leading-snug text-[#14243A]">
                  {skill.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#292D32]/85">
                  {skill.description}
                </p>
              </div>

              {/* Unboxed Focus Areas Footer */}
              <div className="mt-8 border-t border-[#14243A]/10 pt-4 text-xs text-[#292D32]/70">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {skill.focusAreas.map((area, areaIdx) => (
                    <span key={area} className="inline-flex items-center gap-2">
                      <span>{area}</span>
                      {areaIdx < skill.focusAreas.length - 1 && (
                        <span className="text-[#C5A46D]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
