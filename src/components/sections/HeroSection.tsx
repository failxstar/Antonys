import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CalendarHeart, ChevronDown, Sparkles } from 'lucide-react';
import { BUSINESS_CONTACT, type AppPage } from '../../data/businessData';
import { StaticMandapFallback } from '../three/StaticFallbacks';

const LazyHeroCanvas = lazy(() => import('../three/LazyHeroCanvas'));

interface HeroSectionProps {
  onNavigate: (page: AppPage) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [mount3D, setMount3D] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const sceneProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, 42]);

  useEffect(() => {
    const timer = window.setTimeout(() => setMount3D(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="mandap"
      ref={heroRef}
      className="relative min-h-[100svh] w-full bg-[#24060E] text-[#FAF6EE] overflow-hidden flex flex-col justify-end"
    >
      <div className="absolute inset-0 z-0">
        {mount3D ? (
          <Suspense fallback={<StaticMandapFallback />}>
            <LazyHeroCanvas scrollProgress={sceneProgress} />
          </Suspense>
        ) : (
          <StaticMandapFallback />
        )}
      </div>

      <div
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#1E040B] via-[#1E040B]/35 to-[#1E040B]/55"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-1/2 z-10 pointer-events-none bg-gradient-to-r from-[#1E040B]/75 via-[#1E040B]/25 to-transparent"
        aria-hidden="true"
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-10 sm:pb-14"
      >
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

          <p className="mt-3 text-base sm:text-lg text-[#F3EBDC]/90 leading-relaxed max-w-xl">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#3B0916]/80 text-[#FAF6EE] border border-[#D9B36C]/55 hover:bg-[#5C1124] transition-colors text-sm sm:text-base font-medium backdrop-blur-sm"
            >
              <span>Preview 3D Stage Themes</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-transparent text-[#F2DFB2] border border-[#D9B36C]/35 hover:bg-[#3B0916]/70 transition-colors text-sm font-medium"
            >
              <CalendarHeart className="w-4 h-4" />
              <span>Book Event</span>
            </button>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D9B36C]/25 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm text-[#F2DFB2]/85">
            <span>Proprietor: {BUSINESS_CONTACT.proprietor}</span>
            <span>Kajamalai, Trichy - 23</span>
            <span>98424 23456 · 98424 78910</span>
          </div>
        </div>
      </motion.div>

      <a
        href="#celebration-story"
        aria-label="Scroll to explore celebration stages"
        className="relative z-20 mx-auto mb-5 hidden sm:inline-flex flex-col items-center gap-1 text-xs text-[#F2DFB2]/80 hover:text-[#FAF6EE] transition-colors"
      >
        <span>Scroll to enter the celebration</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
