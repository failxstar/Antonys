import { Suspense, lazy, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { STORY_STAGES, type AppPage } from '../../data/businessData';
import { StaticMandapFallback } from '../three/StaticFallbacks';

const LazyStoryCanvas = lazy(() => import('../three/LazyStoryCanvas'));

interface ScrollStorySectionProps {
  onSelectContractMode: (mode: 'complete' | 'individual') => void;
  onNavigate: (page: AppPage) => void;
}

export function ScrollStorySection({
  onSelectContractMode,
  onNavigate,
}: ScrollStorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const sceneProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      STORY_STAGES.length - 1,
      Math.max(0, Math.floor(latest * STORY_STAGES.length))
    );
    setActiveStageIdx(idx);
  });

  return (
    <section
      id="celebration-story"
      ref={containerRef}
      className="relative bg-[#F3EBDC] text-[#241418] border-b border-[#D9B36C]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#3B0916] tracking-tight">
            From First Lamp to Final Blessing
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4C3339] leading-relaxed">
            Scroll naturally through our five-part celebration progression as the mandap
            opens into florals, traditional dining, live counters, and direct booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 lg:order-2 sticky top-20 z-20">
            <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-[#24060E] border border-[#D9B36C]/45 shadow-2xl">
              <Suspense fallback={<StaticMandapFallback />}>
                <LazyStoryCanvas scrollProgress={sceneProgress} />
              </Suspense>

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-[#24050D]/85 border border-[#D9B36C]/45 text-xs font-medium text-[#F2DFB2]">
                  {STORY_STAGES[activeStageIdx].code}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#24050D]/80 text-xs text-[#FAF6EE]/85">
                  {activeStageIdx + 1} / {STORY_STAGES.length}
                </span>
              </div>

              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#24050D]/80 border border-[#D9B36C]/30 pointer-events-none">
                {STORY_STAGES.map((st, idx) => (
                  <span
                    key={st.stageNumber}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeStageIdx ? 'w-7 bg-[#D9B36C]' : 'w-2 bg-[#FAF6EE]/35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-1 space-y-6 lg:space-y-12">
            {STORY_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStageIdx;
              return (
                <motion.article
                  key={stage.stageNumber}
                  initial={{ opacity: 0.72 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ amount: 0.45 }}
                  className={`p-6 sm:p-7 rounded-2xl border transition-colors ${
                    isCurrent
                      ? 'bg-[#FAF6EE] border-[#7A1931]/55 shadow-lg'
                      : 'bg-[#FAF6EE]/70 border-[#D9B36C]/35'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#7A1931] tracking-wide">
                    {stage.code}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#241418]">
                    {stage.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4C3339] leading-relaxed">
                    {stage.description}
                  </p>

                  {stage.stageNumber === 3 && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onNavigate('services')}
                        className="px-4 py-2 rounded-full bg-[#7A1931] text-[#FAF6EE] text-xs sm:text-sm font-semibold hover:bg-[#5C1124] transition-colors"
                      >
                        View All 18 Services
                      </button>
                    </div>
                  )}

                  {stage.stageNumber === 4 && (
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectContractMode('complete');
                          onNavigate('booking');
                        }}
                        className="px-4 py-2 rounded-full bg-[#7A1931] text-[#FAF6EE] text-xs sm:text-sm font-semibold hover:bg-[#5C1124] transition-colors"
                      >
                        Explore Complete-Event Package
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectContractMode('individual');
                          onNavigate('services');
                        }}
                        className="px-4 py-2 rounded-full bg-[#F3EBDC] text-[#5C1124] border border-[#7A1931]/30 text-xs sm:text-sm font-semibold hover:bg-[#E7DBC6] transition-colors"
                      >
                        Pick Individual Services
                      </button>
                    </div>
                  )}

                  {stage.stageNumber === 5 && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onNavigate('booking')}
                        className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#D9B36C] text-[#24050D] text-sm font-semibold hover:bg-[#C89B4B] transition-colors"
                      >
                        Open Event Enquiry Page
                      </button>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
