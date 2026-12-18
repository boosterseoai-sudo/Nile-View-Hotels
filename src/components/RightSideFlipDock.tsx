import { useEffect, useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language, Property, PropertyId } from '../types/hospitality.ts';
import type { BookingPrefill } from './BookingModal.tsx';

interface RightSideFlipDockProps {
  properties: Property[];
  language: Language;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

type InquiryTopic = 'booking' | 'shuttle' | 'spa' | 'meetings';

function WhatsAppMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.87 9.87 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.87 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const COPY: Record<
  Language,
  {
    tabLabel: string;
    title: string;
    subtitle: string;
    selectHotel: string;
    topicLabel: string;
    checkIn: string;
    checkOut: string;
    messageLabel: string;
    messagePlaceholder: string;
    whatsappBtn: string;
    bookBtn: string;
    closeAria: string;
    openAria: string;
    topics: Record<InquiryTopic, string>;
  }
> = {
  en: {
    tabLabel: 'Book · WhatsApp',
    title: 'Direct Desk & WhatsApp',
    subtitle: 'Instant property reservation & chat',
    selectHotel: 'Property',
    topicLabel: 'Enquiry Type',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    messageLabel: 'Message',
    messagePlaceholder: 'Room preference, flight arrival time, or special request...',
    whatsappBtn: 'Chat on WhatsApp',
    bookBtn: 'Book Now Online',
    closeAria: 'Flip panel in',
    openAria: 'Flip open booking and WhatsApp panel',
    topics: {
      booking: 'Room Reservation',
      shuttle: 'Airport Shuttle',
      spa: 'Spa & Wellness',
      meetings: 'Meetings & Events',
    },
  },
  am: {
    tabLabel: 'ቦኪንግ · WhatsApp',
    title: 'ቀጥተኛ ቦኪንግ እና WhatsApp',
    subtitle: 'ፈጣን የሆቴል መልእክት እና ምዝገባ',
    selectHotel: 'ሆቴል',
    topicLabel: 'የጥያቄ ዓይነት',
    checkIn: 'መግቢያ',
    checkOut: 'መውጫ',
    messageLabel: 'መልእክት',
    messagePlaceholder: 'የክፍል ምርጫ፣ የበረራ ሰዓት ወይም ልዩ ጥያቄ...',
    whatsappBtn: 'በWhatsApp ያናግሩን',
    bookBtn: 'በመስመር ላይ ይያዙ',
    closeAria: 'ፓነሉን እጠፍ',
    openAria: 'የቦኪንግ እና WhatsApp ፓነል ክፈት',
    topics: {
      booking: 'የክፍል ምዝገባ',
      shuttle: 'የአየር ማረፊያ ትራንስፖርት',
      spa: 'ስፓ እና ጤና',
      meetings: 'ስብሰባ እና ዝግጅቶች',
    },
  },
  om: {
    tabLabel: 'Qabannaa · WhatsApp',
    title: 'Qabannaa fi WhatsApp',
    subtitle: 'Ergaa fi qabannaa kallattii',
    selectHotel: 'Hoteela',
    topicLabel: 'Gosa Gaaffii',
    checkIn: 'Seensa',
    checkOut: 'Ba’umsa',
    messageLabel: 'Ergaa',
    messagePlaceholder: 'Filannoo kutaa ykn gaaffii addaa...',
    whatsappBtn: 'WhatsApp irratti Dubbadhaa',
    bookBtn: 'Toora Interneetii Qabadhaa',
    closeAria: 'Paanaalii cufi',
    openAria: 'Paanaalii WhatsApp bani',
    topics: {
      booking: 'Qabannaa Kutaa',
      shuttle: 'Geejjiba Buufata Xiyyaaraa',
      spa: 'Ispaa fi Boqonnaa',
      meetings: 'Walgahii fi Taateewwan',
    },
  },
  ti: {
    tabLabel: 'ቦኪንግ · WhatsApp',
    title: 'ቀጥታዊ ቦኪንግን WhatsAppን',
    subtitle: 'ቅልጡፍ ርክብ ምስ ሆቴል',
    selectHotel: 'ሆቴል',
    topicLabel: 'ዓይነት ሕቶ',
    checkIn: 'መእተዊ',
    checkOut: 'መውጽኢ',
    messageLabel: 'መልእኽቲ',
    messagePlaceholder: 'ምርጫ ክፍሊ ወይ ፍሉይ ሕቶ...',
    whatsappBtn: 'ብWhatsApp ኣዘራርቡና',
    bookBtn: 'ብኦንላይን ሓዙ',
    closeAria: 'ፓነል ዕጸው',
    openAria: 'ናይ WhatsApp ፓነል ክፈት',
    topics: {
      booking: 'ምዝገባ ክፍሊ',
      shuttle: 'ትራንስፖርት መዓርፎ ነፈርቲ',
      spa: 'ስፓን ጥዕናን',
      meetings: 'ኣኼባን መደባትን',
    },
  },
};

export function RightSideFlipDock({
  properties,
  language,
  onOpenBooking,
}: RightSideFlipDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [propertyId, setPropertyId] = useState<PropertyId>('bahir-dar');
  const [topic, setTopic] = useState<InquiryTopic>('booking');
  const [checkIn, setCheckIn] = useState(() => new Date().toISOString().slice(0, 10));
  const [checkOut, setCheckOut] = useState(() =>
    new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10)
  );
  const [customNote, setCustomNote] = useState('');

