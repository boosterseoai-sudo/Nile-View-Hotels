import { useState } from 'react';
import { ArrowLeft, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import type { Currency, Language, Property, PropertyId, RoomType, SpecialOffer } from '../types/hospitality.ts';
import { formatMoney } from '../lib/format.ts';
import { HotelImage } from './HotelImage.tsx';
import { RoomImageSlider } from './RoomImageSlider.tsx';
import type { BookingPrefill } from './BookingModal.tsx';

interface PropertyPageProps {
  property: Property;
  offers: SpecialOffer[];
  language: Language;
  currency: Currency;
  onBack: () => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  onCustomizeMeeting: (propertyId: PropertyId) => void;
}

export function PropertyPage({
  property,
  offers,
  language,
  currency,
  onBack,
  onOpenBooking,
  onCustomizeMeeting,
}: PropertyPageProps) {
  const [roomTypeFilter, setRoomTypeFilter] = useState<'all' | RoomType>('all');
  const isComingSoon = property.status === 'coming_soon';
  const propertyOffers = offers.filter(
    (o) => o.active && (o.propertyId === 'all' || o.propertyId === property.id)
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${property.coordinates.lat},${property.coordinates.lng}`;
  const visibleRooms =
    roomTypeFilter === 'all'
      ? property.rooms
      : property.rooms.filter((r) => r.roomType === roomTypeFilter);

  return (
    <div className="bg-[#F8F6F1] pt-16 lg:pt-[72px]">
      {/* Hero Banner */}
      <section className="relative h-[56vh] min-h-[420px] flex items-end bg-[#102A43]">
        <HotelImage
          src={property.image}
          alt={language === 'en' ? property.nameEn : property.nameAm}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1E30]/90 via-[#102A43]/40 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 lg:px-10 pb-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-white/80 hover:text-[#C5A46D] mb-4 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {language === 'en' ? 'Back to Collection' : 'ወደ ሁሉም ሆቴሎች ተመለስ'}
          </button>
          <p className="text-xs font-medium tracking-[0.14em] text-[#C5A46D] mb-2">
            {language === 'en' ? property.regionEn : property.regionAm}
            {isComingSoon && (
              <span> · {language === 'en' ? 'Coming Soon' : 'በቅርቡ የሚከፈት'}</span>
            )}
          </p>
          <h1 className="font-display text-4xl lg:text-6xl font-medium text-white">
            {language === 'en' ? property.nameEn : property.nameAm}
          </h1>
          <p className="mt-3 text-base text-[#F8F6F1]/85 max-w-2xl">
            {language === 'en' ? property.taglineEn : property.taglineAm}
          </p>
        </div>
      </section>

      {isComingSoon && (
        <section className="bg-[#EFEBE2] border-b border-[#102A43]/12">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-4 text-sm text-[#102A43]">
            <span className="font-semibold text-[#A68650] uppercase tracking-wider text-xs mr-2">
              {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
            </span>
            {language === 'en'
              ? `${property.nameEn} is currently in pre-opening preparation. Hotel reservations, dining, meeting venues, and digital guest services are not yet operational.`
              : `${property.nameAm} በቅድመ-መክፈቻ ዝግጅት ላይ ይገኛል። የክፍል ምዝገባ፣ የምግብ ቤት እና የስብሰባ አዳራሽ አገልግሎቶች ገና አልተጀመሩም።`}
          </div>
        </section>
      )}

      {/* Overview & Location Split */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display text-3xl text-[#102A43]">
            {language === 'en' ? 'Property Overview' : 'ስለ ሆቴሉ'}
          </h2>
          <p className="text-base text-[#252525]/85 leading-relaxed">
            {language === 'en' ? property.descriptionEn : property.descriptionAm}
          </p>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#102A43]/10">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A68650] mb-3">
                {language === 'en' ? 'Hotel Facilities' : 'የሆቴሉ አገልግሎቶች'}
              </h3>
              <ul className="space-y-2 text-sm text-[#252525]/85">
                {(language === 'en' ? property.facilitiesEn : property.facilitiesAm).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A68650] mb-3">
                {language === 'en' ? 'Nearby Destinations' : 'በአቅራቢያ ያሉ መዳረሻዎች'}
              </h3>
              <ul className="space-y-2 text-sm text-[#252525]/85">
                {(language === 'en' ? property.nearbyAttractionsEn : property.nearbyAttractionsAm).map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact & Map Reference */}
        <aside className="lg:col-span-5 bg-white border border-[#102A43]/10 p-7 space-y-5 h-fit">
          <h3 className="font-display text-2xl text-[#102A43]">
            {language === 'en' ? 'Location & Direct Desk' : 'አድራሻ እና ቀጥተኛ ስልክ'}
          </h3>
          <div className="space-y-3 text-sm text-[#252525]/85">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#C5A46D] shrink-0 mt-1" />
              <span>{language === 'en' ? property.addressEn : property.addressAm}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#C5A46D] shrink-0" />
              <span className="tabular-nums">{property.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#C5A46D] shrink-0" />
              <span>{property.email}</span>
            </div>
          </div>

          <div className="bg-[#102A43] text-white p-5 space-y-2">
            <div className="text-[11px] text-[#C5A46D] font-mono tabular-nums">
              {property.coordinates.lat.toFixed(4)}° N, {property.coordinates.lng.toFixed(4)}° E
            </div>
            <p className="text-xs text-white/75">
              {language === 'en'
                ? 'Interactive Google Maps embed activates when a Maps API key is configured. Use the link below to open exact property coordinates.'
                : 'ትክክለኛውን የሆቴሉን ቦታ በGoogle Maps ለመክፈት ከታች ያለውን ማገናኛ ይጠቀሙ።'}
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A46D] hover:text-white pt-1"
            >
              {language === 'en' ? 'Open in Google Maps' : 'በGoogle Maps ክፈት'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="text-xs text-[#5F666D] flex justify-between pt-2 border-t border-[#102A43]/10 tabular-nums">
            <span>{language === 'en' ? 'Check-in' : 'መግቢያ'}: {property.checkInTime}</span>
            <span>{language === 'en' ? 'Check-out' : 'መውጫ'}: {property.checkOutTime}</span>
            <span>{language === 'en' ? 'Base' : 'መሠረት'}: {property.baseCurrency}</span>
          </div>

          {isComingSoon ? (
            <button
              type="button"
              disabled
              className="w-full bg-[#EFEBE2] text-[#5F666D] py-3 text-sm font-semibold cursor-not-allowed"
            >
              {language === 'en' ? 'Coming Soon — Not Operational' : 'በቅርቡ የሚከፈት — ገና አልተጀመረም'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenBooking({ propertyId: property.id })}
              className="w-full bg-[#102A43] text-white py-3 text-sm font-semibold hover:bg-[#1E3E5C] cursor-pointer"
            >
              {language === 'en' ? `Book ${property.cityEn}` : `${property.cityAm}ን ይያዙ`}
            </button>
          )}
        </aside>
      </section>

      {property.id === 'bahir-dar' && (
        <section className="max-w-[1320px] mx-auto px-6 lg:px-10 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 aspect-[16/9] overflow-hidden border border-[#102A43]/10 bg-white">
              <HotelImage
                src="/assets/aistudio/Bridege_8eb8fca7.webp"
                alt="Newly built Bahir Dar Blue Nile cable-stayed bridge"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto overflow-hidden border border-[#102A43]/10 bg-[#102A43]/5 flex items-center justify-center">
              <HotelImage
                src="/assets/aistudio/exterior_building_nile_view_9f70d6e4.jpg"
                alt="Nile View Hotel Bahir Dar exterior facade"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#5F666D] tracking-wide">
            {language === 'en'
              ? 'Featured Landmark — Bahir Dar’s newly built cable-stayed Blue Nile Bridge, minutes from Nile View Hotels.'
              : 'ታዋቂ ምልክት — ከናይል ቪው ሆቴል ጥቂት ደቂቃዎች ርቀት ላይ የሚገኘው አዲሱ የባህር ዳር የዓባይ ድልድይ።'}
          </p>
        </section>
      )}

      {/* Independent Room Inventory */}
      <section className="bg-white border-y border-[#102A43]/8 py-16">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-2">
                {language === 'en' ? 'Independent Inventory' : 'የተለየ የክፍል ክምችት'}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl text-[#102A43]">
                {language === 'en' ? 'Rooms & Suites' : 'ክፍሎች እና ስዊቶች'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEBE2] w-fit">
              {(
                [
                  { id: 'all', labelEn: 'All Room Types', labelAm: 'ሁሉም ክፍሎች' },
                  { id: 'single', labelEn: 'Single Room', labelAm: 'ሲንግል ክፍል' },
                  { id: 'king', labelEn: 'King Room', labelAm: 'ኪንግ ክፍል' },
                  { id: 'twin', labelEn: 'Twin Room', labelAm: 'ትዊን ክፍል' },
                  { id: 'queen', labelEn: 'Queen Room', labelAm: 'ኩዊን ክፍል' },
                  { id: 'suite', labelEn: 'Suite Room', labelAm: 'ስዊት ክፍል' },
                ] as const
              ).map((rt) => (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => setRoomTypeFilter(rt.id)}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    roomTypeFilter === rt.id
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#5F666D] hover:text-[#102A43]'
                  }`}
                >
                  {language === 'en' ? rt.labelEn : rt.labelAm}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {visibleRooms.map((room) => (
              <div
                key={room.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-[#102A43]/10 bg-[#F8F6F1]/50 items-stretch"
              >
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[290px] overflow-hidden">
                  <RoomImageSlider
                    images={room.images && room.images.length > 0 ? room.images : [room.image]}
                    alt={language === 'en' ? room.nameEn : room.nameAm}
                  />
                </div>
                <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl lg:text-3xl text-[#102A43]">
                          {language === 'en' ? room.nameEn : room.nameAm}
                        </h3>
                        <p className="text-xs text-[#5F666D] mt-1 tabular-nums">
                          {room.sizeSqm} m² · {language === 'en' ? room.bedTypeEn : room.bedTypeAm} ·{' '}
                          {language === 'en'
                            ? `${room.maxAdults} adults, ${room.maxChildren} children`
                            : `${room.maxAdults} አዋቂ፣ ${room.maxChildren} ሕፃን`}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-lg font-semibold text-[#102A43] tabular-nums">
                          {formatMoney(room.rackRateEtb, room.rackRateUsd, currency)}
                        </div>
                        <div className="text-[11px] text-[#5F666D]">
                          {language === 'en' ? 'published rack rate / night' : 'መደበኛ ዋጋ / በሌሊት'}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-[#252525]/85 leading-relaxed">
                      {language === 'en' ? room.descriptionEn : room.descriptionAm}
                    </p>
                    <p className="mt-4 text-xs text-[#5F666D]">
                      {(language === 'en' ? room.amenitiesEn : room.amenitiesAm).join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#102A43]/10 flex items-center justify-end">
                    {isComingSoon ? (
                      <button
                        type="button"
                        disabled
                        className="bg-[#EFEBE2] text-[#5F666D] px-6 py-2.5 text-xs font-semibold cursor-not-allowed"
                      >
                        {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenBooking({ propertyId: property.id, roomId: room.id, roomType: room.roomType })}
                        className="bg-[#102A43] text-white px-6 py-2.5 text-xs font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                      >
                        {language === 'en' ? 'Enquire for This Room' : 'ለዚህ ክፍል ይጠይቁ'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining & Meeting Spaces */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-3xl text-[#102A43] mb-6">
            {language === 'en' ? 'Dining' : 'ምግብ እና መጠጥ'}
          </h2>
          <div className="divide-y divide-[#102A43]/10 border-y border-[#102A43]/10">
            {property.dining.map((d) => (
              <div key={d.nameEn} className="py-5 space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl text-[#102A43]">
                    {language === 'en' ? d.nameEn : d.nameAm}
                  </h3>
                  <span className="font-mono text-xs text-[#5F666D] tabular-nums">{d.hours}</span>
                </div>
                <div className="text-xs text-[#A68650]">
                  {language === 'en' ? d.cuisineEn : d.cuisineAm}
                </div>
                <p className="text-sm text-[#5F666D] leading-relaxed">
                  {language === 'en' ? d.descriptionEn : d.descriptionAm}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl text-[#102A43] mb-6">
            {language === 'en' ? 'Meetings & Events' : 'ስብሰባ እና ዝግጅቶች'}
          </h2>
          <div className="overflow-x-auto border-y border-[#102A43]/10">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-[#5F666D] border-b border-[#102A43]/10">
                  <th className="py-3 pr-4 font-medium">{language === 'en' ? 'Venue' : 'አዳራሽ'}</th>
                  <th className="py-3 px-2 font-medium text-right">{language === 'en' ? 'Area' : 'ስፋት'}</th>
                  <th className="py-3 px-2 font-medium text-right">{language === 'en' ? 'Theater' : 'ቲያትር'}</th>
                  <th className="py-3 pl-2 font-medium text-right">{language === 'en' ? 'Boardroom' : 'ቦርድ'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102A43]/10">
                {property.meetingSpaces.map((m) => (
                  <tr key={m.nameEn}>
                    <td className="py-4 pr-4 font-medium text-[#102A43]">
                      {language === 'en' ? m.nameEn : m.nameAm}
                    </td>
                    <td className="py-4 px-2 text-right font-mono text-xs tabular-nums">{m.areaSqm} m²</td>
                    <td className="py-4 px-2 text-right font-mono text-xs tabular-nums">{m.capacityTheater}</td>
                    <td className="py-4 pl-2 text-right font-mono text-xs tabular-nums">{m.capacityBoardroom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5">
            {isComingSoon ? (
              <button
                type="button"
                disabled
                className="bg-[#EFEBE2] text-[#5F666D] px-5 py-2.5 text-xs font-semibold cursor-not-allowed"
              >
                {language === 'en'
                  ? `${property.cityEn} Venues Coming Soon`
                  : `የ${property.cityAm} አዳራሾች በቅርቡ`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCustomizeMeeting(property.id)}
                className="bg-[#102A43] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#1E3E5C] transition-colors cursor-pointer"
              >
                {language === 'en'
                  ? `Customize a Meeting Hall in ${property.cityEn}`
                  : `በ${property.cityAm} የስብሰባ አዳራሽ ያዘጋጁ`}
              </button>
            )}
          </div>

          {propertyOffers.length > 0 && (
            <div className="mt-8 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#A68650]">
                {language === 'en' ? 'Applicable Property Offers' : 'ለዚህ ሆቴል የሚሠሩ ቅናሾች'}
              </h3>
              {propertyOffers.map((o) => (
                <div key={o.id} className="flex items-center justify-between border-b border-[#102A43]/10 pb-3 text-sm">
                  <div>
                    <div className="font-medium text-[#102A43]">
                      {language === 'en' ? o.titleEn : o.titleAm}
                    </div>
                    <div className="text-xs text-[#5F666D] font-mono">
                      {o.code} · -{o.discountPercent}%
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ propertyId: property.id, promoCode: o.code })}
                    className="text-xs font-semibold text-[#A68650] hover:text-[#102A43] cursor-pointer"
                  >
                    {language === 'en' ? 'Use Code' : 'ተጠቀም'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
