import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Box, CalendarHeart, Camera, ChevronDown, Sparkles } from 'lucide-react';
import { BUSINESS_CONTACT, type AppPage } from '../../data/businessData';
import { StaticMandapFallback } from '../three/StaticFallbacks';

const LazyHeroCanvas = lazy(() => import('../three/LazyHeroCanvas'));
const LazyHeroOverlayCanvas = lazy(() => import('../three/LazyHeroOverlayCanvas'));

interface HeroSlide {
  src: string;
  label: string;
  alt: string;
}

const HERO_WEDDING_SLIDES: HeroSlide[] = [
  {
    src: '/images/tamil-wedding-ceremony.jpg',
    label: 'Muhurtham',
    alt: 'Tamil bride and groom in traditional Kanjeevaram silk and veshti exchanging rose and jasmine garlands under a marigold mandapam arch',
  },
  {
    src: '/images/mandapam-real.jpg',
    label: 'Mandapam',
    alt: 'Grand South Indian Kalyana Mandapam stage with carved floral pillars, burgundy drapes, lit brass kuthuvilakku lamps, and plantain trees',
  },
  {
    src: '/images/tamil-wedding-welcome.jpg',
    label: 'Nadhaswaram',
    alt: 'Traditional Tamil Nadhaswaram and Thavil musicians welcoming silk-saree guests at a flower-adorned mandapam entrance',
  },
];

interface HeroSectionProps {
  onNavigate: (page: AppPage) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [heroMode, setHeroMode] = useState<'real' | '3d'>('real');
  const [activeSlide, setActiveSlide] = useState(0);
  const [mount3D, setMount3D] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const sceneProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, 42]);

  useEffect(() => {
    const timer = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  // Gentle cinematic crossfade across the 3 real Tamil wedding scenes
  useEffect(() => {
    if (heroMode !== 'real') return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_WEDDING_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [heroMode]);

  const currentSlide = HERO_WEDDING_SLIDES[activeSlide];

  return (
    <section
      id="mandap"
      ref={heroRef}
      className="relative min-h-[100svh] w-full bg-[#24060E] text-[#FAF6EE] overflow-hidden flex flex-col justify-end"
    >
      {/* Background: Real Tamil Wedding Gallery + 3D Petals Overlay, or Full 3D Mandap */}
      <div className="absolute inset-0 z-0">
        {heroMode === 'real' ? (
          <>
            <motion.div style={{ scale: photoScale }} className="absolute inset-0">
              <AnimatePresence mode="sync">
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>
            </motion.div>

            {/* Transparent 3D floating petals & golden embers layered over the real photo */}
            {mount3D && (
              <div className="absolute inset-0 pointer-events-none">
                <Suspense fallback={null}>
                  <LazyHeroOverlayCanvas />
                </Suspense>
              </div>
            )}
          </>
        ) : mount3D ? (
          <Suspense fallback={<StaticMandapFallback />}>
            <LazyHeroCanvas scrollProgress={sceneProgress} />
          </Suspense>
        ) : (
          <StaticMandapFallback />
        )}
      </div>

      {/* Warm atmospheric scrims for crisp readability while keeping the wedding scene luminous */}
      <div
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#1B040A]/92 via-[#1B040A]/38 to-[#1B040A]/45"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-3/5 z-10 pointer-events-none bg-gradient-to-r from-[#1B040A]/80 via-[#1B040A]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Hero Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-10 sm:pb-14"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B0916]/85 border border-[#D9B36C]/45 text-[#F2DFB2] text-xs sm:text-sm font-medium backdrop-blur-sm mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#D9B36C]" />
              <span>
                {BUSINESS_CONTACT.brandTamil} · {BUSINESS_CONTACT.iceCreamBrand}
              </span>
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.04] text-[#FAF6EE]">
              {BUSINESS_CONTACT.brandName}
            </h1>

            <p className="mt-2 text-sm sm:text-base font-medium text-[#D9B36C]">
              {BUSINESS_CONTACT.tamilTagline}
            </p>

            <p className="mt-3 text-base sm:text-lg text-[#F3EBDC]/95 leading-relaxed max-w-xl">
              South Indian wedding mandaps, floral &amp; balloon stages, traditional catering,
              Le Scoopé ice cream &amp; live stalls, Chenda Melam, and welcome hospitality—arranged
              both as complete packages and individual services in Trichy.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D9B36C] text-[#24050D] font-semibold text-sm sm:text-base hover:bg-[#F2DFB2] transition-colors shadow-lg shadow-black/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore All Services</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('stage-preview')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#3B0916]/85 text-[#FAF6EE] border border-[#D9B36C]/55 hover:bg-[#5C1124] transition-colors text-sm sm:text-base font-medium backdrop-blur-sm"
              >
                <span>Stage Themes</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#24050D]/65 text-[#F2DFB2] border border-[#D9B36C]/40 hover:bg-[#3B0916]/80 transition-colors text-sm font-medium backdrop-blur-sm"
              >
                <CalendarHeart className="w-4 h-4" />
                <span>Book Event</span>
              </button>
            </div>

            <div className="mt-8 pt-5 border-t border-[#D9B36C]/25 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm text-[#F2DFB2]/90">
              <span>Proprietor: {BUSINESS_CONTACT.proprietor}</span>
              <span>Kajamalai, Trichy - 23</span>
              <span>98424 23456 · 98424 78910</span>
            </div>
          </div>

          {/* Real Wedding Scene Selector & 3D Mandap Toggle */}
          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            {heroMode === 'real' && (
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#24050D]/80 border border-[#D9B36C]/35 backdrop-blur-sm">
                {HERO_WEDDING_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      idx === activeSlide
                        ? 'bg-[#D9B36C] text-[#24050D] font-semibold'
                        : 'text-[#F3EBDC]/85 hover:text-[#FAF6EE]'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
            )}

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#24050D]/85 border border-[#D9B36C]/40 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setHeroMode('real')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  heroMode === 'real'
                    ? 'bg-[#7A1931] text-[#FAF6EE]'
                    : 'text-[#F3EBDC]/80 hover:text-[#FAF6EE]'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Real Wedding</span>
              </button>
              <button
                type="button"
                onClick={() => setHeroMode('3d')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  heroMode === '3d'
                    ? 'bg-[#7A1931] text-[#FAF6EE]'
                    : 'text-[#F3EBDC]/80 hover:text-[#FAF6EE]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D Mandap</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <a
        href="#home-services"
        aria-label="Scroll to explore mandapam and services"
        className="relative z-20 mx-auto mb-5 hidden sm:inline-flex flex-col items-center gap-1 text-xs text-[#F2DFB2]/80 hover:text-[#FAF6EE] transition-colors"
      >
        <span>Scroll to enter the celebration</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
