import { Suspense, lazy, useRef, useState } from 'react';
import {
  Box,
  CalendarHeart,
  Check,
  MessageCircle,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_CONTACT,
  SERVICE_SHOWCASE_ITEMS,
  VISITING_CARD_SERVICES,
  type AppPage,
  type ServiceSceneId,
  type VisitingCardCategory,
} from '../data/businessData';
import { StaticMandapFallback } from '../components/three/StaticFallbacks';

const LazyServiceCanvas = lazy(() => import('../components/three/LazyServiceCanvas'));

const CATEGORIES: VisitingCardCategory[] = [
  'All',
  'Ice Cream & Live Counters',
  'Catering & Fruits',
  'Decoration & Print',
  'Music, Welcome & Photo',
];

interface ServicesPageProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onSelectCompletePackage: () => void;
  onNavigate: (page: AppPage) => void;
}

export function ServicesPage({
  selectedServices,
  onToggleService,
  onSelectCompletePackage,
  onNavigate,
}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<VisitingCardCategory>('All');
  const [activeSceneId, setActiveSceneId] =
    useState<ServiceSceneId>('wedding-arrangements');
  const viewerRef = useRef<HTMLDivElement>(null);

  const visibleServices =
    activeCategory === 'All'
      ? VISITING_CARD_SERVICES
      : VISITING_CARD_SERVICES.filter((s) => s.category === activeCategory);

  const activeScene =
    SERVICE_SHOWCASE_ITEMS.find((item) => item.id === activeSceneId) ??
    SERVICE_SHOWCASE_ITEMS[0];

  const handlePreviewIn3D = (sceneId: ServiceSceneId) => {
    setActiveSceneId(sceneId);
    viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="pt-20 pb-20 bg-[#FAF6EE] text-[#241418] min-h-screen">
      {/* Page Hero Banner */}
      <section className="bg-[#260710] text-[#FAF6EE] silk-grain border-b border-[#D9B36C]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B0916] border border-[#D9B36C]/45 text-xs sm:text-sm text-[#F2DFB2] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#D9B36C]" />
                <span>
                  {BUSINESS_CONTACT.brandTamil} · {BUSINESS_CONTACT.iceCreamBrand}{' '}
                  {BUSINESS_CONTACT.iceCreamTagline}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FAF6EE]">
                எங்கள் சேவை — Our Complete Services
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#F3EBDC]/90 leading-relaxed">
                {BUSINESS_CONTACT.orderNoteTamil}
                <span className="block text-sm text-[#F2DFB2]/80 mt-1">
                  {BUSINESS_CONTACT.orderNoteEnglish}
                </span>
              </p>
            </div>

            <div className="bg-[#3B0916]/90 border border-[#D9B36C]/40 rounded-2xl p-5 shrink-0 max-w-sm">
              <p className="text-xs text-[#D9B36C] font-semibold">
                Proprietor: {BUSINESS_CONTACT.proprietor} ({BUSINESS_CONTACT.proprietorRole})
              </p>
              <p className="mt-1 font-display text-xl text-[#FAF6EE]">
                {BUSINESS_CONTACT.tamilTagline}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCompletePackage();
                    onNavigate('booking');
                  }}
                  className="px-4 py-2 rounded-full bg-[#D9B36C] text-[#24050D] text-xs sm:text-sm font-semibold hover:bg-[#F2DFB2] transition-colors"
                >
                  Book Full Event Package
                </button>
                <a
                  href={`https://wa.me/${BUSINESS_CONTACT.phonePrimaryRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D9B36C]/50 text-[#FAF6EE] text-xs sm:text-sm hover:bg-[#5C1124] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D9B36C]" />
                  <span>98424 23456</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Visiting Card Services Grid (All 18 Services) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3B0916]">
              Visiting Card Service Catalogue ({VISITING_CARD_SERVICES.length} Services)
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#4C3339]">
              Add individual services to your enquiry or preview any category in 3D below.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services by category"
          >
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    active
                      ? 'bg-[#7A1931] text-[#FAF6EE] border-[#7A1931]'
                      : 'bg-[#F3EBDC] text-[#4C3339] border-[#D9B36C]/35 hover:bg-[#E7DBC6]'
                  }`}
                >
                  {cat === 'All' ? `All Services (${VISITING_CARD_SERVICES.length})` : cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleServices.map((service) => {
            const added = selectedServices.includes(service.id);
            return (
              <article
                key={service.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between transition-all ${
                  added
                    ? 'bg-[#F3EBDC] border-[#7A1931] shadow-md'
                    : 'bg-white/80 border-[#D9B36C]/40 hover:border-[#7A1931]/50 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#3B0916] text-[#F2DFB2]">
                      {service.category}
                    </span>
                    {service.badge && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#D9B36C]/30 text-[#5C1124]">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#3B0916] leading-snug">
                    {service.tamilName}
                  </h3>
                  <p className="text-sm font-semibold text-[#7A1931]">
                    {service.englishName}
                  </p>
                  <p className="mt-2.5 text-sm text-[#4C3339] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D9B36C]/30 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handlePreviewIn3D(service.sceneId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#5C1124] bg-[#F3EBDC] hover:bg-[#E7DBC6] transition-colors"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Preview 3D</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                      added
                        ? 'bg-[#2E5A36] text-[#FAF6EE]'
                        : 'bg-[#7A1931] text-[#FAF6EE] hover:bg-[#5C1124]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Order</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive 3D Service Showcase Stage */}
      <section
        ref={viewerRef}
        className="bg-[#260710] text-[#FAF6EE] py-14 sm:py-18 border-y border-[#D9B36C]/35"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
              Interactive 3D Service Scenes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#F3EBDC]/85">
              Select any category below to inspect how our live counters, dining setups,
              Chenda Melam stage, and welcome hospitality look in 3D.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {SERVICE_SHOWCASE_ITEMS.map((scene) => {
              const active = scene.id === activeSceneId;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveSceneId(scene.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                    active
                      ? 'bg-[#D9B36C] text-[#24050D] border-[#F2DFB2] font-semibold'
                      : 'bg-[#3B0916] text-[#F3EBDC] border-[#D9B36C]/35 hover:bg-[#5C1124]'
                  }`}
                >
                  {scene.title}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#1B040A] border border-[#D9B36C]/45 shadow-2xl">
                <Suspense fallback={<StaticMandapFallback title={activeScene.title} />}>
                  <LazyServiceCanvas
                    activeService={activeScene.id}
                    serviceTitle={activeScene.title}
                  />
                </Suspense>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-[#24050D]/85 border border-[#D9B36C]/40 text-xs text-[#F2DFB2]">
                    {activeScene.tamilTitle}
                  </span>
                  <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#24050D]/85 text-xs text-[#FAF6EE]/80">
                    Drag to rotate
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#3B0916] border border-[#D9B36C]/35 rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#D9B36C]">
                {activeScene.availability}
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[#FAF6EE]">
                {activeScene.title}
              </h3>
              <p className="text-sm text-[#F2DFB2] mt-0.5">{activeScene.tamilTitle}</p>
              <p className="mt-3 text-sm sm:text-base text-[#F3EBDC]/90 leading-relaxed">
                {activeScene.description}
              </p>
              <ul className="mt-4 space-y-2">
                {activeScene.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#FAF6EE]/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9B36C] mt-2 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="rounded-2xl bg-[#3B0916] text-[#FAF6EE] p-6 sm:p-8 border border-[#D9B36C]/45 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              {selectedServices.length > 0
                ? `${selectedServices.length} Service${selectedServices.length === 1 ? '' : 's'} Selected for Enquiry`
                : 'Ready to Book Bulk or Individual Services?'}
            </h2>
            <p className="mt-1 text-sm text-[#F3EBDC]/85">
              Proceed to the Booking page to send your customised list on WhatsApp to{' '}
              {BUSINESS_CONTACT.phonePrimaryDisplay} / {BUSINESS_CONTACT.phoneSecondaryDisplay}.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('stage-preview')}
              className="px-5 py-3 rounded-full border border-[#D9B36C]/50 text-[#F2DFB2] text-sm font-semibold hover:bg-[#5C1124] transition-colors"
            >
              Preview 3D Stage Themes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9B36C] text-[#24050D] text-sm font-semibold hover:bg-[#F2DFB2] transition-colors"
            >
              <CalendarHeart className="w-4 h-4" />
              <span>Proceed to Booking</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
