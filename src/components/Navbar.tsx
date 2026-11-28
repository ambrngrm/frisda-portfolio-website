import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

export type NavSectionId = 'home' | 'about' | 'skills' | 'portfolio' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#14243A]/10 text-[#14243A]'
          : 'bg-[#14243A] border-b border-[#F7F5F0]/10 text-[#F7F5F0]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-editorial text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
        >
          {PERSONAL_INFO.brandMark}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                  isScrolled
                    ? isActive
                      ? 'text-[#14243A]'
                      : 'text-[#292D32]/70 hover:text-[#14243A]'
                    : isActive
                      ? 'text-[#F7F5F0]'
                      : 'text-[#F7F5F0]/75 hover:text-[#F7F5F0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C5A46D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`hidden md:inline-flex items-center justify-center rounded-sm px-5 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
              isScrolled
                ? 'bg-[#14243A] text-[#F7F5F0] hover:bg-[#1e3452]'
                : 'bg-[#C5A46D] text-[#14243A] hover:bg-[#d3b582]'
            }`}
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#C5A46D] ${
              isScrolled
                ? 'text-[#14243A] hover:bg-[#14243A]/5'
                : 'text-[#F7F5F0] hover:bg-[#F7F5F0]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`md:hidden border-b px-6 pb-6 pt-3 ${
              isScrolled
                ? 'bg-[#F7F5F0] border-[#14243A]/10 text-[#14243A]'
                : 'bg-[#14243A] border-[#F7F5F0]/10 text-[#F7F5F0]'
            }`}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between border-b py-2.5 text-base font-medium transition-colors ${
                      isScrolled ? 'border-[#14243A]/8' : 'border-[#F7F5F0]/10'
                    } ${
                      isActive
                        ? 'text-[#C5A46D]'
                        : isScrolled
                          ? 'text-[#14243A]'
                          : 'text-[#F7F5F0]/90'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D]" />}
                  </a>
                );
              })}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('contact');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C5A46D] px-5 py-2.5 text-sm font-semibold text-[#14243A] transition-colors hover:bg-[#d3b582]"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
