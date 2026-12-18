import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react';
import type { AppView, Currency, Language, Property, PropertyId, RoomType, SpecialOffer } from '../types/hospitality.ts';
import { MEDIA } from '../data/hotelsData.ts';
import { UI_COPY } from '../data/translations.ts';
import { formatMoney, getDefaultDates } from '../lib/format.ts';
import { HotelImage } from './HotelImage.tsx';
import type { BookingPrefill } from './BookingModal.tsx';

interface HeroSlide {
  src: string;
  alt: string;
  captionEn: string;
  captionAm: string;
  fullView?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/exterior_7312d91e.webp',
    alt: 'Nile View Hotel evening entrance with glass canopy and red carpet',
    captionEn: 'Nile View Hotel — Evening Welcome',
    captionAm: 'ናይል ቪው ሆቴል — የምሽት መቀበያ',
  },
  {
    src: '/assets/aistudio/Bridege_8eb8fca7.webp',
    alt: 'Newly built cable-stayed bridge crossing the Blue Nile in Bahir Dar',
    captionEn: 'Bahir Dar — New Blue Nile Cable-Stayed Bridge',
    captionAm: 'ባህር ዳር — አዲሱ የዓባይ ድልድይ',
  },
  {
    src: '/assets/aistudio/Nile_View_Hotel_Reception_Lobby_6a7f3a75.webp',
    alt: 'Nile View Hotel reception lobby with international clocks',
    captionEn: '24-Hour Reception & Welcome Lobby',
    captionAm: '24 ሰዓት የእንግዳ መቀበያ ሎቢ',
  },
  {
    src: '/assets/aistudio/Radiant_Atrium_Welcome_Chandelier_0cd6f133.webp',
    alt: 'Radiant atrium chandelier welcome view',
    captionEn: 'Grand Atrium & Chandelier',
    captionAm: 'ታላቅ አትሪየም እና ቻንደሊየር',
  },
  {
    src: '/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp',
    alt: 'Bright modern king hotel room with seating and desk',
    captionEn: 'Executive King Guest Room',
    captionAm: 'ኤግዚኪዩቲቭ ኪንግ ክፍል',
  },
  {
    src: '/assets/aistudio/Twin_rooms_in_bahir_Dar_cb51543a.webp',
    alt: 'Twin rooms in Bahir Dar',
    captionEn: 'Twin Room — Bahir Dar',
    captionAm: 'ትዊን ክፍል — ባህር ዳር',
  },
  {
    src: '/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp',
    alt: 'Bright modern suite prepared for celebration and romance stays',
    captionEn: 'Celebration & Romance Suite Setup',
    captionAm: 'የክብረ በዓል እና ልዩ ቆይታ ክፍል',
  },
  {
    src: '/assets/aistudio/Dining_Hall_320260b4.webp',
    alt: 'Nile View Hotel dining hall with table settings',
    captionEn: 'Main Dining Hall & Banquet Seating',
    captionAm: 'ዋናው የምግብ አዳራሽ',
  },
  {
    src: '/assets/aistudio/Elegant_Illuminated_Modern_Bar_fcf48b76.webp',
    alt: 'Modern hotel bar',
    captionEn: 'Bar',
    captionAm: 'ባር',
  },
  {
    src: '/assets/aistudio/Golden_Horizon_Over_Tranquil_Waters_4d70a44d.webp',
    alt: 'Golden sunset over tranquil waters and lush greenery in Bahir Dar',
    captionEn: 'Golden Sunset',
    captionAm: 'ወርቃማ የፀሐይ መጥለቂያ',
  },
  {
    src: '/assets/aistudio/View_2779de33.jpg',
    alt: 'Panoramic rooftop view over Bahir Dar monument, jacaranda trees, river, and distant hills',
    captionEn: 'Panoramic Rooftop View — Bahir Dar',
    captionAm: 'የባህር ዳር ከፍታ እይታ',
  },
  {
    src: '/assets/aistudio/Elegant_Marble_Elevator_Lobby_and_Hallway_7364e495.webp',
    alt: 'Elegant marble elevator lobby and warm hotel hallway',
    captionEn: 'Marble Elevator Lobby & Suites Floor',
    captionAm: 'የእብነበረድ ሊፍት ሎቢ እና መተላለፊያ',
  },
  {
    src: '/assets/aistudio/Luxury_Tan_Massage_Chairs_in_Modern_Lounge_1d31844e.webp',
    alt: 'Luxury tan reclining massage chairs in the Spa & Wellness lounge',
    captionEn: 'Spa & Wellness — Relaxation Lounge',
    captionAm: 'ስፓ እና ደህንነት — የማሳጅ ላውንጅ',
  },
];

