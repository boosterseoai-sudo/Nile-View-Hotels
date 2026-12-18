import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type {
  Currency,
  GuestServiceRequest,
  Language,
  Property,
  PropertyId,
  RoomType,
  SpecialOffer,
} from '../types/hospitality.ts';
import { MEDIA } from '../data/hotelsData.ts';
import { formatMoney } from '../lib/format.ts';
import { HotelImage } from './HotelImage.tsx';
import { RoomImageSlider } from './RoomImageSlider.tsx';
import { MeetingHallCustomizer } from './MeetingHallCustomizer.tsx';
import type { BookingPrefill } from './BookingModal.tsx';

const ROOM_TYPE_FILTERS: { id: 'all' | RoomType; labelEn: string; labelAm: string }[] = [
  { id: 'all', labelEn: 'All Room Types', labelAm: 'ሁሉም ክፍሎች' },
  { id: 'single', labelEn: 'Single Room', labelAm: 'ሲንግል ክፍል' },
  { id: 'king', labelEn: 'King Room', labelAm: 'ኪንግ ክፍል' },
  { id: 'twin', labelEn: 'Twin Room', labelAm: 'ትዊን ክፍል' },
  { id: 'queen', labelEn: 'Queen Room', labelAm: 'ኩዊን ክፍል' },
  { id: 'suite', labelEn: 'Suite Room', labelAm: 'ስዊት ክፍል' },
];

