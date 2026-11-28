import { ChangeEvent, useEffect } from 'react';
import { X, Upload, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, PROJECTS_DATA, PhotoSlotId } from '../data/portfolioData';

interface PhotoPreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  photoOverrides: Partial<Record<PhotoSlotId, string>>;
  onUpdatePhoto: (slotId: PhotoSlotId, dataUrl: string) => void;
  onResetPhoto: (slotId: PhotoSlotId) => void;
  onResetAll: () => void;
}

const PHOTO_SLOTS: { id: PhotoSlotId; label: string; pathHint: string }[] = [
  {
    id: 'hero-portrait',
    label: 'Hero Portrait (3:4)',
    pathHint: PERSONAL_INFO.heroPortraitSuggestedFile,
  },
  {
    id: 'about-event',
    label: 'About Section Photo (16:10)',
    pathHint: PERSONAL_INFO.aboutPhotoSuggestedFile,
  },
  ...PROJECTS_DATA.map((p) => ({
    id: p.id,
    label: `Project ${p.number} — ${p.title}`,
    pathHint: p.suggestedFilename,
  })),
];

export default function PhotoPreviewDrawer({
  isOpen,
  onClose,
  photoOverrides,
  onUpdatePhoto,
  onResetPhoto,
  onResetAll,
}: PhotoPreviewDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleFileChange = (slotId: PhotoSlotId, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdatePhoto(slotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14243A]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-preview-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden border border-[#C5A46D]/40 bg-[#F7F5F0] text-[#292D32] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#14243A]/12 bg-[#14243A] px-6 py-4 text-[#F7F5F0]">
              <div>
                <h3 id="photo-preview-title" className="font-editorial text-2xl font-semibold">
                  Preview Your Photos
                </h3>
                <p className="text-xs text-[#F7F5F0]/70">
                  Test your portrait and event documentation locally in this browser, or save files to the paths below.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo preview manager"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F7F5F0]/20 text-[#F7F5F0] hover:border-[#C5A46D] hover:text-[#C5A46D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto divide-y divide-[#14243A]/10 p-6">
              {PHOTO_SLOTS.map((slot) => {
                const hasOverride = Boolean(photoOverrides[slot.id]);
                return (
                  <div
                    key={slot.id}
                    className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14243A]">{slot.label}</p>
                      <p className="mt-0.5 truncate text-xs text-[#292D32]/65">
                        Target file: {slot.pathHint}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm bg-[#14243A] px-3.5 py-1.5 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1e3452]">
                        <Upload className="h-3.5 w-3.5 text-[#C5A46D]" />
                        <span>{hasOverride ? 'Change Photo' : 'Choose Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileChange(slot.id, e)}
                          className="sr-only"
                        />
                      </label>

                      {hasOverride && (
                        <button
                          type="button"
                          onClick={() => onResetPhoto(slot.id)}
                          aria-label={`Reset ${slot.label}`}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-sm border border-[#14243A]/20 px-3 py-1.5 text-xs font-medium text-[#14243A] hover:bg-[#14243A]/5 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#14243A]/12 bg-[#EFEAE0] px-6 py-4">
              <button
                type="button"
                onClick={onResetAll}
                className="text-xs font-semibold text-[#14243A]/70 hover:text-[#14243A] cursor-pointer"
              >
                Reset All Previews
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm bg-[#C5A46D] px-5 py-2 text-xs font-semibold text-[#14243A] hover:bg-[#d3b582] cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