interface HomePageProps {
  properties: Property[];
  offers: SpecialOffer[];
  language: Language;
  currency: Currency;
  onCurrencyChange: (cur: Currency) => void;
  onExploreProperty: (id: PropertyId) => void;
  onOpenBooking: (prefill?: BookingPrefill) => void;
  onNavigate: (view: AppView) => void;
}

export function HomePage({
  properties,
  offers,
  language,
  currency,
  onCurrencyChange,
  onExploreProperty,
  onOpenBooking,
  onNavigate,
}: HomePageProps) {
  const t = UI_COPY[language];
  const defaults = getDefaultDates();

  const [propertyId, setPropertyId] = useState<PropertyId>('bahir-dar');
  const [roomType, setRoomType] = useState<'all' | RoomType>('all');
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleBookingSearch = (e: FormEvent) => {
    e.preventDefault();
    onOpenBooking({
      propertyId,
      roomType: roomType === 'all' ? undefined : roomType,
      checkIn,
      checkOut,
      adults,
      children,
      roomsCount,
    });
  };

  const experiences =
    language === 'en'
      ? [
          {
            title: 'Elegant Accommodation',
            desc: 'Quiet, warmly finished king rooms, twin accommodations, and suites crafted for restful nights.',
            image: '/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp',
            view: 'rooms' as AppView,
          },
          {
            title: 'Exceptional Dining',
            desc: 'Thoughtfully set dining halls and evening lounges celebrating Ethiopian hospitality and international fare.',
            image: '/assets/aistudio/Dining_Hall_320260b4.webp',
            view: 'dining' as AppView,
          },
          {
            title: 'Bar',
            desc: 'Modern bar spaces designed for relaxed conversation after meetings or lakeside excursions.',
            image: '/assets/aistudio/Elegant_Illuminated_Modern_Bar_fcf48b76.webp',
            view: 'dining' as AppView,
          },
          {
            title: 'Events & Celebrations',
            desc: 'Grand banquet halls, floral wedding arches, and tailored setups for milestone celebrations.',
            image: MEDIA.banquetHall,
            view: 'meetings' as AppView,
          },
          {
            title: 'Meetings & Conferences',
            desc: '6 halls in Bahir Dar (500+ to 30 syndicate rooms) and 3 in Gondar (200 to 40) for summits and retreats.',
            image: MEDIA.conferenceRoom,
            view: 'meetings' as AppView,
          },
          {
            title: 'Meeting Hall',
            desc: 'Modern U-shaped executive boardrooms and syndicate meeting halls equipped with smart displays and high-speed Wi-Fi.',
            image: MEDIA.meetingHall,
            view: 'meetings' as AppView,
          },
        ]
      : [
          {
            title: 'ምቹ እና ውብ መኝታዎች',
            desc: 'ለእረፍት እና ለሥራ የተዘጋጁ ኪንግ፣ ትዊን እና ስዊት ክፍሎች።',
            image: '/assets/aistudio/Bright_Modern_Hotel_Room_with_Purple_Accents_916eb399.webp',
            view: 'rooms' as AppView,
          },
          {
            title: 'ልዩ የምግብ አገልግሎት',
            desc: 'የኢትዮጵያን እና ዓለም አቀፍ ምግቦችን የሚያቀርቡ ሰፊ የምግብ አዳራሾች።',
            image: '/assets/aistudio/Dining_Hall_320260b4.webp',
            view: 'dining' as AppView,
          },
          {
            title: 'ባር',
            desc: 'ከስብሰባ ወይም ከጉዞ በኋላ ለመዝናናት ምቹ የሆነ ዘመናዊ ባር።',
            image: '/assets/aistudio/Elegant_Illuminated_Modern_Bar_fcf48b76.webp',
            view: 'dining' as AppView,
          },
          {
            title: 'ዝግጅቶች እና ክብረ በዓላት',
            desc: 'ለሠርግ፣ ለምረቃ እና ለታላላቅ ዝግጅቶች የተዘጋጁ ሰፊ የባንኬት አዳራሾች።',
            image: MEDIA.banquetHall,
            view: 'meetings' as AppView,
          },
          {
            title: 'ስብሰባ እና ኮንፈረንስ',
            desc: 'በባህር ዳር 6 አዳራሾች (500+ እስከ 30 ሰው) እና በጎንደር 3 አዳራሾች (200 እስከ 40 ሰው)።',
            image: MEDIA.conferenceRoom,
            view: 'meetings' as AppView,
          },
          {
            title: 'የስብሰባ አዳራሽ',
            desc: 'በዘመናዊ ስማርት ስክሪን እና ፈጣን ዋይ-ፋይ የተሟሉ የU-ቅርጽ እና ሲንዲኬት የስብሰባ አዳራሾች።',
            image: MEDIA.meetingHall,
            view: 'meetings' as AppView,
          },
        ];

  const trustPoints =
    language === 'en'
      ? [
          {
            icon: MapPin,
            title: 'Three Convenient Destinations',
            desc: 'Unified hospitality across Bahir Dar, Gondar, and Debre Tabor.',
          },
          {
            icon: HeartHandshake,
            title: 'Exceptional Ethiopian Hospitality',
            desc: 'Warm, attentive service delivered by dedicated local teams.',
          },
          {
            icon: BedDouble,
            title: 'Comfortable Accommodation',
            desc: 'Thoughtfully appointed rooms and suites maintained to high standards.',
          },
          {
            icon: Building2,
            title: 'Professional Meeting Facilities',
            desc: 'Adaptable ballrooms and boardrooms for conferences and retreats.',
          },
          {
            icon: UtensilsCrossed,
            title: 'Quality Dining Experiences',
            desc: 'Fresh regional menus alongside international dishes and coffee service.',
          },
          {
            icon: Compass,
            title: 'Personalized Guest Service',
            desc: 'Digital requests routed straight to the right hotel department.',
          },
          {
            icon: CalendarCheck,
            title: 'Convenient Direct Reservations',
            desc: 'Transparent rack rates and direct desk assistance with zero markups.',
          },
        ]
      : [
          {
            icon: MapPin,
            title: 'ሦስት ምቹ መዳረሻዎች',
            desc: 'በባህር ዳር፣ ጎንደር እና ደብረ ታቦር አንድ የላቀ ደረጃ።',
          },
          {
            icon: HeartHandshake,
            title: 'ልዩ የኢትዮጵያ መስተንግዶ',
            desc: 'ሞቅ ያለ እና ትኩረት የሚሰጥ የአካባቢ ቡድን አገልግሎት።',
          },
          {
            icon: BedDouble,
            title: 'ምቹ የመኝታ ክፍሎች',
            desc: 'በከፍተኛ ጥራት የተዘጋጁ ክፍሎች እና ስዊቶች።',
          },
          {
            icon: Building2,
            title: 'ዘመናዊ የስብሰባ አዳራሾች',
            desc: 'ለኮንፈረንስ እና ለቡድን ዝግጅቶች የተሟሉ ስፍራዎች።',
          },
          {
            icon: UtensilsCrossed,
            title: 'ጥራት ያለው ምግብ',
            desc: 'ትኩስ ባህላዊ እና ዓለም አቀፍ ምግቦች ከቡና ሥነ-ሥርዓት ጋር።',
          },
          {
            icon: Compass,
            title: 'የግል እንግዳ አገልግሎት',
            desc: 'ጥያቄዎች በቀጥታ ወደሚመለከተው የሆቴል ክፍል ይደርሳሉ።',
          },
          {
            icon: CalendarCheck,
            title: 'ቀላል ቀጥተኛ ምዝገባ',
            desc: 'ግልጽ ተመኖች እና ቀጥተኛ የሪሴፕሽን ድጋፍ።',
          },
        ];

  return (
    <div className="bg-[#F8F6F1]">
      {/* 1. Cinematic Full-Width Hero Slideshow */}
      <section
        className="relative min-h-[80vh] lg:min-h-[86vh] flex items-end bg-transparent overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Nile View Hotels front page gallery"
      >
        {HERO_SLIDES.map((slide, index) => {
          const prevIdx = (activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
          const nextIdx = (activeSlide + 1) % HERO_SLIDES.length;
          const shouldRenderImage = index === activeSlide || index === prevIdx || index === nextIdx;
          return (
            <div
              key={`${slide.src}-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out overflow-hidden ${
                slide.fullView ? 'bg-[#102A43]' : ''
              } ${index === activeSlide ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'}`}
              aria-hidden={index !== activeSlide}
            >
              {shouldRenderImage && (
                <HotelImage
                  key={index === activeSlide ? `active-${slide.src}-${index}` : `${slide.src}-${index}`}
                  src={slide.src}
                  alt={slide.alt}
                  loading={index === activeSlide ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 && activeSlide === 0 ? 'high' : 'auto'}
                  className={`w-full h-full object-center ${
                    slide.fullView
                      ? 'object-contain'
                      : `object-cover ${index === activeSlide ? 'animate-ken-burns' : ''}`
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Minimal Edge Scrim for Subtle Navigation Legibility */}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-b from-black/22 via-transparent to-black/20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={goPrevSlide}
          aria-label="Previous slide"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 border border-white/30 bg-[#0B1E30]/30 backdrop-blur-[2px] text-white hover:bg-[#102A43]/85 hover:border-[#C5A46D] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNextSlide}
          aria-label="Next slide"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 border border-white/30 bg-[#0B1E30]/30 backdrop-blur-[2px] text-white hover:bg-[#102A43]/85 hover:border-[#C5A46D] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Minimalist Unobtrusive Slide Message & Live Progress Controls at Bottom Edge */}
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 lg:px-10 pb-14 lg:pb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <div
              key={activeSlide}
              className="inline-flex items-center gap-2.5 animate-fade-up"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A46D] shadow-sm" aria-hidden="true" />
              <p className="font-display text-lg lg:text-2xl font-medium text-white tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                {language === 'en'
                  ? HERO_SLIDES[activeSlide].captionEn
                  : HERO_SLIDES[activeSlide].captionAm}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-white/90 tabular-nums drop-shadow">
                {String(activeSlide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select hero slide">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={`tab-${slide.src}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`Show slide ${idx + 1}: ${slide.captionEn}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`relative h-[3px] overflow-hidden transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? 'w-10 bg-white/35'
                        : 'w-3 bg-white/40 hover:bg-white/75'
                    }`}
                  >
                    {idx === activeSlide && !paused && (
                      <span
                        key={`prog-${activeSlide}`}
                        className="absolute inset-0 bg-[#C5A46D] animate-slide-progress"
                      />
                    )}
                    {idx === activeSlide && paused && (
                      <span className="absolute inset-0 bg-[#C5A46D]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex sm:hidden items-center gap-1">
              <button
                type="button"
                onClick={goPrevSlide}
                aria-label="Previous slide"
                className="p-1.5 border border-white/40 bg-black/25 text-white cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={goNextSlide}
                aria-label="Next slide"
                className="p-1.5 border border-white/40 bg-black/25 text-white cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('booking-bar');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              aria-label="Scroll to booking search"
              className="hidden lg:inline-flex items-center justify-center w-9 h-9 border border-white/35 bg-black/20 text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer animate-scroll-cue"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Luxury Booking Experience Strip */}
      <section id="booking-bar" className="relative z-20 max-w-[1320px] mx-auto px-6 lg:px-10 -mt-10 lg:-mt-12">
        <form
          onSubmit={handleBookingSearch}
          className="bg-[#FFFFFF] border border-[#102A43]/12 shadow-xl p-5 lg:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            <label className="lg:col-span-2 block space-y-1.5">
              <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                {t.booking.selectHotel}
              </span>
              <select
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value as PropertyId)}
                className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm font-medium text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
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

            <label className="lg:col-span-2 block space-y-1.5">
              <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                {language === 'en' ? 'Room Type' : 'የክፍል ዓይነት'}
              </span>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as 'all' | RoomType)}
                className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm font-medium text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
              >
                <option value="all">{language === 'en' ? 'All Room Types' : 'ሁሉም ክፍሎች'}</option>
                <option value="single">{language === 'en' ? 'Single Room' : 'ሲንግል ክፍል'}</option>
                <option value="king">{language === 'en' ? 'King Room' : 'ኪንግ ክፍል'}</option>
                <option value="twin">{language === 'en' ? 'Twin Room' : 'ትዊን ክፍል'}</option>
                <option value="queen">{language === 'en' ? 'Queen Room' : 'ኩዊን ክፍል'}</option>
                <option value="suite">{language === 'en' ? 'Suite Room' : 'ስዊት ክፍል'}</option>
              </select>
            </label>

            <label className="lg:col-span-2 block space-y-1.5">
              <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                {t.booking.checkIn}
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm text-[#102A43] tabular-nums focus:border-[#C5A46D] focus:outline-none"
              />
            </label>

            <label className="lg:col-span-2 block space-y-1.5">
              <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                {t.booking.checkOut}
              </span>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm text-[#102A43] tabular-nums focus:border-[#C5A46D] focus:outline-none"
              />
            </label>

            <div className="lg:col-span-2 grid grid-cols-3 gap-2">
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                  {t.booking.adults}
                </span>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                  {t.booking.children}
                </span>
                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold text-[#5F666D] tracking-wide">
                  {t.booking.rooms}
                </span>
                <select
                  value={roomsCount}
                  onChange={(e) => setRoomsCount(Number(e.target.value))}
                  className="w-full border-b border-[#102A43]/25 bg-transparent py-2.5 text-sm text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full bg-[#102A43] text-white py-3 px-4 text-sm font-semibold hover:bg-[#1E3E5C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.booking.search}
              </button>
            </div>
          </div>
          <p className="font-handwriting text-xl sm:text-[23px] font-semibold text-[#F59000] text-center leading-snug mt-3 pt-2.5 border-t border-[#102A43]/8 animate-logo-blink">
            {t.booking.pmsNote}
          </p>
        </form>
      </section>

      {/* 3. Introducing Nile View Hotels — Editorial Asymmetric Spread */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-10 pt-8 pb-10 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A68650]">
              {language === 'en' ? 'Introducing Nile View Hotels' : 'ስለ ናይል ቪው ሆቴሎች'}
            </p>
            <h1 className="font-display text-3xl lg:text-[44px] leading-[1.08] font-medium text-[#102A43]">
              {language === 'en'
                ? 'More Than a Stay. An Experience to Remember.'
                : 'ከቆይታ በላይ። የማይረሳ ልምድ።'}
            </h1>
            <p className="text-base text-[#5F666D] leading-relaxed">
              {language === 'en'
                ? 'At Nile View Hotels, we bring together exceptional hospitality, thoughtful comfort, and the distinctive character of Ethiopia. Across three destinations, we create memorable experiences for business and leisure travelers.'
                : 'በናይል ቪው ሆቴሎች ልዩ መስተንግዶን፣ ምቾትን እና የኢትዮጵያን ባህላዊ ውበት አጣምረን እናቀርባለን። በሦስት መዳረሻዎች ለቢዝነስ እና ለመዝናኛ ተጓዦች የማይረሳ ቆይታ እንፈጥራለን።'}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] border-b border-[#C5A46D] pb-1.5 hover:text-[#A68650] transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Explore Our Story' : 'ታሪካችንን ይመልከቱ'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 aspect-[4/3] overflow-hidden border border-[#102A43]/10 bg-[#102A43]/5 flex items-center justify-center">
              <HotelImage
                src="/assets/aistudio/exterior_building_nile_view_9f70d6e4.jpg"
                alt="Nile View Hotel main building exterior view"
                className="w-full h-full object-contain hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="col-span-5 aspect-[3/4] overflow-hidden border border-[#102A43]/10 bg-white">
              <HotelImage
                src="/assets/aistudio/Radiant_Atrium_Welcome_Chandelier_0cd6f133.webp"
                alt="Nile View Hotel atrium chandelier"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Hospitality Experiences — Visual Editorial Grid */}
      <section className="bg-white border-y border-[#102A43]/8 py-12 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#102A43]/12 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-2.5">
                <span className="h-[1px] w-8 bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A68650]">
                  {t.sections.expEyebrow}
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-[-0.015em] font-medium text-[#102A43]">
                {t.sections.expTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experiences')}
              className="inline-flex items-center gap-2 self-start md:self-end shrink-0 border-b border-[#C5A46D] pb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#102A43] hover:text-[#A68650] transition-colors cursor-pointer"
            >
              {language === 'en' ? 'Explore Experiences' : 'ልምዶችን ይመልከቱ'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {experiences.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.view)}
                className="text-left group flex flex-col border-b border-[#102A43]/12 pb-5 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#102A43]/5 mb-4">
                  <HotelImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#102A43] group-hover:text-[#A68650] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#5F666D] leading-relaxed">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Three Destinations */}
      <section id="our-hotels" className="max-w-[1320px] mx-auto px-6 lg:px-10 py-12 lg:py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A68650] mb-2.5">
              {t.sections.hotelsEyebrow}
            </p>
            <h2 className="font-display text-3xl lg:text-[44px] leading-[1.12] font-medium text-[#102A43]">
              {t.sections.hotelsTitle}
            </h2>
            <p className="mt-4 text-base text-[#5F666D] leading-relaxed">
              {t.sections.hotelsDesc}
            </p>
          </div>
          <div className="inline-flex items-center border border-[#102A43]/15 bg-white p-1 font-mono text-xs shrink-0 self-start md:self-end">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {properties.map((property) => {
            const minEtb = Math.min(...property.rooms.map((r) => r.rackRateEtb));
            const minUsd = Math.min(...property.rooms.map((r) => r.rackRateUsd));
            const cardImage =
              property.id === 'bahir-dar'
                ? MEDIA.bahirDarBridge
                : property.image;
            const isComingSoon = property.status === 'coming_soon';
            return (
              <article
                key={property.id}
                className="bg-white border border-[#102A43]/10 flex flex-col h-full group hover:border-[#C5A46D]/80 hover:-translate-y-1 hover:shadow-lg transition-all duration-500"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#102A43]/5">
                  <HotelImage
                    src={cardImage}
                    alt={language === 'en' ? property.nameEn : property.nameAm}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      isComingSoon ? 'opacity-85' : ''
                    }`}
                  />
                </div>
                <div className="p-6 lg:p-7 flex flex-col flex-1">
                  <div className="text-xs text-[#A68650] tracking-wide mb-2">
                    {language === 'en' ? property.regionEn : property.regionAm}
                    {isComingSoon && (
                      <span> · {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}</span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#102A43]">
                    {language === 'en' ? property.nameEn : property.nameAm}
                  </h3>
                  <p className="mt-3 text-sm text-[#252525]/80 leading-relaxed">
                    {language === 'en' ? property.taglineEn : property.taglineAm}
                  </p>
                  <div className="mt-4 text-xs text-[#5F666D] leading-relaxed">
                    {(language === 'en' ? property.facilitiesEn : property.facilitiesAm)
                      .slice(0, 4)
                      .join(' · ')}
                  </div>

                  <div className="mt-auto pt-6 border-t border-[#102A43]/10 flex items-center justify-between gap-4">
                    <div>
                      {isComingSoon ? (
                        <>
                          <span className="block text-[11px] text-[#5F666D]">
                            {language === 'en' ? 'Service Status' : 'ሁኔታ'}
                          </span>
                          <span className="text-xs font-semibold text-[#A68650]">
                            {language === 'en' ? 'Coming Soon' : 'በቅርቡ የሚከፈት'}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="block text-[11px] text-[#5F666D]">
                            {language === 'en' ? 'From (rack)' : 'ከ (መደበኛ)'}
                          </span>
                          <span className="font-mono text-sm font-semibold text-[#102A43] tabular-nums">
                            {formatMoney(minEtb, minUsd, currency)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onExploreProperty(property.id)}
                        className="text-xs font-semibold text-[#102A43] hover:text-[#A68650] cursor-pointer whitespace-nowrap"
                      >
                        {t.sections.exploreHotel}
                      </button>
                      {isComingSoon ? (
                        <button
                          type="button"
                          disabled
                          className="bg-[#EFEBE2] text-[#5F666D] px-4 py-2 text-xs font-semibold cursor-not-allowed whitespace-nowrap"
                        >
                          {language === 'en' ? 'Coming Soon' : 'በቅርቡ'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenBooking({ propertyId: property.id })}
                          className="bg-[#102A43] text-white px-4 py-2 text-xs font-semibold hover:bg-[#1E3E5C] cursor-pointer whitespace-nowrap"
                        >
                          {t.sections.bookHotel}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. Special Offers */}
      <section className="bg-white border-y border-[#102A43]/8 py-12 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A68650] mb-2.5">
              {t.sections.offersEyebrow}
            </p>
            <h2 className="font-display text-3xl lg:text-[42px] leading-[1.12] font-medium text-[#102A43]">
              {t.sections.offersTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('offers')}
            className="text-sm font-semibold text-[#102A43] hover:text-[#A68650] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            {language === 'en' ? 'View All Offers' : 'ሁሉንም ቅናሾች ይመልከቱ'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers
            .filter((o) => o.active)
            .map((offer) => (
              <div
                key={offer.id}
                className="bg-white border border-[#102A43]/10 p-6 flex flex-col justify-between hover:border-[#C5A46D] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A68650] mb-3 font-mono">
                    <span>{offer.code}</span>
                    <span className="tabular-nums">-{offer.discountPercent}%</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#102A43]">
                    {language === 'en' ? offer.titleEn : offer.titleAm}
                  </h3>
                  <p className="mt-3 text-sm text-[#5F666D] leading-relaxed">
                    {language === 'en' ? offer.subtitleEn : offer.subtitleAm}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#102A43]/10 flex items-center justify-between">
                  <span className="text-[11px] text-[#5F666D] tabular-nums">
                    {offer.validThrough}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        propertyId: offer.propertyId === 'all' ? 'bahir-dar' : offer.propertyId,
                        promoCode: offer.code,
                      })
                    }
                    className="text-xs font-semibold text-[#102A43] hover:text-[#A68650] cursor-pointer"
                  >
                    {language === 'en' ? 'Apply Code' : 'ኮዱን ይጠቀሙ'}
                  </button>
                </div>
              </div>
            ))}
        </div>
        </div>
      </section>

      {/* 7. Why Choose Nile View Hotels? */}
      <section className="bg-[#F8F6F1] py-12 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-8 lg:mb-10 space-y-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A68650]">
              {t.sections.directEyebrow}
            </p>
            <h2 className="font-display text-3xl lg:text-[42px] leading-[1.12] font-medium text-[#102A43]">
              {t.sections.directTitle}
            </h2>
            <p className="text-base text-[#5F666D] leading-relaxed">
              {t.sections.directDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="space-y-2.5 border-t border-[#102A43]/10 pt-5">
                  <Icon className="h-5 w-5 text-[#C5A46D]" strokeWidth={1.5} />
                  <h3 className="font-sans text-sm font-semibold text-[#102A43]">{point.title}</h3>
                  <p className="text-sm text-[#5F666D] leading-relaxed">{point.desc}</p>
                </div>
              );
            })}
            <div className="flex items-end border-t border-[#C5A46D]/50 pt-5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="w-full bg-[#102A43] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#1E3E5C] transition-colors cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
