import { ArrowUpRight, Check, Plus, Sparkles } from 'lucide-react';
import {
  BUSINESS_CONTACT,
  VISITING_CARD_SERVICES,
  type AppPage,
} from '../../data/businessData';

interface HomeServicesSectionProps {
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onNavigate: (page: AppPage) => void;
}

export function HomeServicesSection({
  selectedServices,
  onToggleService,
  onNavigate,
}: HomeServicesSectionProps) {
  return (
    <section
      id="home-services"
      className="py-16 sm:py-24 bg-[#FAF6EE] text-[#241418] border-b border-[#D9B36C]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Real-World Mandapam Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#D9B36C]/50 shadow-2xl bg-[#24060E]">
              <img
                src="/images/mandapam-real.jpg"
                alt="Traditional South Indian wedding Kalyana Mandapam decorated with fresh jasmine, marigold garlands, brass lamps, and burgundy silk drapes"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#1E040B]/90 via-[#1E040B]/45 to-transparent flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-[#D9B36C] block">
                    Real-World Mandapam Craft
                  </span>
                  <span className="font-display text-xl sm:text-2xl text-[#FAF6EE]">
                    {BUSINESS_CONTACT.brandName} · Tiruchirappalli
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('stage-preview')}
                  className="shrink-0 px-4 py-2 rounded-full bg-[#D9B36C] text-[#24050D] text-xs font-semibold hover:bg-[#F2DFB2] transition-colors"
                >
                  Stage Themes
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B0916] text-[#F2DFB2] text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#D9B36C]" />
              <span>Authentic South Indian Kalyana Mandapam</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#3B0916] tracking-tight">
              Traditional Mandapams Brought to Life
            </h2>
            <p className="text-base text-[#4C3339] leading-relaxed">
              Alongside our interactive 3D previews, every celebration is crafted with
              fresh marigold and jasmine garlands, carved pillars, lit brass kuthuvilakku
              lamps, plantain trees, and silk drapery tailored to your Trichy mandapam.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('stage-preview')}
                className="px-5 py-3 rounded-full bg-[#7A1931] text-[#FAF6EE] text-sm font-semibold hover:bg-[#5C1124] transition-colors"
              >
                Stage Themes
              </button>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="px-5 py-3 rounded-full bg-[#F3EBDC] text-[#5C1124] border border-[#D9B36C]/50 text-sm font-semibold hover:bg-[#E7DBC6] transition-colors"
              >
                Book Your Date
              </button>
            </div>
          </div>
        </div>

        {/* Continuous Scroll Services Overview on Home */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#3B0916] tracking-tight">
                Our Celebration Services
              </h2>
              <p className="mt-2.5 text-base text-[#4C3339] leading-relaxed">
                {BUSINESS_CONTACT.orderNoteEnglish} ({BUSINESS_CONTACT.orderNoteTamil})
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#3B0916] text-[#FAF6EE] text-sm font-semibold hover:bg-[#5C1124] transition-colors shrink-0"
            >
              <span>Open Dedicated Services Page</span>
              <ArrowUpRight className="w-4 h-4 text-[#D9B36C]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VISITING_CARD_SERVICES.map((service) => {
              const added = selectedServices.includes(service.id);
              return (
                <article
                  key={service.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between transition-colors ${
                    added
                      ? 'bg-[#F3EBDC] border-[#7A1931]'
                      : 'bg-white/85 border-[#D9B36C]/40 hover:border-[#7A1931]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#3B0916] text-[#F2DFB2]">
                        {service.category}
                      </span>
                      {service.badge && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9B36C]/30 text-[#5C1124]">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#3B0916] leading-snug">
                      {service.englishName}
                    </h3>
                    <p className="text-sm font-semibold text-[#7A1931]">
                      {service.tamilName}
                    </p>
                    <p className="mt-2 text-sm text-[#4C3339] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#D9B36C]/30 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-xs font-semibold text-[#5C1124] hover:underline"
                    >
                      Inspect 3D Scene
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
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
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
