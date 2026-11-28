import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import EditorialPhotoFrame from './EditorialPhotoFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  imageSrc: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProjectModal({
  project,
  imageSrc,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14243A]/80 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[#C5A46D]/35 bg-[#F7F5F0] text-[#292D32] shadow-2xl"
          >
            {/* Top Modal Bar */}
            <div className="flex items-center justify-between border-b border-[#14243A]/12 bg-[#14243A] px-6 py-4 text-[#F7F5F0]">
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#C5A46D]">
                <span className="tabular-nums">Project {project.number}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
                {project.organization && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F7F5F0]/80">{project.organization}</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F7F5F0]/20 text-[#F7F5F0] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-[#C5A46D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Documentation Photo */}
                <div className="lg:col-span-5">
                  <EditorialPhotoFrame
                    slotId={project.id}
                    src={imageSrc}
                    alt={project.imageAlt}
                    captionTitle={project.title}
                    captionSubtitle={`${project.year} Documentation`}
                    theme="ivory"
                    className="aspect-[4/3] w-full"
                  />

                  {project.highlightNote && (
                    <div className="mt-4 border border-[#14243A]/12 bg-[#EFEAE0] px-4 py-3">
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9F7D43]">
                        Event Highlight
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#14243A]">
                        {project.highlightNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Full Details & Responsibilities */}
                <div className="lg:col-span-7">
                  <h3
                    id="project-modal-title"
                    className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#14243A]"
                  >
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#9F7D43]">
                    Role: {project.role}
                  </p>

                  <div className="my-5 h-px w-16 bg-[#C5A46D]" />

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#292D32]/90">
                    {project.description}
                  </p>

                  <div className="mt-7">
                    <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#14243A]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {project.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#292D32]/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]"
                            strokeWidth={1.8}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Modal Navigation */}
            <div className="flex items-center justify-between border-t border-[#14243A]/12 bg-[#EFEAE0] px-6 py-3.5">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex min-h-[40px] items-center gap-2 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#14243A] transition-colors hover:text-[#9F7D43] focus-visible:outline-2 focus-visible:outline-[#14243A] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous Project</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[40px] items-center gap-2 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#14243A] transition-colors hover:text-[#9F7D43] focus-visible:outline-2 focus-visible:outline-[#14243A] cursor-pointer"
              >
                <span>Next Project</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