interface RoomsViewProps {
  properties: Property[];
  language: Language;
  currency: Currency;
  onCurrencyChange: (cur: Currency) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function RoomsCollectionView({
  properties,
  language,
  currency,
  onCurrencyChange,
  onOpenBooking,
}: RoomsViewProps) {
  const [filterId, setFilterId] = useState<'all' | PropertyId>('all');
  const [roomTypeFilter, setRoomTypeFilter] = useState<'all' | RoomType>('all');
  const filtered = filterId === 'all' ? properties : properties.filter((p) => p.id === filterId);

  const matchesRoomType = (room: Property['rooms'][number], selected: 'all' | RoomType) => {
    if (selected === 'all') return true;
    if (room.roomType) return room.roomType === selected;
    return room.nameEn.toLowerCase().includes(selected);
  };

  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-3">
              {language === 'en' ? 'Accommodation' : 'መኝታ ክፍሎች'}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
              {language === 'en' ? 'Rooms & Suites' : 'ክፍሎች እና ስዊቶች'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#EFEBE2] w-fit">
              <button
                type="button"
                onClick={() => setFilterId('all')}
                className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  filterId === 'all' ? 'bg-white text-[#102A43] shadow-sm' : 'text-[#5F666D] hover:text-[#102A43]'
                }`}
              >
                {language === 'en' ? 'All Hotels' : 'ሁሉም'}
              </button>
              {properties.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFilterId(p.id)}
                  className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    filterId === p.id ? 'bg-white text-[#102A43] shadow-sm' : 'text-[#5F666D] hover:text-[#102A43]'
                  }`}
                >
                  {language === 'en' ? p.cityEn : p.cityAm}
                  {p.status === 'coming_soon' && (
                    <span className="ml-1 text-[10px] text-[#A68650]">
                      ({language === 'en' ? 'Coming Soon' : 'በቅርቡ'})
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center border border-[#102A43]/15 bg-white p-1 font-mono text-xs">
              <button
                type="button"
                onClick={() => onCurrencyChange('ETB')}
                className={`px-3 py-1.5 cursor-pointer transition-colors ${
                  currency === 'ETB' ? 'bg-[#102A43] text-white font-semibold' : 'text-[#5F666D] hover:text-[#102A43]'
                }`}
              >
                ETB
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                className={`px-3 py-1.5 cursor-pointer transition-colors ${
                  currency === 'USD' ? 'bg-[#102A43] text-white font-semibold' : 'text-[#5F666D] hover:text-[#102A43]'
                }`}
              >
                USD
              </button>
            </div>
          </div>
        </div>

        {/* Room Type Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEBE2] w-fit mb-10">
          {ROOM_TYPE_FILTERS.map((rt) => (
            <button
              key={rt.id}
              type="button"
              onClick={() => setRoomTypeFilter(rt.id)}
              className={`px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                roomTypeFilter === rt.id
                  ? 'bg-[#102A43] text-white shadow-sm'
                  : 'text-[#5F666D] hover:text-[#102A43]'
              }`}
            >
              {language === 'en' ? rt.labelEn : rt.labelAm}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {filtered.map((p) => {
            const matchingRooms = p.rooms.filter((room) => matchesRoomType(room, roomTypeFilter));
            if (matchingRooms.length === 0) return null;
            const isComingSoon = p.status === 'coming_soon';
            return (
              <div key={p.id} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#102A43]/12 pb-3">
                  <h2 className="font-display text-2xl lg:text-3xl text-[#102A43]">
                    {language === 'en' ? p.nameEn : p.nameAm}
                  </h2>
                  {isComingSoon && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#A68650]">
                      {language === 'en' ? 'Coming Soon — Pre-opening Preview' : 'በቅርቡ የሚከፈት'}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {matchingRooms.map((room) => (
                    <div key={room.id} className="bg-white border border-[#102A43]/10 flex flex-col">
                      <div className="aspect-[4/3] overflow-hidden">
                        <RoomImageSlider
                          images={room.images && room.images.length > 0 ? room.images : [room.image]}
                          alt={language === 'en' ? room.nameEn : room.nameAm}
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="font-display text-2xl text-[#102A43]">
                          {language === 'en' ? room.nameEn : room.nameAm}
                        </h3>
                        <p className="text-xs text-[#5F666D] mt-1 tabular-nums">
                          {room.sizeSqm} m² · {language === 'en' ? room.bedTypeEn : room.bedTypeAm}
                        </p>
                        <p className="text-sm text-[#252525]/80 mt-3 leading-relaxed">
                          {language === 'en' ? room.descriptionEn : room.descriptionAm}
                        </p>
                        <div className="mt-auto pt-5 border-t border-[#102A43]/10 flex items-center justify-between">
                          <span className="font-mono text-sm font-semibold text-[#102A43] tabular-nums">
                            {isComingSoon
                              ? language === 'en'
                                ? 'Opening Soon'
                                : 'በቅርቡ'
                              : formatMoney(room.rackRateEtb, room.rackRateUsd, currency)}
                          </span>
                          {isComingSoon ? (
                            <button
                              type="button"
                              disabled
                              className="bg-[#EFEBE2] text-[#5F666D] px-4 py-2 text-xs font-semibold cursor-not-allowed"
                            >
                              {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onOpenBooking({ propertyId: p.id, roomId: room.id, roomType: room.roomType })}
                              className="bg-[#102A43] text-white px-4 py-2 text-xs font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                            >
                              {language === 'en' ? 'Enquire' : 'ይጠይቁ'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DiningView({ properties, language }: { properties: Property[]; language: Language }) {
  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650]">
              {language === 'en' ? 'Dining' : 'ምግብ እና መጠጥ'}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
              {language === 'en'
                ? 'Three cities, distinct culinary tables.'
                : 'ሦስት ከተሞች፣ የተለያዩ ጣፋጭ ምግቦች።'}
            </h1>
            <p className="text-base text-[#5F666D] leading-relaxed">
              {language === 'en'
                ? 'Each Nile View Hotels restaurant honors local ingredients—from Lake Tana freshwater harvests to royal Gondar spice blends and South Gondar highland honey.'
                : 'እያንዳንዱ ሬስቶራንት የየአካባቢውን ምርጥ ምግቦች በዘመናዊ አቀራረብ ያቀርባል።'}
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden">
            <HotelImage src={MEDIA.dining} alt="Nile View Hotels Dining" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((p) => (
            <div key={p.id} className="bg-white border border-[#102A43]/10 p-7 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl text-[#102A43]">
                  {language === 'en' ? p.cityEn : p.cityAm}
                </h2>
                {p.status === 'coming_soon' && (
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A68650]">
                    {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
                  </span>
                )}
              </div>
              <div className="divide-y divide-[#102A43]/10">
                {p.dining.map((d) => (
                  <div key={d.nameEn} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <div className="font-semibold text-sm text-[#102A43]">
                      {language === 'en' ? d.nameEn : d.nameAm}
                    </div>
                    <div className="text-xs text-[#A68650]">
                      {language === 'en' ? d.cuisineEn : d.cuisineAm} · <span className="font-mono tabular-nums">{d.hours}</span>
                    </div>
                    <p className="text-sm text-[#5F666D] leading-relaxed pt-1">
                      {language === 'en' ? d.descriptionEn : d.descriptionAm}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MeetingsView({
  properties,
  language,
  currency,
  initialPropertyId,
  onCurrencyChange,
  onSubmitMeetingRequest,
  onOpenBooking,
}: {
  properties: Property[];
  language: Language;
  currency: Currency;
  initialPropertyId?: PropertyId;
  onCurrencyChange: (cur: Currency) => void;
  onSubmitMeetingRequest: (req: GuestServiceRequest) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}) {
  const [customizerPropId, setCustomizerPropId] = useState<PropertyId>(() => {
    const requested = properties.find((p) => p.id === initialPropertyId);
    if (requested && requested.status === 'active') return requested.id;
    return properties.find((p) => p.status === 'active')?.id ?? 'bahir-dar';
  });
  const [preferredHallName, setPreferredHallName] = useState<string | undefined>(undefined);

  const handleSelectHallFromTable = (propId: PropertyId, hallName: string) => {
    const prop = properties.find((p) => p.id === propId);
    if (!prop || prop.status !== 'active') return;
    setCustomizerPropId(propId);
    setPreferredHallName(hallName);
    const el = document.getElementById('meeting-hall-customizer');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650]">
              {language === 'en' ? 'Meetings & Events' : 'ስብሰባ እና ዝግጅቶች'}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
              {language === 'en'
                ? 'Conference halls and banquet venues across northern Ethiopia.'
                : 'በሰሜን ኢትዮጵያ የሚገኙ ዘመናዊ የስብሰባ እና የዝግጅት አዳራሾች።'}
            </h1>
            <p className="text-base text-[#5F666D] leading-relaxed">
              {language === 'en'
                ? 'Bahir Dar features 6 versatile meeting halls ranging from 500+ delegates down to 30-person syndicate rooms. Gondar offers 3 meeting rooms accommodating 200 down to 40 guests.'
                : 'በባህር ዳር ከ500+ እስከ 30 ሰው የሚይዙ 6 የስብሰባ አዳራሾች፤ በጎንደር ደግሞ ከ200 እስከ 40 ሰው የሚይዙ 3 የስብሰባ ክፍሎች አሉን።'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Currency selector"
            className="flex items-center border border-[#102A43]/20 bg-white text-xs shrink-0"
          >
            <button
              type="button"
              onClick={() => onCurrencyChange('ETB')}
              className={`px-3 py-1.5 cursor-pointer transition-colors ${
                currency === 'ETB' ? 'bg-[#102A43] text-white font-semibold' : 'text-[#5F666D] hover:text-[#102A43]'
              }`}
            >
              ETB (Birr)
            </button>
            <button
              type="button"
              onClick={() => onCurrencyChange('USD')}
              className={`px-3 py-1.5 cursor-pointer transition-colors ${
                currency === 'USD' ? 'bg-[#102A43] text-white font-semibold' : 'text-[#5F666D] hover:text-[#102A43]'
              }`}
            >
              USD
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#102A43]/10 overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden">
              <HotelImage
                src={MEDIA.banquetHall}
                alt="Grand banquet and wedding event hall at ናይል ቪው ሆቴል"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="font-display text-2xl text-[#102A43]">
                {language === 'en' ? 'Grand Banquet & Wedding Hall' : 'ታላቅ የባንኬት እና የሠርግ አዳራሽ'}
              </h2>
              <p className="text-xs text-[#5F666D] mt-1">
                {language === 'en'
                  ? 'Full stage, LED screen, floral arch setups, and round-table banquet seating.'
                  : 'ሙሉ መድረክ፣ LED ስክሪን እና የባንኬት መቀመጫ።'}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#102A43]/10 overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden">
              <HotelImage
                src={MEDIA.conferenceRoom}
                alt="U-shaped syndicate and executive conference room at ናይል ቪው ሆቴል"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="font-display text-2xl text-[#102A43]">
                {language === 'en' ? 'Syndicate & U-Shaped Boardrooms' : 'የሲንዲኬት እና የቦርድሩም ስብሰባ ክፍሎች'}
              </h2>
              <p className="text-xs text-[#5F666D] mt-1">
                {language === 'en'
                  ? 'Executive breakouts, NGO workshops, and leadership retreats (30–80 guests).'
                  : 'ለአስፈፃሚ ስብሰባዎች እና ወርክሾፖች (ከ30–80 እንግዶች)።'}
              </p>
            </div>
          </div>
        </div>

        <MeetingHallCustomizer
          properties={properties}
          language={language}
          currency={currency}
          initialPropertyId={customizerPropId}
          preferredHallName={preferredHallName}
          onSubmitMeetingRequest={onSubmitMeetingRequest}
          onOpenBooking={onOpenBooking}
        />

        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650]">
              {language === 'en' ? 'Full Venue Directory' : 'ሙሉ የአዳራሾች ዝርዝር'}
            </p>
            <h2 className="font-display text-2xl lg:text-3xl text-[#102A43] mt-1">
              {language === 'en' ? 'All Meeting Halls & Capacities' : 'ሁሉም የስብሰባ አዳራሾች'}
            </h2>
          </div>

          <div className="bg-white border border-[#102A43]/10 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#102A43] text-white text-xs">
                <tr>
                  <th className="py-4 px-5 text-left font-medium">{language === 'en' ? 'Property' : 'ሆቴል'}</th>
                  <th className="py-4 px-5 text-left font-medium">{language === 'en' ? 'Venue Name' : 'አዳራሽ'}</th>
                  <th className="py-4 px-5 text-right font-medium">{language === 'en' ? 'Area (m²)' : 'ስፋት (m²)'}</th>
                  <th className="py-4 px-5 text-right font-medium">{language === 'en' ? 'Theater' : 'ቲያትር'}</th>
                  <th className="py-4 px-5 text-right font-medium">{language === 'en' ? 'Boardroom' : 'ቦርድሩም'}</th>
                  <th className="py-4 px-5 text-right font-medium">{language === 'en' ? 'Setup' : 'ምርጫ'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102A43]/10">
                {properties.flatMap((p) =>
                  p.meetingSpaces.map((m) => (
                    <tr key={`${p.id}-${m.nameEn}`} className="hover:bg-[#F8F6F1]/70">
                      <td className="py-4 px-5 text-[#5F666D]">{language === 'en' ? p.cityEn : p.cityAm}</td>
                      <td className="py-4 px-5 font-medium text-[#102A43]">{language === 'en' ? m.nameEn : m.nameAm}</td>
                      <td className="py-4 px-5 text-right font-mono text-xs tabular-nums">{m.areaSqm}</td>
                      <td className="py-4 px-5 text-right font-mono text-xs tabular-nums">{m.capacityTheater}</td>
                      <td className="py-4 px-5 text-right font-mono text-xs tabular-nums">{m.capacityBoardroom}</td>
                      <td className="py-4 px-5 text-right">
                        {p.status === 'coming_soon' ? (
                          <span className="text-xs font-medium text-[#5F666D] whitespace-nowrap">
                            {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSelectHallFromTable(p.id, m.nameEn)}
                            className="text-xs font-semibold text-[#A68650] hover:text-[#102A43] cursor-pointer whitespace-nowrap"
                          >
                            {language === 'en' ? 'Customize' : 'አዘጋጅ'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OffersView({
  offers,
  language,
  onOpenBooking,
}: {
  offers: SpecialOffer[];
  language: Language;
  onOpenBooking: (prefill?: BookingPrefill) => void;
}) {
  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-3">
            {language === 'en' ? 'Special Offers' : 'ልዩ ቅናሾች'}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
            {language === 'en'
              ? 'Direct rates, long stays, and seasonal packages.'
              : 'ቀጥተኛ ቅናሾች እና ወቅታዊ ጥቅሎች።'}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers
            .filter((o) => o.active)
            .map((offer) => (
              <div key={offer.id} className="bg-white border border-[#102A43]/10 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#A68650] mb-3">
                    <span>{offer.code}</span>
                    <span className="tabular-nums">-{offer.discountPercent}%</span>
                  </div>
                  <h2 className="font-display text-3xl text-[#102A43]">
                    {language === 'en' ? offer.titleEn : offer.titleAm}
                  </h2>
                  <p className="mt-3 text-sm text-[#252525]/85 leading-relaxed">
                    {language === 'en' ? offer.subtitleEn : offer.subtitleAm}
                  </p>
                  <p className="mt-4 text-xs text-[#5F666D]">
                    {language === 'en' ? offer.termsEn : offer.termsAm}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#102A43]/10 flex items-center justify-between">
                  <span className="text-xs text-[#5F666D] tabular-nums">
                    {language === 'en' ? `Valid through ${offer.validThrough}` : `እስከ ${offer.validThrough}`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        propertyId: offer.propertyId === 'all' ? 'bahir-dar' : offer.propertyId,
                        promoCode: offer.code,
                      })
                    }
                    className="bg-[#102A43] text-white px-5 py-2 text-xs font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                  >
                    {language === 'en' ? 'Apply Offer' : 'ቅናሹን ይጠቀሙ'}
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export function ExperiencesView({
  properties,
  language,
  onSubmitSpaRequest,
}: {
  properties: Property[];
  language: Language;
  onSubmitSpaRequest?: (req: GuestServiceRequest) => void;
}) {
  const treatments =
    language === 'en'
      ? [
          {
            id: 'coffee-honey',
            name: 'Coffee & Highland Honey Scrub',
            duration: '60 min',
            detail: 'Roasted single-origin Arabica grounds and raw Amhara honey for luminous, deeply softened skin.',
          },
          {
            id: 'bahir-zaf-steam',
            name: 'Bahir Zaf Eucalyptus Steam',
            duration: '45 min',
            detail: 'Invigorating steam bath infused with wild highland eucalyptus leaves to clear the senses and ease tension.',
          },
          {
            id: 'frankincense-myrrh',
            name: 'Frankincense & Myrrh Ritual',
            duration: '90 min',
            detail: 'Warm botanical oils inspired by northern Ethiopia’s ancient resin traditions for restorative calm.',
          },
          {
            id: 'cedar-sauna',
            name: 'Cedar Sauna & Stone Heat',
            duration: '45 min',
            detail: 'Dry timber sauna with heated volcanic stones supporting circulation and post-travel recovery.',
          },
          {
            id: 'woyba-essence',
            name: 'Woyba Olivewood Essence',
            duration: '60 min',
            detail: 'Soothing herbal aromatic mist drawn from traditional Ethiopian smoke and botanical wellness rituals.',
          },
          {
            id: 'massage-lounge',
            name: 'Zero-Gravity Massage Lounge',
            duration: '30 min',
            detail: 'Full-body reclining tan leather massage chairs designed for quiet decompression between meetings or flights.',
          },
        ]
      : [
          {
            id: 'coffee-honey',
            name: 'የቡና እና የማር ቆዳ እንክብካቤ',
            duration: '60 ደቂቃ',
            detail: 'በተቆላ የኢትዮጵያ ቡና እና ጥሬ የአማራ ማር የሚዘጋጅ ለስላሳ እና አንጸባራቂ ቆዳ የሚሰጥ ሕክምና።',
          },
          {
            id: 'bahir-zaf-steam',
            name: 'የባህር ዛፍ እንፋሎት መታጠቢያ',
            duration: '45 ደቂቃ',
            detail: 'በተፈጥሮ የባህር ዛፍ ቅጠል የታገዘ፣ ትንፋሽን የሚያድስ እና የሰውነት ውጥረትን የሚያቀል እንፋሎት።',
          },
          {
            id: 'frankincense-myrrh',
            name: 'የእጣን እና ከርቤ አሮማቴራፒ',
            duration: '90 ደቂቃ',
            detail: 'በሰሜን ኢትዮጵያ ጥንታዊ የእጣን ባህል የተቃኘ ሞቅ ያለ የዘይት ማሳጅ እና መዝናናት።',
          },
          {
            id: 'cedar-sauna',
            name: 'የእንጨት ሳውና እና ሙቅ ድንጋይ',
            duration: '45 ደቂቃ',
            detail: 'ከጉዞ እና ከሥራ በኋላ የደም ዝውውርን ለማሻሻል እና ድካምን ለማስወገድ የሚረዳ ደረቅ ሳውና።',
          },
          {
            id: 'woyba-essence',
            name: 'የወይባ ባህላዊ የእጽዋት እንክብካቤ',
            duration: '60 ደቂቃ',
            detail: 'በባህላዊ የኢትዮጵያ የጤና እና የውበት ጥበብ የተዘጋጀ አነቃቂ የእጽዋት መዓዛ።',
          },
          {
            id: 'massage-lounge',
            name: 'የማሳጅ ወንበር ላውንጅ',
            duration: '30 ደቂቃ',
            detail: 'በስብሰባዎች ወይም በበረራ መካከል ሙሉ የሰውነት እረፍት የሚሰጡ ዘመናዊ የቆዳ ማሳጅ ወንበሮች።',
          },
        ];

  const todayStr = new Date().toISOString().slice(0, 10);
  const [spaPropertyId, setSpaPropertyId] = useState<PropertyId>('bahir-dar');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(treatments[0].id);
  const [spaDate, setSpaDate] = useState<string>(todayStr);
  const [spaTime, setSpaTime] = useState<string>('16:00');
  const [spaGuests, setSpaGuests] = useState<number>(1);
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [roomNumber, setRoomNumber] = useState<string>('');
  const [spaNotes, setSpaNotes] = useState<string>('');
  const [spaTicket, setSpaTicket] = useState<string | null>(null);

  const selectedTreatment =
    treatments.find((item) => item.id === selectedTreatmentId) ?? treatments[0];

  const handleSpaSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const ticketCode = `SPA-${Math.floor(1000 + Math.random() * 9000)}`;
    const req: GuestServiceRequest = {
      id: `spa-${Date.now()}`,
      ticketCode,
      propertyId: spaPropertyId,
      category: 'general',
      department: 'Concierge',
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim() || undefined,
      roomNumber: roomNumber.trim() || 'Day Guest / Arrival Pending',
      details: `Spa & Wellness Request: ${selectedTreatment.name} (${selectedTreatment.duration}) · ${spaDate} at ${spaTime} · ${spaGuests} guest(s)${
        spaNotes.trim() ? ` · Notes: ${spaNotes.trim()}` : ''
      }`,
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    onSubmitSpaRequest?.(req);
    setSpaTicket(ticketCode);
  };

  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-3">
            {language === 'en' ? 'Destinations & Experiences' : 'መዳረሻዎች እና ልምዶች'}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
            {language === 'en'
              ? 'Discover northern Ethiopia from three quiet sanctuaries.'
              : 'ሰሜን ኢትዮጵያን ከሦስት ጸጥተኛ ማረፊያዎች ይጎብኙ።'}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {properties.map((p) => (
            <div key={p.id} className="bg-white border border-[#102A43]/10 overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <HotelImage src={p.image} alt={p.cityEn} className="w-full h-full object-cover" />
              </div>
              <div className="p-7 space-y-4">
                <h2 className="font-display text-2xl text-[#102A43]">
                  {language === 'en' ? p.cityEn : p.cityAm}
                </h2>
                <ul className="space-y-2 text-sm text-[#5F666D]">
                  {(language === 'en' ? p.nearbyAttractionsEn : p.nearbyAttractionsAm).map((a) => (
                    <li key={a} className="border-b border-[#102A43]/8 pb-2 last:border-b-0">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Luxury Spa & Wellness Section */}
        <section className="pt-12 border-t border-[#102A43]/12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#A68650]">
                {language === 'en' ? 'Luxury Spa & Wellness' : 'የስፓ እና ደህንነት ማዕከል'}
              </p>
              <h2 className="font-display text-3xl lg:text-5xl font-medium text-[#102A43] leading-[1.08]">
                {language === 'en'
                  ? 'Restorative rituals rooted in Ethiopian botanicals.'
                  : 'በኢትዮጵያ ተፈጥሯዊ እጽዋት የተቃኘ የስፓ እና የእረፍት ልምድ።'}
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm lg:text-base text-[#5F666D] leading-relaxed">
              {language === 'en'
                ? 'Unwind in our timber-lined dry sauna, aromatic steam bath, and serene massage chair lounge—drawing on Ethiopia’s timeless heritage of highland honey, coffee, eucalyptus, and sacred resins.'
                : 'በዘመናዊ የእንጨት ሳውና፣ በእንፋሎት መታጠቢያ እና በማሳጅ ወንበር ላውንጅ ውስጥ በኢትዮጵያ ባህላዊ ማር፣ ቡና፣ ባህር ዛፍ እና እጣን መዓዛ እረፍት ያግኙ።'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#102A43]/10 bg-white">
              <HotelImage
                src={MEDIA.spaHallway}
                alt="Glass-enclosed timber sauna and steam room suite at ናይል ቪው ሆቴል"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-3 aspect-[4/3] lg:aspect-auto overflow-hidden border border-[#102A43]/10 bg-white">
              <HotelImage
                src={MEDIA.spaSauna}
                alt="Warm cedar dry sauna interior with volcanic stone heater"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-3 aspect-[4/3] lg:aspect-auto overflow-hidden border border-[#102A43]/10 bg-white">
              <HotelImage
                src={MEDIA.spaMassageLounge}
                alt="Luxury tan reclining massage chairs in the quiet relaxation lounge"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>

          <div className="bg-white border border-[#102A43]/10 p-8 lg:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
              <h3 className="font-display text-2xl lg:text-3xl text-[#102A43]">
                {language === 'en'
                  ? 'Signature Ethiopian Botanical Treatments'
                  : 'ልዩ የኢትዮጵያ ተፈጥሯዊ ሕክምናዎች'}
              </h3>
              <p className="text-xs text-[#A68650]">
                {language === 'en'
                  ? 'Select a treatment to pre-fill your appointment request below'
                  : 'ከታች ባለው ቅጽ ለመያዝ ሕክምና ይምረጡ'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 border-t border-[#102A43]/10 pt-6">
              {treatments.map((item) => {
                const isSelected = item.id === selectedTreatmentId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedTreatmentId(item.id);
                      setSpaTicket(null);
                      const el = document.getElementById('spa-booking-widget');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`text-left p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#C5A46D] bg-[#F8F6F1]'
                        : 'border-[#102A43]/10 bg-white hover:border-[#C5A46D]/60'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-sm text-[#102A43]">{item.name}</h4>
                      <span className="font-mono text-[11px] text-[#A68650] whitespace-nowrap tabular-nums">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#5F666D] leading-relaxed">{item.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Spa & Wellness Booking Widget */}
          <div
            id="spa-booking-widget"
            className="bg-[#102A43] text-white p-8 lg:p-10 border border-[#C5A46D]/25"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D]">
                  {language === 'en' ? 'Direct Spa Booking' : 'ቀጥተኛ የስፓ ቦኪንግ'}
                </p>
                <h3 className="font-display text-3xl lg:text-4xl font-medium text-white leading-[1.1]">
                  {language === 'en'
                    ? 'Reserve Your Botanical Treatment'
                    : 'የስፓ ሕክምናዎን አሁን ይጠይቁ'}
                </h3>
                <p className="text-sm text-[#F8F6F1]/75 leading-relaxed">
                  {language === 'en'
                    ? 'Requests route directly to our hotel Concierge & Spa Desk. Our team confirms exact therapist availability and pricing prior to your session.'
                    : 'ጥያቄዎ በቀጥታ ወደ ሆቴላችን የስፓ እና ኮንሲየርጅ ክፍል ይደርሳል። ቡድናችን ትክክለኛውን ሰዓት እና ዋጋ ያረጋግጥልዎታል።'}
                </p>
                <div className="pt-3 border-t border-white/15 space-y-1 text-xs text-[#F8F6F1]/80">
                  <div>
                    <span className="text-[#C5A46D]">{language === 'en' ? 'Selected:' : 'የተመረጠ:'}</span>{' '}
                    {selectedTreatment.name} ({selectedTreatment.duration})
                  </div>
                  <div className="tabular-nums">
                    <span className="text-[#C5A46D]">{language === 'en' ? 'Daily Hours:' : 'የሥራ ሰዓት:'}</span>{' '}
                    09:00 – 21:00
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 bg-white text-[#252525] p-6 lg:p-8">
                {spaTicket ? (
                  <div className="py-8 text-center space-y-4">
                    <CheckCircle2 className="h-10 w-10 text-[#C5A46D] mx-auto" strokeWidth={1.5} />
                    <h4 className="font-display text-3xl text-[#102A43]">
                      {language === 'en' ? 'Spa Request Received' : 'የስፓ ጥያቄዎ ደርሷል'}
                    </h4>
                    <p className="font-mono text-sm text-[#A68650] tabular-nums">{spaTicket}</p>
                    <p className="text-sm text-[#5F666D] max-w-md mx-auto leading-relaxed">
                      {language === 'en'
                        ? `Your enquiry for ${selectedTreatment.name} on ${spaDate} at ${spaTime} has been routed to the Spa & Concierge Desk. Appointment confirmation and final charge will be verified by the hotel team.`
                        : `ለ${selectedTreatment.name} (${spaDate} በ${spaTime}) ያቀረቡት ጥያቄ ወደ ስፓ ክፍል ተልኳል። ቡድናችን በቅርቡ ያረጋግጥልዎታል።`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSpaTicket(null);
                        setSpaNotes('');
                      }}
                      className="bg-[#102A43] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                    >
                      {language === 'en' ? 'Book Another Treatment' : 'ሌላ ሕክምና ይጠይቁ'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSpaSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Select Hotel' : 'ሆቴል ይምረጡ'}
                        </span>
                        <select
                          value={spaPropertyId}
                          onChange={(e) => setSpaPropertyId(e.target.value as PropertyId)}
                          className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
                        >
                          {properties.map((p) => (
                            <option key={p.id} value={p.id} disabled={p.status !== 'active'}>
                              {language === 'en' ? p.cityEn : p.cityAm}
                              {p.status === 'coming_soon'
                                ? language === 'en'
                                  ? ' (Coming Soon)'
                                  : ' (በቅርቡ)'
                                : ''}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Botanical Treatment' : 'የስፓ ሕክምና'}
                        </span>
                        <select
                          value={selectedTreatmentId}
                          onChange={(e) => setSelectedTreatmentId(e.target.value)}
                          className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
                        >
                          {treatments.map((tr) => (
                            <option key={tr.id} value={tr.id}>
                              {tr.name} ({tr.duration})
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Preferred Date' : 'ቀን'}
                        </span>
                        <input
                          type="date"
                          required
                          min={todayStr}
                          value={spaDate}
                          onChange={(e) => setSpaDate(e.target.value)}
                          className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm tabular-nums focus:border-[#C5A46D] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Preferred Time' : 'ሰዓት'}
                        </span>
                        <select
                          value={spaTime}
                          onChange={(e) => setSpaTime(e.target.value)}
                          className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm tabular-nums focus:border-[#C5A46D] focus:outline-none"
                        >
                          {['09:00', '11:00', '14:00', '16:00', '18:00', '20:00'].map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Guests' : 'እንግዶች'}
                        </span>
                        <select
                          value={spaGuests}
                          onChange={(e) => setSpaGuests(Number(e.target.value))}
                          className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm tabular-nums focus:border-[#C5A46D] focus:outline-none"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Full Name' : 'ሙሉ ስም'}
                        </span>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder={language === 'en' ? 'Your name' : 'ስምዎ'}
                          className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Email (optional)' : 'ኢሜይል (አማራጭ)'}
                        </span>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#102A43]">
                          {language === 'en' ? 'Room No. (if staying)' : 'ክፍል ቁጥር (ካሉ)'}
                        </span>
                        <input
                          type="text"
                          value={roomNumber}
                          onChange={(e) => setRoomNumber(e.target.value)}
                          placeholder={language === 'en' ? 'e.g. 204' : 'ምሳሌ 204'}
                          className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#102A43]">
                        {language === 'en' ? 'Preferences or Notes' : 'ተጨማሪ ማስታወሻ'}
                      </span>
                      <input
                        type="text"
                        value={spaNotes}
                        onChange={(e) => setSpaNotes(e.target.value)}
                        placeholder={
                          language === 'en'
                            ? 'Allergies, pressure preference, or sauna pairing'
                            : 'አለርጂ ወይም ልዩ ምርጫ ካለዎት ይግለጹ'
                        }
                        className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                      />
                    </label>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-[11px] text-[#5F666D]">
                        {language === 'en'
                          ? 'No prepayment required. Final time & fee confirmed by the Spa Desk.'
                          : 'ቅድመ ክፍያ አያስፈልግም። ትክክለኛው ሰዓትና ክፍያ በስፓ ክፍል ይረጋገጣል።'}
                      </p>
                      <button
                        type="submit"
                        className="bg-[#C5A46D] text-[#102A43] px-7 py-3 text-sm font-semibold hover:bg-[#d4b681] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {language === 'en' ? 'Request Spa Appointment' : 'የስፓ ቀጠሮ ይጠይቁ'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function AboutView({ language }: { language: Language }) {
  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[960px] mx-auto px-6 lg:px-10 space-y-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650]">
          {language === 'en' ? 'About Nile View Hotels' : 'ስለ ናይል ቪው ሆቴሎች'}
        </p>
        <h1 className="font-display text-4xl lg:text-6xl font-medium text-[#102A43] leading-[1.08]">
          {language === 'en'
            ? 'Modern Ethiopian hospitality built on calm design and personal service.'
            : 'በዘመናዊ ዲዛይን እና በላቀ መስተንግዶ የተገነባ የኢትዮጵያ ሆቴል ግሩፕ።'}
        </h1>
        <p className="text-base lg:text-lg text-[#5F666D] leading-relaxed">
          {language === 'en'
            ? 'Nile View Hotels connects three remarkable cities in Ethiopia’s Amhara region—Bahir Dar on Lake Tana, the historic royal capital of Gondar, and the serene highland ridge of Debre Tabor. Each property maintains independent management, room inventory, and culinary craft while sharing one digital reservation and guest-service standard.'
            : 'ናይል ቪው ሆቴሎች በአማራ ክልል የሚገኙ ሦስት ታዋቂ ከተሞችን—ባህር ዳር፣ ጎንደር እና ደብረ ታቦር—በአንድ ዘመናዊ የመስተንግዶ ደረጃ ያገናኛል።'}
        </p>
        <div className="aspect-[16/9] overflow-hidden pt-4">
          <HotelImage src={MEDIA.goldenHorizon} alt="Golden sunset horizon over tranquil waters near Nile View Hotels Bahir Dar" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export function ContactView({ properties, language }: { properties: Property[]; language: Language }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-3">
              {language === 'en' ? 'Contact' : 'ያግኙን'}
            </p>
            <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
              {language === 'en' ? 'Connect with our properties.' : 'ሆቴሎቻችንን ያግኙ።'}
            </h1>
          </div>
          <div className="space-y-6 divide-y divide-[#102A43]/10">
            {properties.map((p) => (
              <div key={p.id} className="pt-5 first:pt-0 space-y-2 text-sm text-[#252525]/85">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl text-[#102A43]">
                    {language === 'en' ? p.nameEn : p.nameAm}
                  </h2>
                  {p.status === 'coming_soon' && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A68650]">
                      {language === 'en' ? 'Coming Soon — Services Not Yet Operational' : 'በቅርቡ የሚከፈት'}
                    </span>
                  )}
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>{language === 'en' ? p.addressEn : p.addressAm}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#C5A46D] shrink-0" />
                  <span className="tabular-nums">{p.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#C5A46D] shrink-0" />
                  <span>{p.email}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#102A43]/10 p-8 h-fit">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="h-10 w-10 text-[#C5A46D] mx-auto" strokeWidth={1.5} />
              <h2 className="font-display text-3xl text-[#102A43]">
                {language === 'en' ? 'Message Sent' : 'መልዕክትዎ ተልኳል'}
              </h2>
              <p className="text-sm text-[#5F666D]">
                {language === 'en'
                  ? 'Thank you for contacting Nile View Hotels. Our desk will reply shortly.'
                  : 'ናይል ቪው ሆቴሎችን ስላገኙ እናመሰግናለን።'}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="bg-[#102A43] text-white px-6 py-2.5 text-xs font-semibold cursor-pointer"
              >
                {language === 'en' ? 'Send Another Message' : 'ሌላ መልዕክት ላክ'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-2xl text-[#102A43]">
                {language === 'en' ? 'General Enquiry' : 'አጠቃላይ መልዕክት'}
              </h2>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">{language === 'en' ? 'Full Name' : 'ሙሉ ስም'}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">{language === 'en' ? 'Email Address' : 'ኢሜይል'}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">{language === 'en' ? 'Message' : 'መልዕክት'}</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="bg-[#102A43] text-white px-7 py-3 text-sm font-semibold hover:bg-[#1E3E5C] cursor-pointer"
              >
                {language === 'en' ? 'Send Message' : 'መልዕክት ላክ'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
