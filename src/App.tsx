import { useCallback, useEffect, useState } from 'react';
import type { AppPage, StageThemeId } from './data/businessData';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { HomeServicesSection } from './components/sections/HomeServicesSection';
import { ScrollStorySection } from './components/sections/ScrollStorySection';
import { InteractiveStageSection } from './components/sections/InteractiveStageSection';
import { BookingEnquirySection } from './components/sections/BookingEnquirySection';
import { FooterSection } from './components/sections/FooterSection';
import { ServicesPage } from './pages/ServicesPage';

function getPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (hash === 'services') return 'services';
  if (hash === 'stage-preview') return 'stage-preview';
  if (hash === 'booking') return 'booking';
  return 'home';
}

const PAGE_TITLES: Record<AppPage, string> = {
  home: "Antony's Kalyana Veedu — Wedding & Event Planning, Trichy",
  services: "Services (எங்கள் சேவை) — Antony's Kalyana Veedu & Le Scoopé",
  'stage-preview': "3D Stage Themes — Antony's Kalyana Veedu",
  booking: "Book Event & WhatsApp Enquiry — Antony's Kalyana Veedu",
};

export function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => getPageFromHash());
  const [selectedThemeId, setSelectedThemeId] = useState<StageThemeId>('traditional-red-gold');
  const [contractMode, setContractMode] = useState<'complete' | 'individual'>('complete');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Ice Cream (Le Scoopé)',
    'Catering Service',
    'Decoration',
    'Welcome Juice',
  ]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const navigate = useCallback((page: AppPage) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleService = (serviceId: string) => {
    setContractMode('individual');
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleRequestCustomArrangement = (themeId: StageThemeId) => {
    setSelectedThemeId(themeId);
    setSelectedServices((prev) =>
      prev.includes('Decoration') ? prev : [...prev, 'Decoration']
    );
    navigate('booking');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        selectedServiceCount={selectedServices.length}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <HomeServicesSection
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
              onNavigate={navigate}
            />
            <ScrollStorySection
              onSelectContractMode={setContractMode}
              onNavigate={navigate}
            />
          </>
        )}

        {currentPage === 'services' && (
          <ServicesPage
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onSelectCompletePackage={() => setContractMode('complete')}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'stage-preview' && (
          <InteractiveStageSection
            selectedThemeId={selectedThemeId}
            onSelectTheme={setSelectedThemeId}
            onRequestCustomArrangement={handleRequestCustomArrangement}
          />
        )}

        {currentPage === 'booking' && (
          <BookingEnquirySection
            contractMode={contractMode}
            onChangeContractMode={setContractMode}
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            selectedThemeId={selectedThemeId}
            onSelectTheme={setSelectedThemeId}
          />
        )}
      </main>

      <FooterSection onNavigate={navigate} />
    </div>
  );
}

export default App;
