import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONTACT, type AppPage } from '../../data/businessData';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  selectedServiceCount: number;
}

const NAV_ITEMS: Array<{ page: AppPage; label: string }> = [
  { page: 'home', label: 'Home' },
  { page: 'services', label: 'Services' },
  { page: 'stage-preview', label: 'Stage Themes' },
  { page: 'booking', label: 'Book Event' },
];

export function Navbar({
  currentPage,
  onNavigate,
  selectedServiceCount,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLightHeader = currentPage !== 'home' || scrolled;

  const handleLinkClick = (page: AppPage) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        useLightHeader
          ? 'bg-[#FAF6EE]/95 backdrop-blur-md text-[#241418] border-b border-[#D9B36C]/35 shadow-sm'
          : 'bg-gradient-to-b from-[#24050D]/85 via-[#24050D]/45 to-transparent text-[#FAF6EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 group shrink-0 text-left"
        >
          <span
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
              useLightHeader
                ? 'bg-[#5C1124] border-[#D9B36C] text-[#F2DFB2]'
                : 'bg-[#3B0916]/80 border-[#D9B36C]/75 text-[#F2DFB2]'
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 32 32" className="w-5 h-5" fill="currentColor">
              <path d="M16 4c2.4 4.5 5.5 7.4 5.5 11.2a5.5 5.5 0 1 1-11 0C10.5 11.4 13.6 8.5 16 4Z" />
              <path d="M7 22h18l-2.4 4.5H9.4L7 22Z" opacity="0.9" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight block">
              {BUSINESS_CONTACT.brandName}
            </span>
            <span
              className={`text-[11px] block ${
                useLightHeader ? 'text-[#755B61]' : 'text-[#F2DFB2]/85'
              }`}
            >
              {BUSINESS_CONTACT.iceCreamBrand} · Trichy - 23
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-2 text-sm font-medium" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleLinkClick(item.page)}
                aria-current={active ? 'page' : undefined}
                className={`px-4 py-2 rounded-full transition-colors flex items-center gap-1.5 ${
                  active
                    ? useLightHeader
                      ? 'bg-[#7A1931] text-[#FAF6EE]'
                      : 'bg-[#D9B36C] text-[#24050D] font-semibold'
                    : useLightHeader
                      ? 'text-[#241418] hover:bg-[#F3EBDC]'
                      : 'text-[#FAF6EE]/90 hover:text-[#D9B36C]'
                }`}
              >
                <span>{item.label}</span>
                {item.page === 'booking' && selectedServiceCount > 0 && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                      active
                        ? 'bg-[#FAF6EE]/20 text-current'
                        : 'bg-[#7A1931] text-[#FAF6EE]'
                    }`}
                  >
                    {selectedServiceCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`https://wa.me/${BUSINESS_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(
              "Namaskaram! I would like to enquire about wedding and event services with Antony's Kalyana Veedu."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[#D9B36C] text-[#24050D] hover:bg-[#F2DFB2] transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>98424 23456</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-[#D9B36C]/40"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#2A0610] text-[#FAF6EE] border-t border-[#D9B36C]/30 px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleLinkClick(item.page)}
                className={`w-full text-left flex items-center justify-between py-2.5 px-3.5 rounded-lg text-sm font-medium ${
                  active ? 'bg-[#7A1931] text-[#FAF6EE]' : 'hover:bg-[#5C1124]/60'
                }`}
              >
                <span>{item.label}</span>
                {item.page === 'booking' && selectedServiceCount > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#D9B36C] text-[#24050D] font-semibold">
                    {selectedServiceCount}
                  </span>
                )}
              </button>
            );
          })}
          <a
            href={`https://wa.me/${BUSINESS_CONTACT.phonePrimaryRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#D9B36C] text-[#24050D] font-semibold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp 98424 23456</span>
          </a>
        </div>
      )}
    </header>
  );
}
