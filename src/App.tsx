import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar, { NavSectionId } from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PhotoPreviewDrawer from './components/PhotoPreviewDrawer';
import { PERSONAL_INFO, PhotoSlotId } from './data/portfolioData';

const STORAGE_KEY = 'frisda_portfolio_photo_previews_v1';
const SECTION_IDS: NavSectionId[] = ['home', 'about', 'skills', 'portfolio', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [isPhotoDrawerOpen, setIsPhotoDrawerOpen] = useState(false);
  const [photoOverrides, setPhotoOverrides] = useState<Partial<Record<PhotoSlotId, string>>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Partial<Record<PhotoSlotId, string>>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photoOverrides));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [photoOverrides]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0.01,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const handleNavigate = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleUpdatePhoto = (slotId: PhotoSlotId, dataUrl: string) => {
    setPhotoOverrides((prev) => ({ ...prev, [slotId]: dataUrl }));
  };

  const handleResetPhoto = (slotId: PhotoSlotId) => {
    setPhotoOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleResetAllPhotos = () => {
    setPhotoOverrides({});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#292D32]">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main>
          <HeroSection
            portraitSrc={photoOverrides['hero-portrait'] || PERSONAL_INFO.heroPortraitUrl}
            onExplorePortfolio={() => handleNavigate('portfolio')}
            onGetInTouch={() => handleNavigate('contact')}
          />

          <AboutSection
            aboutPhotoSrc={photoOverrides['about-event'] || PERSONAL_INFO.aboutPhotoUrl}
          />

          <SkillsSection />

          <PortfolioSection photoOverrides={photoOverrides} />

          <ContactSection />
        </main>

        <Footer onOpenPhotoPreview={() => setIsPhotoDrawerOpen(true)} />

        <PhotoPreviewDrawer
          isOpen={isPhotoDrawerOpen}
          onClose={() => setIsPhotoDrawerOpen(false)}
          photoOverrides={photoOverrides}
          onUpdatePhoto={handleUpdatePhoto}
          onResetPhoto={handleResetPhoto}
          onResetAll={handleResetAllPhotos}
        />
      </div>
    </MotionConfig>
  );
}
