import { useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONTACT, type AppPage } from '../../data/businessData';

interface FooterSectionProps {
  onNavigate: (page: AppPage) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [showMap, setShowMap] = useState(false);

  return (
    <footer className="bg-[#24050D] text-[#F3EBDC] border-t border-[#D9B36C]/35 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#D9B36C]/20">
          <div>
            <span className="font-display text-3xl font-semibold text-[#FAF6EE] block">
              {BUSINESS_CONTACT.brandTamil} · {BUSINESS_CONTACT.iceCreamBrand}
            </span>
            <p className="mt-1 text-sm text-[#D9B36C]">{BUSINESS_CONTACT.tamilTagline}</p>
            <p className="mt-1 text-sm text-[#F2DFB2]/80">
              Proprietor: {BUSINESS_CONTACT.proprietor} · {BUSINESS_CONTACT.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMap((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D9B36C]/45 text-sm text-[#F2DFB2] hover:bg-[#3B0916] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>{showMap ? 'Hide Kajamalai Map' : 'View Kajamalai Map'}</span>
            </button>

            <a
              href={`tel:+${BUSINESS_CONTACT.phoneSecondaryRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D9B36C]/45 text-sm text-[#FAF6EE] hover:bg-[#3B0916] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D9B36C]" />
              <span>98424 78910</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_CONTACT.phonePrimaryRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D9B36C] text-[#24050D] font-semibold text-sm hover:bg-[#F2DFB2] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>98424 23456</span>
            </a>
          </div>
        </div>

        {showMap && (
          <div className="mt-6 rounded-2xl overflow-hidden border border-[#D9B36C]/35">
            <iframe
              title="Antony's Kalyana Veedu Kajamalai Location Map"
              src={BUSINESS_CONTACT.mapEmbedUrl}
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F3EBDC]/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONTACT.brandName} &amp;{' '}
            {BUSINESS_CONTACT.iceCreamBrand}. {BUSINESS_CONTACT.orderNoteEnglish}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#D9B36C]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-[#D9B36C]"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('stage-preview')}
              className="hover:text-[#D9B36C]"
            >
              Stage Themes
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="hover:text-[#D9B36C]"
            >
              Book Event
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
