import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenPhotoPreview: () => void;
}

export default function Footer({ onOpenPhotoPreview }: FooterProps) {
  return (
    <footer className="border-t border-[#F7F5F0]/10 bg-[#101D30] py-8 text-[#F7F5F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left lg:px-8">
        <p className="text-xs sm:text-sm text-[#F7F5F0]/80">
          {PERSONAL_INFO.footerText}
        </p>

        <button
          type="button"
          onClick={onOpenPhotoPreview}
          className="text-xs font-medium text-[#C5A46D]/85 underline-offset-4 transition-colors hover:text-[#C5A46D] hover:underline focus-visible:outline-2 focus-visible:outline-[#C5A46D] cursor-pointer"
        >
          Customize Photos (Preview)
        </button>
      </div>
    </footer>
  );
}