  const c = COPY[language];

  const selectedProperty = useMemo(
    () => properties.find((p) => p.id === propertyId) ?? properties[0],
    [properties, propertyId]
  );
  const isComingSoon = selectedProperty?.status === 'coming_soon';

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const whatsappUrl = useMemo(() => {
    const rawDigits = (
      selectedProperty?.whatsapp ||
      selectedProperty?.phone ||
      '+251 90 991 9191'
    ).replace(/\D/g, '');
    const propName = selectedProperty
      ? language === 'en'
        ? selectedProperty.nameEn
        : selectedProperty.nameAm
      : 'Nile View Hotels';
    const topicText = c.topics[topic];
    const lines = [
      `Hello ${propName},`,
      `Topic: ${topicText}`,
      ...(topic === 'booking' ? [`Dates: ${checkIn} to ${checkOut}`] : []),
      ...(customNote.trim() ? [`Details: ${customNote.trim()}`] : []),
      `Please assist me with direct availability and rates.`,
    ];
    return `https://wa.me/${rawDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [selectedProperty, language, c.topics, topic, checkIn, checkOut, customNote]);

  return (
    <div
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 pointer-events-none flip-dock-stage"
      aria-live="polite"
    >
      {/* Collapsed Right-Edge Handle ("Flip Out") */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="right-side-flip-panel"
        aria-label={c.openAria}
        className={`pointer-events-auto fixed right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2.5 bg-[#102A43] text-white border-y border-l border-[#C5A46D]/60 px-2.5 py-4 shadow-xl hover:bg-[#1E3E5C] cursor-pointer flip-dock-tab ${
          isOpen ? 'opacity-0 translate-x-full pointer-events-none' : 'opacity-100 translate-x-0'
        }`}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center bg-[#128C7E] text-white">
          <WhatsAppMark className="h-4 w-4" />
        </span>
        <span
          className="text-[11px] font-semibold tracking-widest uppercase whitespace-nowrap text-[#F8F6F1]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {c.tabLabel}
        </span>
        <ChevronLeft className="h-4 w-4 text-[#C5A46D]" />
      </button>

      {/* Flipped-Out Right Side Panel */}
      <aside
        id="right-side-flip-panel"
        aria-hidden={!isOpen}
        className={`w-[340px] sm:w-[360px] max-w-[92vw] bg-white border-y border-l border-[#102A43]/15 shadow-2xl flip-dock-panel ${
          isOpen ? 'is-open pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="bg-[#102A43] text-white px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#128C7E] text-white">
              <WhatsAppMark className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-medium leading-tight truncate">
                {c.title}
              </h2>
              <p className="text-[11px] text-[#F8F6F1]/75 truncate">{c.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label={c.closeAria}
            title={c.closeAria}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs text-white/80 hover:text-white border border-white/20 hover:border-white/40 cursor-pointer shrink-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 space-y-4 text-sm">
          {/* Property Switcher */}
          <div>
            <span className="block text-[11px] font-semibold tracking-wider text-[#5F666D] mb-1.5">
              {c.selectHotel}
            </span>
            <div className="grid grid-cols-3 gap-1 bg-[#EFEBE2] p-1">
              {properties.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPropertyId(p.id)}
                  className={`py-1.5 px-1 text-[11px] font-semibold truncate cursor-pointer transition-colors ${
                    propertyId === p.id
                      ? 'bg-[#102A43] text-white'
                      : p.status === 'coming_soon'
                      ? 'text-[#5F666D]/70 hover:text-[#102A43]'
                      : 'text-[#5F666D] hover:text-[#102A43]'
                  }`}
                >
                  {language === 'en' ? p.cityEn : p.cityAm}
                </button>
              ))}
            </div>
            {selectedProperty && (
              <p className="mt-1.5 text-[11px] text-[#5F666D] font-mono tabular-nums">
                {isComingSoon
                  ? language === 'en'
                    ? 'Status: Coming Soon (Service Not Yet Open)'
                    : 'ሁኔታ፡ በቅርቡ የሚከፈት'
                  : `WhatsApp: ${selectedProperty.whatsapp || selectedProperty.phone}`}
              </p>
            )}
          </div>

          {/* Enquiry Topic */}
          <div>
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-wider text-[#5F666D] mb-1">
                {c.topicLabel}
              </span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                className="w-full border border-[#102A43]/20 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
              >
                <option value="booking">{c.topics.booking}</option>
                <option value="shuttle">{c.topics.shuttle}</option>
                <option value="spa">{c.topics.spa}</option>
                <option value="meetings">{c.topics.meetings}</option>
              </select>
            </label>
          </div>

          {/* Dates when Room Reservation selected */}
          {topic === 'booking' && (
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="block text-[11px] font-semibold text-[#5F666D] mb-1">
                  {c.checkIn}
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border border-[#102A43]/20 px-2 py-1.5 text-xs text-[#102A43] tabular-nums focus:border-[#C5A46D] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="block text-[11px] font-semibold text-[#5F666D] mb-1">
                  {c.checkOut}
                </span>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-[#102A43]/20 px-2 py-1.5 text-xs text-[#102A43] tabular-nums focus:border-[#C5A46D] focus:outline-none"
                />
              </label>
            </div>
          )}

          {/* Custom Note */}
          <div>
            <label className="block">
              <span className="block text-[11px] font-semibold tracking-wider text-[#5F666D] mb-1">
                {c.messageLabel}
              </span>
              <textarea
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={c.messagePlaceholder}
                className="w-full border border-[#102A43]/20 px-2.5 py-2 text-xs text-[#252525] placeholder:text-[#5F666D]/60 focus:border-[#C5A46D] focus:outline-none resize-none"
              />
            </label>
          </div>

          {/* Actions: WhatsApp Direct & Online Booking Modal */}
          {isComingSoon ? (
            <div className="bg-[#F8F6F1] border border-[#102A43]/15 p-3 text-xs text-[#5F666D] leading-relaxed">
              {language === 'en'
                ? `${selectedProperty?.cityEn} hotel service is coming soon and not yet operational. Select Bahir Dar or Gondar for direct booking and WhatsApp support.`
                : `የ${selectedProperty?.cityAm} ሆቴል አገልግሎት ገና አልተጀመረም (በቅርቡ)። ባህር ዳር ወይም ጎንደርን ይምረጡ።`}
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white py-2.5 px-4 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
              >
                <WhatsAppMark className="h-4 w-4" />
                <span>{c.whatsappBtn}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking({
                    propertyId,
                    checkIn,
                    checkOut,
                  });
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#102A43] hover:bg-[#1E3E5C] text-white py-2.5 px-4 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="h-3.5 w-3.5 text-[#C5A46D]" />
                <span>{c.bookBtn}</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
