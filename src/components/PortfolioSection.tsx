import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS_DATA, ProjectItem, PhotoSlotId } from '../data/portfolioData';
import EditorialPhotoFrame from './EditorialPhotoFrame';
import ProjectModal from './ProjectModal';

interface PortfolioSectionProps {
  photoOverrides: Partial<Record<PhotoSlotId, string>>;
}

export default function PortfolioSection({ photoOverrides }: PortfolioSectionProps) {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const getImageSrc = (project: ProjectItem) =>
    photoOverrides[project.id] || project.imageUrl;

  const selectedProject =
    selectedProjectIndex !== null ? PROJECTS_DATA[selectedProjectIndex] : null;

  const handlePrev = () => {
    setSelectedProjectIndex((prev) =>
      prev === null ? 0 : (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length
    );
  };

  const handleNext = () => {
    setSelectedProjectIndex((prev) =>
      prev === null ? 0 : (prev + 1) % PROJECTS_DATA.length
    );
  };

  const [project01, project02, project03, project04] = PROJECTS_DATA;

  return (
    <section
      id="portfolio"
      className="border-t border-[#14243A]/10 bg-[#F7F5F0] py-20 sm:py-28 text-[#292D32]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 border-b border-[#14243A]/12 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9F7D43]">
              03 — Event Portfolio
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#14243A]">
              Selected Works &amp; Experiences
            </h2>
          </div>
          <p className="font-editorial text-lg sm:text-xl italic text-[#14243A]/80 max-w-md">
            &ldquo;Every event is a new experience, every role is an opportunity to grow.&rdquo;
          </p>
        </motion.div>

        <div className="mt-14 space-y-12 sm:space-y-16">
          {/* PROJECT 01 — Featured Dark Editorial Spread */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group overflow-hidden bg-[#14243A] text-[#F7F5F0] border border-[#14243A]"
          >
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="lg:col-span-7 overflow-hidden">
                <EditorialPhotoFrame
                  slotId={project01.id}
                  src={getImageSrc(project01)}
                  alt={project01.imageAlt}
                  captionTitle={project01.title}
                  captionSubtitle={`${project01.year} · Featured Event`}
                  theme="navy"
                  className="aspect-[16/10] w-full lg:h-full border-0"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#C5A46D]">
                    <span className="tabular-nums">Project {project01.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project01.year}</span>
                    {project01.organization && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F7F5F0]/75">{project01.organization}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-4 font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#F7F5F0]">
                    {project01.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#C5A46D]">
                    {project01.role}
                  </p>

                  <div className="my-5 h-px w-14 bg-[#C5A46D]/60" />

                  <p className="text-[15px] leading-relaxed text-[#F7F5F0]/80">
                    {project01.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#F7F5F0]/12 pt-6">
                  <span className="text-xs text-[#F7F5F0]/60">
                    Featured Academic Forum
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectIndex(0)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#C5A46D] px-5 py-2 text-xs font-semibold tracking-wide text-[#14243A] transition-colors duration-200 hover:bg-[#d3b582] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* PROJECT 02 — Asymmetric Split (Narrative Left, Photo Right) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group border border-[#14243A]/12 bg-[#F2EFE8] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9F7D43]">
                    <span className="tabular-nums">Project {project02.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project02.year}</span>
                  </div>

                  <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#14243A]">
                    {project02.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#14243A]/80">
                    {project02.role}
                  </p>

                  <div className="my-5 h-px w-14 bg-[#C5A46D]" />

                  <p className="text-[15px] leading-relaxed text-[#292D32]/85">
                    {project02.description}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectIndex(1)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#14243A] bg-transparent px-5 py-2.5 text-xs font-semibold tracking-wide text-[#14243A] transition-colors duration-200 hover:bg-[#14243A] hover:text-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative order-1 lg:order-2 lg:col-span-7">
                <div
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 top-2.5 left-2.5 hidden border border-[#C5A46D]/50 sm:block"
                  aria-hidden="true"
                />
                <EditorialPhotoFrame
                  slotId={project02.id}
                  src={getImageSrc(project02)}
                  alt={project02.imageAlt}
                  captionTitle={project02.title}
                  captionSubtitle={`${project02.year} · Supervision`}
                  theme="ivory"
                  className="aspect-[16/10] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.article>

          {/* PROJECT 03 — Dynamic Two-Tone Guest Star & Leadership Spotlight */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Left Muted Gold Color-Blocked Narrative */}
            <div className="flex flex-col justify-between bg-[#EADEC7] p-7 sm:p-10 text-[#14243A] lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#14243A]/75">
                  <span className="tabular-nums">Project {project03.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project03.year}</span>
                </div>

                <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#14243A]">
                  {project03.title}
                </h3>

                <p className="mt-2.5 text-sm font-semibold text-[#14243A]">
                  {project03.role}
                </p>

                <div className="my-5 h-px w-14 bg-[#14243A]/30" />

                <p className="text-[15px] leading-relaxed text-[#14243A]/85">
                  {project03.description}
                </p>
              </div>

              {/* Guest Star Highlight Box */}
              <div className="mt-7 space-y-5">
                <div className="border border-[#14243A]/15 bg-[#F7F5F0]/75 px-4 py-3.5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9F7D43]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Guest Star Liaison Highlight</span>
                  </div>
                  <p className="mt-1 font-editorial text-lg font-semibold text-[#14243A]">
                    Nidji &amp; Tulus — Artist &amp; Stage Coordination
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectIndex(2)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#14243A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F7F5F0] transition-colors duration-200 hover:bg-[#1e3452] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C5A46D]" />
                </button>
              </div>
            </div>

            {/* Right Wide Visual Stage Frame */}
            <div className="lg:col-span-7 flex flex-col">
              <EditorialPhotoFrame
                slotId={project03.id}
                src={getImageSrc(project03)}
                alt={project03.imageAlt}
                captionTitle={project03.title}
                captionSubtitle="Art Performance · PIC LO"
                theme="gold"
                className="aspect-[16/10] w-full flex-1"
                imgClassName="group-hover:scale-[1.03]"
              />
            </div>
          </motion.article>

          {/* PROJECT 04 — Compact Editorial Broadsheet Card */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group border border-[#14243A]/12 bg-[#F7F5F0] p-6 sm:p-8 transition-colors duration-200 hover:border-[#C5A46D]"
          >
            <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-9">
              <div className="md:col-span-4">
                <EditorialPhotoFrame
                  slotId={project04.id}
                  src={getImageSrc(project04)}
                  alt={project04.imageAlt}
                  captionTitle={project04.title}
                  captionSubtitle={`${project04.year} · Archive`}
                  theme="ivory"
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between md:col-span-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9F7D43]">
                    <span className="tabular-nums">Project {project04.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project04.year}</span>
                  </div>
                  <span className="text-xs font-medium text-[#292D32]/65">
                    Event &amp; LO Leadership
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#14243A]">
                  {project04.title}
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#14243A]/80">
                  {project04.role}
                </p>

                <p className="mt-3 text-[15px] leading-relaxed text-[#292D32]/85 max-w-2xl">
                  {project04.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#14243A]/10 pt-4">
                  <span className="text-xs text-[#292D32]/65">
                    Rundown · Technical Flow · Guest Hospitality
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectIndex(3)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold tracking-wide text-[#14243A] transition-colors duration-200 hover:text-[#9F7D43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C5A46D]" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        imageSrc={selectedProject ? getImageSrc(selectedProject) : ''}
        onClose={() => setSelectedProjectIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
