import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import EditorialPhotoFrame from './EditorialPhotoFrame';

interface AboutSectionProps {
  aboutPhotoSrc: string;
}

export default function AboutSection({ aboutPhotoSrc }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#F7F5F0] py-20 sm:py-28 text-[#292D32]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 border-b border-[#14243A]/12 pb-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A46D]">
              01 — Identity &amp; Perspective
            </p>
            <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#14243A]">
              A Little About Me
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#292D32]/70 max-w-xs">
            MICE Program · Politeknik Negeri Jakarta
          </p>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Structured 3-Part Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[#14243A]">
              Crafting thoughtful gatherings where precision planning meets{' '}
              <span className="italic text-[#9F7D43]">meaningful human connection.</span>
            </p>

            <div className="mt-8 divide-y divide-[#14243A]/10 border-t border-b border-[#14243A]/10">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-4 py-5 first:pt-6 last:pb-6"
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span className="font-editorial text-lg font-semibold italic tabular-nums text-[#C5A46D]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="col-span-10 sm:col-span-11 text-[15px] sm:text-base leading-relaxed text-[#292D32]/90">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Color-Blocked Photo & Highlights Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <EditorialPhotoFrame
              slotId="about-event"
              src={aboutPhotoSrc}
              alt="Frisda Ambarningrum event coordination atmosphere"
              captionTitle="Behind the Event Execution"
              captionSubtitle="Field & Planning"
              theme="ivory"
              className="aspect-[16/10] w-full"
            />

            {/* Two-Tone Editorial Color Blocks */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col justify-between bg-[#EADEC7] p-6 text-[#14243A]">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#14243A]/70">
                  Core Philosophy
                </span>
                <p className="mt-4 font-editorial text-xl italic leading-snug text-[#14243A]">
                  &ldquo;Every event is an opportunity to create lasting impact and meaningful memories.&rdquo;
                </p>
              </div>

              <div className="flex flex-col justify-between bg-[#14243A] p-6 text-[#F7F5F0]">
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C5A46D]">
                  Academic &amp; Field Track
                </span>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#F7F5F0]/15 pt-4">
                  <div>
                    <p className="font-editorial text-3xl font-semibold tabular-nums text-[#C5A46D]">
                      04
                    </p>
                    <p className="mt-0.5 text-xs text-[#F7F5F0]/75">
                      Featured Events
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-3xl font-semibold text-[#F7F5F0]">
                      PNJ
                    </p>
                    <p className="mt-0.5 text-xs text-[#F7F5F0]/75">
                      MICE Studies
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
