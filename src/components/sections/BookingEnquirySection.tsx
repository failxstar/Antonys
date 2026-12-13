import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  BUSINESS_CONTACT,
  STAGE_THEMES,
  type StageThemeId,
} from '../../data/businessData';

interface BookingEnquirySectionProps {
  contractMode: 'complete' | 'individual';
  onChangeContractMode: (mode: 'complete' | 'individual') => void;
  selectedServices: string[];
  onToggleService: (id: string) => void;
  selectedThemeId: StageThemeId;
  onSelectTheme: (id: StageThemeId) => void;
}

export function BookingEnquirySection({
  contractMode,
  onChangeContractMode,
  selectedServices,
  onToggleService,
  selectedThemeId,
  onSelectTheme,
}: BookingEnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('Tiruchirappalli');
  const [guestCount, setGuestCount] = useState('300 - 500');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedTheme =
    STAGE_THEMES.find((t) => t.id === selectedThemeId) ?? STAGE_THEMES[0];

  const enquiryMessage = useMemo(() => {
    const planLabel =
      contractMode === 'complete'
        ? 'Complete Event Package (மொத்தமாக)'
        : 'Individual Selected Services (தனித்தனியாக)';

    const serviceLines =
      contractMode === 'complete'
        ? 'Full event package (Decoration, Catering, Le Scoopé Ice Cream, Welcome Counters, Music & Photography)'
        : selectedServices.length > 0
          ? selectedServices.join(', ')
          : 'To be discussed';

    return [
      `Namaskaram ${BUSINESS_CONTACT.brandName} (${BUSINESS_CONTACT.proprietor}),`,
      `I would like to enquire about an upcoming celebration:`,
      `• Order Scope: ${planLabel}`,
      `• Services: ${serviceLines}`,
      `• Stage Concept Theme: ${selectedTheme.name} (illustrative reference)`,
      `• Preferred Date: ${eventDate || 'Flexible / To confirm'}`,
      `• Venue / City: ${venue || 'Tiruchirappalli'}`,
      `• Estimated Guests: ${guestCount}`,
      name ? `• Name: ${name}` : null,
      phone ? `• Contact Phone: ${phone}` : null,
      notes ? `• Custom Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }, [
    contractMode,
    selectedServices,
    selectedTheme.name,
    eventDate,
    venue,
    guestCount,
    name,
    phone,
    notes,
  ]);

  const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.phonePrimaryRaw}?text=${encodeURIComponent(
    enquiryMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="booking"
      className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#FAF6EE] text-[#241418] min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold text-[#7A1931] mb-2">
            {BUSINESS_CONTACT.brandTamil} · {BUSINESS_CONTACT.iceCreamBrand}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3B0916] tracking-tight">
            Enquiry &amp; Event Booking
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4C3339] leading-relaxed">
            {BUSINESS_CONTACT.orderNoteTamil} Choose a complete package or pick individual
            services from our visiting card catalogue, then send your brief via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-7 bg-[#F3EBDC]/80 border border-[#D9B36C]/40 rounded-2xl p-6 sm:p-8">
            <div>
              <span className="text-sm font-semibold text-[#3B0916] block mb-3">
                1. Choose Booking Scope
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onChangeContractMode('complete')}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    contractMode === 'complete'
                      ? 'bg-[#3B0916] text-[#FAF6EE] border-[#D9B36C] shadow-md'
                      : 'bg-[#FAF6EE] text-[#241418] border-[#D9B36C]/35 hover:border-[#7A1931]/50'
                  }`}
                >
                  <span className="font-display text-xl font-semibold block">
                    Complete Event (மொத்தமாக)
                  </span>
                  <span
                    className={`text-xs mt-1 block ${
                      contractMode === 'complete' ? 'text-[#F2DFB2]/85' : 'text-[#755B61]'
                    }`}
                  >
                    Full marriage contract covering stage, catering, Le Scoopé, stalls, drums &amp; welcome
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeContractMode('individual')}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    contractMode === 'individual'
                      ? 'bg-[#3B0916] text-[#FAF6EE] border-[#D9B36C] shadow-md'
                      : 'bg-[#FAF6EE] text-[#241418] border-[#D9B36C]/35 hover:border-[#7A1931]/50'
                  }`}
                >
                  <span className="font-display text-xl font-semibold block">
                    Individual Services (தனித்தனியாக)
                  </span>
                  <span
                    className={`text-xs mt-1 block ${
                      contractMode === 'individual' ? 'text-[#F2DFB2]/85' : 'text-[#755B61]'
                    }`}
                  >
                    Select specific stalls or services such as Ice Cream, Catering, Chenda Melam, or Decor
                  </span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-[#3B0916]">
                  2.{' '}
                  {contractMode === 'complete'
                    ? 'All Visiting Card Services (Tap any to customise individually)'
                    : 'Select Services Needed'}
                </span>
                {contractMode === 'individual' && (
                  <span className="text-xs text-[#755B61]">
                    {selectedServices.length} selected
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BOOKING_SERVICES.map((service) => {
                  const checked =
                    contractMode === 'complete'
                      ? true
                      : selectedServices.includes(service.id);

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        if (contractMode === 'complete') {
                          onChangeContractMode('individual');
                        }
                        onToggleService(service.id);
                      }}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-colors ${
                        checked
                          ? 'bg-[#FAF6EE] border-[#7A1931] text-[#241418]'
                          : 'bg-[#FAF6EE]/60 border-[#D9B36C]/30 text-[#4C3339] hover:bg-[#FAF6EE]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                          checked
                            ? 'bg-[#7A1931] border-[#7A1931] text-[#FAF6EE]'
                            : 'border-[#755B61]/40 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className="text-sm font-medium leading-snug">
                        <span className="block text-[#3B0916] font-semibold">
                          {service.label}
                        </span>
                        <span className="block text-xs text-[#755B61]">
                          {service.tamilLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-theme"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Preferred 3D Stage Concept
                </label>
                <select
                  id="booking-theme"
                  value={selectedThemeId}
                  onChange={(e) => onSelectTheme(e.target.value as StageThemeId)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                >
                  {STAGE_THEMES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Estimated Guest Count
                </label>
                <select
                  id="booking-guests"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                >
                  <option value="Under 200">Under 200 guests</option>
                  <option value="200 - 300">200 – 300 guests</option>
                  <option value="300 - 500">300 – 500 guests</option>
                  <option value="500 - 1000">500 – 1,000 guests</option>
                  <option value="1000+">1,000+ grand celebration</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karthik Sundaram"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Mobile / WhatsApp Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Muhurtham / Event Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-venue"
                  className="block text-xs font-semibold text-[#3B0916] mb-1.5"
                >
                  Mandapam / City
                </label>
                <input
                  id="booking-venue"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Tiruchirappalli / Mandapam name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold text-[#3B0916] mb-1.5"
              >
                Custom Arrangement or Stall Notes
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share custom floral preferences, Le Scoopé flavours, Chenda Melam timings, or printing needs..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D9B36C]/50 text-sm text-[#241418]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#3B0916] text-[#FAF6EE] rounded-2xl p-6 sm:p-8 border border-[#D9B36C]/45 shadow-xl">
              <div className="flex items-center gap-2 text-[#D9B36C] text-xs font-semibold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Direct Consultation Summary</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                Send to WhatsApp
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F3EBDC]/80">
                Send your selections directly to {BUSINESS_CONTACT.proprietor} (
                {BUSINESS_CONTACT.proprietorRole}) for date availability and bespoke quotes.
              </p>

              <pre className="mt-5 p-4 rounded-xl bg-[#24050D] border border-[#D9B36C]/30 text-xs text-[#F2DFB2] whitespace-pre-wrap font-sans leading-relaxed">
                {enquiryMessage}
              </pre>

              <div className="mt-6 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#D9B36C] text-[#24050D] font-semibold text-sm sm:text-base hover:bg-[#F2DFB2] transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Continue to WhatsApp (98424 23456)</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#5C1124] text-[#FAF6EE] border border-[#D9B36C]/35 hover:bg-[#7A1931] transition-colors text-sm font-medium"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#D9B36C]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? 'Summary Copied' : 'Copy Enquiry Summary'}</span>
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F3EBDC] border border-[#D9B36C]/40 space-y-3.5 text-sm">
              <div>
                <h4 className="font-display text-2xl font-semibold text-[#3B0916]">
                  Enquiry &amp; Event Booking
                </h4>
                <p className="text-xs text-[#755B61]">
                  Proprietor: {BUSINESS_CONTACT.proprietor} · {BUSINESS_CONTACT.proprietorRole}
                </p>
              </div>
              <a
                href={`tel:+${BUSINESS_CONTACT.phonePrimaryRaw}`}
                className="flex items-center gap-3 text-[#241418] hover:text-[#7A1931] font-semibold"
              >
                <Phone className="w-4 h-4 text-[#7A1931] shrink-0" />
                <span>{BUSINESS_CONTACT.phonePrimaryDisplay}</span>
              </a>
              <a
                href={`tel:+${BUSINESS_CONTACT.phoneSecondaryRaw}`}
                className="flex items-center gap-3 text-[#241418] hover:text-[#7A1931] font-semibold"
              >
                <Phone className="w-4 h-4 text-[#7A1931] shrink-0" />
                <span>{BUSINESS_CONTACT.phoneSecondaryDisplay}</span>
              </a>
              <div className="flex items-start gap-3 text-[#4C3339]">
                <MapPin className="w-4 h-4 text-[#7A1931] shrink-0 mt-1" />
                <span>{BUSINESS_CONTACT.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
