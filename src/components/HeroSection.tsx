import { useRef } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import EditorialPhotoFrame from './EditorialPhotoFrame';

interface HeroSectionProps {
  portraitSrc: string;
  onExplorePortfolio: () => void;
  onGetInTouch: () => void;
}

export default function HeroSection({
  portraitSrc,
  onExplorePortfolio,
  onGetInTouch,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-composited parallax on the portrait frame
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[#14243A] text-[#F7F5F0]"
    >
      {/* Subtle Architectural Compass Linework Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]"
        aria-hidden="true"
      >
        <svg
          className="absolute -right-24 -top-24 h-[680px] w-[680px]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="260" stroke="#C5A46D" strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="195"
            stroke="#F7F5F0"
            strokeWidth="0.75"
            strokeDasharray="6 8"
          />
          <circle cx="300" cy="300" r="120" stroke="#C5A46D" strokeWidth="1" />
          <line x1="300" y1="0" x2="300" y2="600" stroke="#F7F5F0" strokeWidth="0.6" />
          <line x1="0" y1="300" x2="600" y2="300" stroke="#F7F5F0" strokeWidth="0.6" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Clean unboxed subtitle kicker */}
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#C5A46D]">
                {PERSONAL_INFO.subtitle}
              </p>

              {/* Editorial Display Name */}
              <h1 className="mt-5 font-editorial text-[clamp(2.85rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-[#F7F5F0]">
                <span className="block">Frisda</span>
                <span className="block italic font-medium text-[#F7F5F0]/95">
                  Ambarningrum
                </span>
              </h1>

              {/* Editorial Hairline Rule */}
              <div className="my-7 h-px w-20 bg-[#C5A46D]/70" />

              {/* Tagline */}
              <p className="font-editorial text-xl sm:text-2xl italic leading-snug text-[#C5A46D]">
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>

              {/* Introduction */}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F5F0]/80">
                {PERSONAL_INFO.introduction}
              </p>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm bg-[#C5A46D] px-6 py-3 text-sm font-semibold text-[#14243A] transition-all duration-200 hover:bg-[#d3b582] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onGetInTouch}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#F7F5F0]/25 px-6 py-3 text-sm font-medium text-[#F7F5F0] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get In Touch</span>
                <ArrowDownRight className="h-4 w-4 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-stretch lg:col-span-5"
          >
            {/* Subtle offset hairline frame behind portrait */}
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden border border-[#C5A46D]/35 sm:block"
              aria-hidden="true"
            />
            <EditorialPhotoFrame
              slotId="hero-portrait"
              src={portraitSrc}
              alt="Portrait of Frisda Ambarningrum"
              captionTitle={PERSONAL_INFO.name}
              captionSubtitle="Portrait · 3:4"
              theme="navy"
              className="w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] aspect-[3/4] lg:aspect-auto lg:h-full"
              imgClassName="object-top"
            />
          </motion.div>
        </div>

        {/* Full-Width Discipline Strip Below Hero Split */}
        <div className="mt-14 border-t border-[#F7F5F0]/12 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C5A46D] shrink-0">
              Core Focus Areas
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#F7F5F0]/75">
              {PERSONAL_INFO.interests.map((interest, idx) => (
                <span key={interest} className="inline-flex items-center gap-3">
                  <span>{interest}</span>
                  {idx < PERSONAL_INFO.interests.length - 1 && (
                    <span className="text-[#C5A46D]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
