import { Suspense, lazy, useState } from 'react';
import { Info, Move3d, RotateCcw, Sparkles } from 'lucide-react';
import { STAGE_THEMES, type StageThemeId } from '../../data/businessData';
import { StaticStageThemeFallback } from '../three/StaticFallbacks';

const LazyStageCanvas = lazy(() => import('../three/LazyStageCanvas'));

interface InteractiveStageSectionProps {
  selectedThemeId: StageThemeId;
  onSelectTheme: (id: StageThemeId) => void;
  onRequestCustomArrangement: (themeId: StageThemeId) => void;
}

export function InteractiveStageSection({
  selectedThemeId,
  onSelectTheme,
  onRequestCustomArrangement,
}: InteractiveStageSectionProps) {
  const [resetCounter, setResetCounter] = useState(0);

  const activeTheme =
    STAGE_THEMES.find((t) => t.id === selectedThemeId) ?? STAGE_THEMES[0];

  const handleReset = () => {
    onSelectTheme('traditional-red-gold');
    setResetCounter((c) => c + 1);
  };

  return (
    <section
      id="stage-preview"
      className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#FAF6EE] text-[#241418] border-b border-[#D9B36C]/30 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#3B0916] tracking-tight">
              Interactive 3D Stage &amp; Theme Preview
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4C3339] leading-relaxed">
              Switch between signature South Indian wedding palettes to inspect drapery,
              floral arch styling, and warm stage uplighting before your venue consultation.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#7A1931]/30 bg-[#F3EBDC] text-[#5C1124] hover:bg-[#E7DBC6] transition-colors text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Stage &amp; View</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3D Interactive Stage Canvas */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#24060E] border border-[#D9B36C]/45 shadow-xl">
              <Suspense fallback={<StaticStageThemeFallback theme={activeTheme} />}>
                <LazyStageCanvas theme={activeTheme} resetCounter={resetCounter} />
              </Suspense>

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#24050D]/80 backdrop-blur-sm border border-[#D9B36C]/40 text-xs font-medium text-[#F2DFB2]">
                  <Move3d className="w-3.5 h-3.5 text-[#D9B36C]" />
                  <span>Drag to rotate stage</span>
                </span>

                <span className="px-3 py-1.5 rounded-full bg-[#24050D]/80 backdrop-blur-sm border border-[#D9B36C]/40 text-xs font-medium text-[#FAF6EE]">
                  {activeTheme.name}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F3EBDC] border border-[#D9B36C]/35 text-xs sm:text-sm text-[#4C3339]">
              <Info className="w-4 h-4 text-[#7A1931] shrink-0 mt-0.5" />
              <p>
                Illustrative 3D concept preview only — not a guarantee of exact supplied
                decorations. Final floral density, stage dimensions, and drapes are
                tailored to your mandapam during consultation.
              </p>
            </div>
          </div>

          {/* Theme Controls & Custom Request CTA */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-4">
            <div className="space-y-2.5" role="radiogroup" aria-label="Select stage decoration theme">
              {STAGE_THEMES.map((theme) => {
                const isSelected = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectTheme(theme.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-[#3B0916] text-[#FAF6EE] border-[#D9B36C] shadow-md'
                        : 'bg-[#F3EBDC]/75 text-[#241418] border-[#D9B36C]/30 hover:border-[#7A1931]/50 hover:bg-[#F3EBDC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="font-display text-xl font-semibold block">
                          {theme.name}
                        </span>
                        <span
                          className={`text-xs block mt-0.5 ${
                            isSelected ? 'text-[#F2DFB2]/85' : 'text-[#755B61]'
                          }`}
                        >
                          {theme.subtitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span
                          className="w-4 h-4 rounded-full border border-white/40"
                          style={{ backgroundColor: theme.drapePrimary }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-white/40"
                          style={{ backgroundColor: theme.drapeSecondary }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-white/40"
                          style={{ backgroundColor: theme.floralColors[0] }}
                        />
                      </div>
                    </div>

                    {isSelected && (
                      <p className="mt-2.5 text-xs sm:text-sm text-[#F3EBDC]/90 leading-relaxed">
                        {theme.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onRequestCustomArrangement(activeTheme.id)}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#7A1931] text-[#FAF6EE] hover:bg-[#5C1124] transition-colors font-semibold text-sm sm:text-base shadow-lg shadow-[#3B0916]/15"
              >
                <Sparkles className="w-4 h-4 text-[#D9B36C]" />
                <span>Request a Custom Arrangement</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
