import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, RotateCcw } from 'lucide-react';
import type {
  Currency,
  GuestServiceRequest,
  Language,
  MeetingSpace,
  Property,
  PropertyId,
} from '../types/hospitality.ts';
import type { BookingPrefill } from './BookingModal.tsx';
import { formatMoney, generateCode } from '../lib/format.ts';

export type SeatingLayout = 'theater' | 'u_shape' | 'boardroom' | 'classroom' | 'banquet';
export type EventPurpose = 'conference' | 'board' | 'workshop' | 'wedding' | 'gala';
export type EventDuration = 'half_day' | 'full_day' | 'multi_day';

interface MeetingHallCustomizerProps {
  properties: Property[];
  language: Language;
  currency: Currency;
  initialPropertyId?: PropertyId;
  preferredHallName?: string;
  onSubmitMeetingRequest: (req: GuestServiceRequest) => void;
  onOpenBooking?: (prefill?: BookingPrefill) => void;
}

interface AddonOption {
  id: string;
  group: 'av' | 'catering' | 'staging';
  labelEn: string;
  labelAm: string;
  pricingMode: 'flat_per_day' | 'per_guest_per_day';
  rateEtb: number;
  rateUsd: number;
}

const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'led-stage-screen',
    group: 'av',
    labelEn: 'LED Stage Wall & Dual Projectors',
    labelAm: 'LED ስክሪን እና ድርብ ፕሮጀክተር',
    pricingMode: 'flat_per_day',
    rateEtb: 18500,
    rateUsd: 148,
  },
  {
    id: 'wireless-mics',
    group: 'av',
    labelEn: 'Wireless Podium & Lapel Microphones',
    labelAm: 'ገመድ አልባ ማይክሮፎን እና ድምጽ ማጉያ',
    pricingMode: 'flat_per_day',
    rateEtb: 5500,
    rateUsd: 44,
  },
  {
    id: 'interpretation-booth',
    group: 'av',
    labelEn: 'Simultaneous Interpretation Booths',
    labelAm: 'የቀጥታ ትርጉም ካቢን እና መሣሪያ',
    pricingMode: 'flat_per_day',
    rateEtb: 22000,
    rateUsd: 176,
  },
  {
    id: 'fiber-vlan',
    group: 'av',
    labelEn: 'Dedicated Fiber Wi-Fi VLAN',
    labelAm: 'ልዩ ፈጣን ፋይበር ዋይ-ፋይ መስመር',
    pricingMode: 'flat_per_day',
    rateEtb: 6000,
    rateUsd: 48,
  },
  {
    id: 'hybrid-conferencing',
    group: 'av',
    labelEn: 'Hybrid Video Conferencing Kit',
    labelAm: 'የርቀት ቪዲዮ ኮንፈረንስ ካሜራ',
    pricingMode: 'flat_per_day',
    rateEtb: 11000,
    rateUsd: 88,
  },
  {
    id: 'coffee-ceremony',
    group: 'catering',
    labelEn: 'Ethiopian Coffee Ceremony & 2 Breaks',
    labelAm: 'ባህላዊ የቡና ሥነ-ሥርዓት እና መክሰስ',
    pricingMode: 'per_guest_per_day',
    rateEtb: 750,
    rateUsd: 6,
  },
  {
    id: 'buffet-lunch',
    group: 'catering',
    labelEn: 'Executive Working Buffet Lunch',
    labelAm: 'የምሳ ቡፌ (ባህላዊ እና ዓለም አቀፍ)',
    pricingMode: 'per_guest_per_day',
    rateEtb: 1650,
    rateUsd: 13,
  },
  {
    id: 'gala-dinner',
    group: 'catering',
    labelEn: 'Gala Plated Dinner & Beverages',
    labelAm: 'ልዩ የእራት ግብዣ እና መጠጦች',
    pricingMode: 'per_guest_per_day',
    rateEtb: 2400,
    rateUsd: 19,
  },
  {
    id: 'vip-green-room',
    group: 'catering',
    labelEn: 'VIP Speaker Lounge Refreshments',
    labelAm: 'የክብር እንግዶች ማረፊያ መስተንግዶ',
    pricingMode: 'flat_per_day',
    rateEtb: 7500,
    rateUsd: 60,
  },
  {
    id: 'raised-stage',
    group: 'staging',
    labelEn: 'Raised Stage & Executive Podium',
    labelAm: 'ከፍ ያለ መድረክ እና ፖዲየም',
    pricingMode: 'flat_per_day',
    rateEtb: 9000,
    rateUsd: 72,
  },
  {
    id: 'branded-signage',
    group: 'staging',
    labelEn: 'Custom Branded Backdrop & Signage',
    labelAm: 'ብጁ የዝግጅት ባነር እና አቅጣጫ ጠቋሚ',
    pricingMode: 'flat_per_day',
    rateEtb: 8500,
    rateUsd: 68,
  },
  {
    id: 'floral-lighting',
    group: 'staging',
    labelEn: 'Floral Stage Arch & Warm Lighting',
    labelAm: 'የአበባ ዲኮር እና ልዩ የምሽት መብራት',
    pricingMode: 'flat_per_day',
    rateEtb: 15000,
    rateUsd: 120,
  },
];

const LAYOUT_META: {
  id: SeatingLayout;
  labelEn: string;
  labelAm: string;
  descEn: string;
  descAm: string;
}[] = [
  {
    id: 'theater',
    labelEn: 'Theater',
    labelAm: 'ቲያትር',
    descEn: 'Forward-facing rows for keynotes & summits',
    descAm: 'ለታላላቅ ኮንፈረንሶች እና ገለጻዎች',
  },
  {
    id: 'u_shape',
    labelEn: 'U-Shape',
    labelAm: 'U-ቅርጽ',
    descEn: 'Interactive discussions with central screen focus',
    descAm: 'ለውይይት እና አመራር ስብሰባዎች',
  },
  {
    id: 'boardroom',
    labelEn: 'Boardroom',
    labelAm: 'ቦርድሩም',
    descEn: 'Single executive table for leadership sessions',
    descAm: 'ለአስፈፃሚ ቦርድ ስብሰባዎች',
  },
  {
    id: 'classroom',
    labelEn: 'Classroom',
    labelAm: 'ክላስሩም',
    descEn: 'Desks & seating for NGO trainings and workshops',
    descAm: 'ለስልጠና እና ወርክሾፖች',
  },
  {
    id: 'banquet',
    labelEn: 'Banquet',
    labelAm: 'ባንኬት',
    descEn: 'Round dining tables for weddings & galas',
    descAm: 'ለሠርግ እና ክብረ በዓላት',
  },
];

const EVENT_PURPOSES: { id: EventPurpose; labelEn: string; labelAm: string; defaultLayout: SeatingLayout }[] = [
  { id: 'conference', labelEn: 'Conference / Summit', labelAm: 'ኮንፈረንስ / ጉባኤ', defaultLayout: 'theater' },
  { id: 'board', labelEn: 'Executive Boardroom', labelAm: 'የቦርድ ስብሰባ', defaultLayout: 'boardroom' },
  { id: 'workshop', labelEn: 'NGO / Training Workshop', labelAm: 'ስልጠና እና ወርክሾፕ', defaultLayout: 'u_shape' },
  { id: 'wedding', labelEn: 'Wedding & Banquet', labelAm: 'ሠርግ እና ድግስ', defaultLayout: 'banquet' },
  { id: 'gala', labelEn: 'Diplomatic Gala / Award', labelAm: 'ልዩ ግብዣ እና ሽልማት', defaultLayout: 'banquet' },
];

export function getLayoutCapacity(space: MeetingSpace, layout: SeatingLayout): number {
  switch (layout) {
    case 'theater':
      return space.capacityTheater;
    case 'boardroom':
      return space.capacityBoardroom;
    case 'u_shape':
      return Math.max(space.capacityBoardroom, Math.round(space.capacityBoardroom * 1.15));
    case 'classroom':
      return Math.max(space.capacityBoardroom, Math.round(space.capacityTheater * 0.56));
    case 'banquet':
      return Math.max(space.capacityBoardroom, Math.round(space.capacityTheater * 0.62));
  }
}

function LayoutSchematicSvg({ layout }: { layout: SeatingLayout }) {
  return (
    <svg
      viewBox="0 0 120 76"
      className="w-full h-24 text-[#102A43]"
      fill="none"
      aria-hidden="true"
    >
      {/* Front stage / screen bar */}
      <rect x="24" y="6" width="72" height="6" fill="#C5A46D" />

      {layout === 'theater' && (
        <>
          {[22, 34, 46, 58].map((y) => (
            <g key={y}>
              {[18, 30, 42, 66, 78, 90].map((x) => (
                <rect key={x} x={x} y={y} width="8" height="6" rx="1" fill="currentColor" opacity="0.82" />
              ))}
            </g>
          ))}
        </>
      )}

      {layout === 'classroom' && (
        <>
          {[22, 40, 58].map((y) => (
            <g key={y}>
              <rect x="14" y={y} width="38" height="7" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="1" />
              <rect x="68" y={y} width="38" height="7" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="1" />
              {[18, 30, 42, 72, 84, 96].map((x) => (
                <circle key={x} cx={x + 2} cy={y + 11} r="2.2" fill="currentColor" />
              ))}
            </g>
          ))}
        </>
      )}

      {layout === 'u_shape' && (
        <>
          <path
            d="M30 20 V58 H90 V20"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="square"
            opacity="0.24"
          />
          <path d="M30 20 V58 H90 V20" stroke="currentColor" strokeWidth="1.2" />
          {[24, 36, 48].map((y) => (
            <g key={y}>
              <circle cx="19" cy={y} r="2.5" fill="currentColor" />
              <circle cx="101" cy={y} r="2.5" fill="currentColor" />
            </g>
          ))}
          {[42, 54, 66, 78].map((x) => (
            <circle key={x} cx={x} cy="67" r="2.5" fill="currentColor" />
          ))}
        </>
      )}

      {layout === 'boardroom' && (
        <>
          <rect
            x="28"
            y="24"
            width="64"
            height="28"
            rx="3"
            fill="currentColor"
            opacity="0.2"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {[36, 52, 68, 84].map((x) => (
            <g key={x}>
              <circle cx={x} cy="18" r="2.5" fill="currentColor" />
              <circle cx={x} cy="58" r="2.5" fill="currentColor" />
            </g>
          ))}
          <circle cx="21" cy="38" r="2.5" fill="currentColor" />
          <circle cx="99" cy="38" r="2.5" fill="currentColor" />
        </>
      )}

      {layout === 'banquet' && (
        <>
          {[
            [32, 31],
            [60, 31],
            [88, 31],
            [44, 56],
            [76, 56],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r="8.5"
                fill="currentColor"
                opacity="0.2"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy={cy - 11.5} r="1.8" fill="currentColor" />
              <circle cx={cx} cy={cy + 11.5} r="1.8" fill="currentColor" />
              <circle cx={cx - 11.5} cy={cy} r="1.8" fill="currentColor" />
              <circle cx={cx + 11.5} cy={cy} r="1.8" fill="currentColor" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function MeetingHallCustomizer({
  properties,
  language,
  currency,
  initialPropertyId,
  preferredHallName,
  onSubmitMeetingRequest,
  onOpenBooking,
}: MeetingHallCustomizerProps) {
  const [propertyId, setPropertyId] = useState<PropertyId>(() => {
    const requested = properties.find((p) => p.id === initialPropertyId);
    if (requested && requested.status === 'active') return requested.id;
    return properties.find((p) => p.status === 'active')?.id ?? 'bahir-dar';
  });
  const [eventPurpose, setEventPurpose] = useState<EventPurpose>('conference');
  const [layout, setLayout] = useState<SeatingLayout>('theater');
  const [attendees, setAttendees] = useState<number>(80);
  const [selectedHallName, setSelectedHallName] = useState<string>('');
  const [duration, setDuration] = useState<EventDuration>('full_day');
  const [days, setDays] = useState<number>(1);
  const [breakoutRooms, setBreakoutRooms] = useState<number>(0);
  const [airportShuttle, setAirportShuttle] = useState<boolean>(false);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    'wireless-mics',
    'fiber-vlan',
    'coffee-ceremony',
  ]);
  const [eventDate, setEventDate] = useState<string>(() => {
    const dt = new Date(Date.now() + 86400000 * 14);
    return dt.toISOString().slice(0, 10);
  });

  // Organizer details
  const [organizerName, setOrganizerName] = useState('');
  const [organization, setOrganization] = useState('');
  const [organizerEmail, setOrganizerEmail] = useState('');
  const [organizerPhone, setOrganizerPhone] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [error, setError] = useState('');
  const [ticketCode, setTicketCode] = useState('');

  useEffect(() => {
    if (initialPropertyId) {
      const target = properties.find((p) => p.id === initialPropertyId);
      if (target && target.status === 'active') {
        setPropertyId(initialPropertyId);
      }
    }
  }, [initialPropertyId, properties]);

  const property = useMemo(
    () => properties.find((p) => p.id === propertyId) ?? properties[0],
    [properties, propertyId]
  );

  // Rank & match halls in the selected property based on attendees and seating layout
  const rankedHalls = useMemo(() => {
    return property.meetingSpaces
      .map((space) => {
        const capacityForLayout = getLayoutCapacity(space, layout);
        const fits = capacityForLayout >= attendees;
        const surplus = capacityForLayout - attendees;
        return {
          space,
          capacityForLayout,
          fits,
          surplus,
        };
      })
      .sort((a, b) => {
        if (a.fits && !b.fits) return -1;
        if (!a.fits && b.fits) return 1;
        if (a.fits && b.fits) return a.surplus - b.surplus; // Tightest comfortable fit first
        return b.capacityForLayout - a.capacityForLayout; // Largest available first if none fit
      });
  }, [property.meetingSpaces, layout, attendees]);

  // Honor external hall selection from venue table click
  useEffect(() => {
    if (preferredHallName && property.meetingSpaces.some((m) => m.nameEn === preferredHallName)) {
      setSelectedHallName(preferredHallName);
    }
  }, [preferredHallName, property.meetingSpaces]);

  // Ensure selectedHallName always points to a valid hall on the active property
  useEffect(() => {
    const exists = property.meetingSpaces.some((m) => m.nameEn === selectedHallName);
    if (!exists && rankedHalls[0]) {
      setSelectedHallName(rankedHalls[0].space.nameEn);
    }
  }, [property.meetingSpaces, rankedHalls, selectedHallName]);

  const activeHallMatch =
    rankedHalls.find((r) => r.space.nameEn === selectedHallName) ?? rankedHalls[0];

  const handlePurposeChange = (purpose: EventPurpose) => {
    setEventPurpose(purpose);
    const meta = EVENT_PURPOSES.find((p) => p.id === purpose);
    if (meta) setLayout(meta.defaultLayout);
  };

  const handleLayoutChange = (nextLayout: SeatingLayout) => {
    setLayout(nextLayout);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDurationChange = (nextDuration: EventDuration) => {
    setDuration(nextDuration);
    if (nextDuration !== 'multi_day') {
      setDays(1);
    } else if (days < 2) {
      setDays(2);
    }
  };

  const handleReset = () => {
    setEventPurpose('conference');
    setLayout('theater');
    setAttendees(80);
    setDuration('full_day');
    setDays(1);
    setBreakoutRooms(0);
    setAirportShuttle(false);
    setSelectedAddons(['wireless-mics', 'fiber-vlan', 'coffee-ceremony']);
    setCustomNotes('');
    setError('');
    setTicketCode('');
  };

  const estimate = useMemo(() => {
    const area = activeHallMatch?.space.areaSqm ?? 120;
    const durationMultiplier = duration === 'half_day' ? 0.65 : 1;
    const effectiveDays = duration === 'multi_day' ? Math.max(2, days) : 1;

    // Hall rental estimate scales transparently with venue area and property tier
    const baseHallDayEtb = Math.round((14000 + area * 125) * durationMultiplier);
    const baseHallDayUsd = Math.round(baseHallDayEtb / 125);

    const hallTotalEtb = baseHallDayEtb * effectiveDays;
    const hallTotalUsd = baseHallDayUsd * effectiveDays;

    const breakoutDayEtb = breakoutRooms * 9500 * durationMultiplier;
    const breakoutDayUsd = Math.round(breakoutDayEtb / 125);
    const breakoutTotalEtb = Math.round(breakoutDayEtb * effectiveDays);
    const breakoutTotalUsd = Math.round(breakoutDayUsd * effectiveDays);

    let addonsEtb = 0;
    let addonsUsd = 0;
    for (const addonId of selectedAddons) {
      const opt = ADDON_OPTIONS.find((o) => o.id === addonId);
      if (!opt) continue;
      if (opt.pricingMode === 'per_guest_per_day') {
        addonsEtb += opt.rateEtb * attendees * effectiveDays;
        addonsUsd += opt.rateUsd * attendees * effectiveDays;
      } else {
        addonsEtb += opt.rateEtb * effectiveDays;
        addonsUsd += opt.rateUsd * effectiveDays;
      }
    }

    const shuttleEtb = airportShuttle ? 12000 : 0;
    const shuttleUsd = airportShuttle ? 96 : 0;

    return {
      effectiveDays,
      hallTotalEtb,
      hallTotalUsd,
      totalEtb: hallTotalEtb + breakoutTotalEtb + addonsEtb + shuttleEtb,
      totalUsd: hallTotalUsd + breakoutTotalUsd + addonsUsd + shuttleUsd,
    };
  }, [activeHallMatch, duration, days, breakoutRooms, selectedAddons, attendees, airportShuttle]);

  const layoutLabel =
    LAYOUT_META.find((l) => l.id === layout)?.[language === 'en' ? 'labelEn' : 'labelAm'] ?? layout;
  const purposeLabel =
    EVENT_PURPOSES.find((p) => p.id === eventPurpose)?.[language === 'en' ? 'labelEn' : 'labelAm'] ??
    eventPurpose;

  const selectedAddonLabels = selectedAddons
    .map((id) => {
      const found = ADDON_OPTIONS.find((o) => o.id === id);
      return found ? (language === 'en' ? found.labelEn : found.labelAm) : id;
    });

  const whatsappUrl = useMemo(() => {
    const rawDigits = (property.whatsapp || property.phone || '+251 90 991 9191').replace(/\D/g, '');
    const lines = [
      `Hello ${property.nameEn} Events Desk,`,
      `Custom Meeting Hall Request:`,
      `- Hall: ${activeHallMatch?.space.nameEn ?? 'Best Fit'} (${activeHallMatch?.space.areaSqm ?? ''} m²)`,
      `- Event Type: ${EVENT_PURPOSES.find((p) => p.id === eventPurpose)?.labelEn ?? eventPurpose}`,
      `- Layout: ${LAYOUT_META.find((l) => l.id === layout)?.labelEn ?? layout}`,
      `- Attendees: ${attendees} guests`,
      `- Date & Duration: ${eventDate} · ${estimate.effectiveDays} day(s) (${duration.replace('_', ' ')})`,
      `- Breakout Rooms: ${breakoutRooms}`,
      ...(airportShuttle ? ['- Airport Group Shuttle: Requested'] : []),
      ...(selectedAddonLabels.length > 0 ? [`- Equipment & Catering: ${selectedAddonLabels.join(', ')}`] : []),
      `- Estimated Budget: ${formatMoney(estimate.totalEtb, estimate.totalUsd, currency)}`,
      ...(organization.trim() ? [`- Organization: ${organization.trim()}`] : []),
      ...(organizerName.trim() ? [`- Contact: ${organizerName.trim()} (${organizerPhone.trim() || organizerEmail.trim()})`] : []),
      ...(customNotes.trim() ? [`- Notes: ${customNotes.trim()}`] : []),
    ];
    return `https://wa.me/${rawDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [
    property,
    activeHallMatch,
    eventPurpose,
    layout,
    attendees,
    eventDate,
    estimate,
    duration,
    breakoutRooms,
    airportShuttle,
    selectedAddonLabels,
    currency,
    organization,
    organizerName,
    organizerPhone,
    organizerEmail,
    customNotes,
  ]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (organizerName.trim().length < 2) {
      setError(
        language === 'en'
          ? 'Please enter the organizer full name.'
          : 'እባክዎ የአዘጋጁን ሙሉ ስም ያስገቡ።'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(organizerEmail.trim())) {
      setError(
        language === 'en'
          ? 'Please enter a valid work or personal email address.'
          : 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ።'
      );
      return;
    }
    if (organizerPhone.trim().length < 6) {
      setError(
        language === 'en'
          ? 'Please enter a contact phone number.'
          : 'እባክዎ ስልክ ቁጥር ያስገቡ።'
      );
      return;
    }

    const code = generateCode('NVH-MTG');
    const summaryDetails = [
      `Custom Meeting Hall: ${activeHallMatch?.space.nameEn ?? 'Preferred Hall'}`,
      `Purpose: ${EVENT_PURPOSES.find((p) => p.id === eventPurpose)?.labelEn}`,
      `Layout: ${LAYOUT_META.find((l) => l.id === layout)?.labelEn} (${attendees} attendees)`,
      `Date: ${eventDate} (${estimate.effectiveDays} day/s, ${duration.replace('_', ' ')})`,
      `Breakouts: ${breakoutRooms}`,
      airportShuttle ? 'Group Shuttle: Yes' : 'Group Shuttle: No',
      `Add-ons: ${selectedAddonLabels.length > 0 ? selectedAddonLabels.join('; ') : 'Standard hall only'}`,
      `Est: ${formatMoney(estimate.totalEtb, estimate.totalUsd, currency)}`,
      organization.trim() ? `Org: ${organization.trim()}` : '',
      `Tel: ${organizerPhone.trim()}`,
      customNotes.trim() ? `Notes: ${customNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    onSubmitMeetingRequest({
      id: `mtg-${Date.now()}`,
      ticketCode: code,
      propertyId: property.id,
      category: 'general',
      department: 'Management',
      guestName: organizerName.trim(),
      guestEmail: organizerEmail.trim(),
      roomNumber: `Hall: ${activeHallMatch?.space.nameEn ?? 'Custom'}`,
      details: summaryDetails,
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    });

    setTicketCode(code);
    setError('');
  };

  return (
    <section
      id="meeting-hall-customizer"
      aria-labelledby="customizer-heading"
      className="bg-white border border-[#102A43]/12 p-6 lg:p-10 space-y-8"
    >
      {/* Top Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#102A43]/10 pb-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650]">
            {language === 'en' ? 'Tailored Venue Configurator' : 'ብጁ የአዳራሽ ማዘጋጃ'}
          </p>
          <h2 id="customizer-heading" className="font-display text-3xl lg:text-4xl text-[#102A43]">
            {language === 'en'
              ? 'Customize a meeting hall to your exact specification.'
              : 'የስብሰባ አዳራሽዎን እንደ ፍላጎትዎ ያዘጋጁ።'}
          </h2>
          <p className="text-sm text-[#5F666D] leading-relaxed">
            {language === 'en'
              ? 'Select your preferred city, seating formation, attendee count, technical equipment, and catering to match the ideal hall and receive an instant tailored estimate.'
              : 'ከተማ፣ የመቀመጫ አቀማመጥ፣ የእንግዶች ብዛት፣ የድምጽና ምስል መሣሪያዎች እና መስተንግዶ በመምረጥ ተስማሚውን አዳራሽ እና ግምታዊ ዋጋ ያግኙ።'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 border border-[#102A43]/20 px-4 py-2 text-xs font-semibold text-[#102A43] hover:border-[#102A43] cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {language === 'en' ? 'Reset Preferences' : 'ምርጫን ዳግም አስጀምር'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Configuration Column */}
        <div className="lg:col-span-7 space-y-8">
          {/* 01. Property & Event Scope */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#102A43]">
              {language === 'en' ? '01. Destination & Event Scope' : '01. ከተማ እና የዝግጅት ዓይነት'}
            </h3>

            {/* Property segmented bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#F8F6F1] p-1.5 border border-[#102A43]/10">
              {properties.map((p) => {
                const active = p.id === propertyId;
                const isComingSoon = p.status === 'coming_soon';
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={p.status !== 'active'}
                    onClick={() => setPropertyId(p.id)}
                    className={`px-3 py-2.5 text-left transition-colors ${
                      p.status !== 'active'
                        ? 'opacity-60 cursor-not-allowed text-[#5F666D]'
                        : active
                        ? 'bg-[#102A43] text-white cursor-pointer'
                        : 'text-[#102A43] hover:bg-white cursor-pointer'
                    }`}
                  >
                    <div className="text-xs font-semibold whitespace-nowrap truncate">
                      {language === 'en' ? p.cityEn : p.cityAm}
                    </div>
                    <div
                      className={`text-[11px] font-mono tabular-nums ${
                        active ? 'text-[#C5A46D]' : 'text-[#5F666D]'
                      }`}
                    >
                      {isComingSoon
                        ? language === 'en'
                          ? 'Coming Soon'
                          : 'በቅርቡ'
                        : `${p.meetingSpaces.length} ${
                            language === 'en'
                              ? p.meetingSpaces.length === 1
                                ? 'Hall'
                                : 'Halls'
                              : 'አዳራሽ'
                          }`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Event Purpose + Date + Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">
                  {language === 'en' ? 'Event Type' : 'የዝግጅት ዓይነት'}
                </span>
                <select
                  value={eventPurpose}
                  onChange={(e) => handlePurposeChange(e.target.value as EventPurpose)}
                  className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                >
                  {EVENT_PURPOSES.map((ep) => (
                    <option key={ep.id} value={ep.id}>
                      {language === 'en' ? ep.labelEn : ep.labelAm}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">
                  {language === 'en' ? 'Preferred Date' : 'የዝግጅት ቀን'}
                </span>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm font-mono tabular-nums focus:border-[#C5A46D] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#102A43]">
                  {language === 'en' ? 'Duration' : 'ቆይታ'}
                </span>
                <select
                  value={duration}
                  onChange={(e) => handleDurationChange(e.target.value as EventDuration)}
                  className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                >
                  <option value="half_day">
                    {language === 'en' ? 'Half-Day (Up to 4 hrs)' : 'ግማሽ ቀን (እስከ 4 ሰዓት)'}
                  </option>
                  <option value="full_day">
                    {language === 'en' ? 'Full-Day (Up to 8 hrs)' : 'ሙሉ ቀን (እስከ 8 ሰዓት)'}
                  </option>
                  <option value="multi_day">
                    {language === 'en' ? 'Multi-Day Summit' : 'ባለብዙ ቀን ጉባኤ'}
                  </option>
                </select>
              </label>
            </div>

            {duration === 'multi_day' && (
              <div className="flex items-center justify-between bg-[#F8F6F1] px-4 py-3 border border-[#102A43]/10">
                <span className="text-xs font-semibold text-[#102A43]">
                  {language === 'en' ? 'Number of Event Days' : 'የቀናት ብዛት'}
                </span>
                <div className="flex items-center gap-2">
                  {[2, 3, 4, 5, 7].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDays(d)}
                      className={`px-3 py-1 text-xs font-mono tabular-nums border cursor-pointer ${
                        days === d
                          ? 'bg-[#102A43] text-white border-[#102A43]'
                          : 'bg-white text-[#102A43] border-[#102A43]/20 hover:border-[#C5A46D]'
                      }`}
                    >
                      {d}d
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Attendee Count Slider */}
            <div className="bg-[#F8F6F1] p-4 border border-[#102A43]/10 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="attendee-slider" className="text-xs font-semibold text-[#102A43]">
                  {language === 'en' ? 'Expected Attendees / Delegates' : 'የተሳታፊዎች ብዛት'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={10}
                    max={520}
                    value={attendees}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setAttendees(Math.min(520, Math.max(10, val)));
                      }
                    }}
                    aria-label={language === 'en' ? 'Expected attendees count' : 'የተሳታፊዎች ብዛት'}
                    className="w-20 border border-[#102A43]/20 bg-white px-2.5 py-1 text-right text-sm font-mono font-semibold text-[#102A43] tabular-nums focus:border-[#C5A46D] focus:outline-none"
                  />
                  <span className="text-xs text-[#5F666D]">
                    {language === 'en' ? 'guests' : 'እንግዶች'}
                  </span>
                </div>
              </div>
              <input
                id="attendee-slider"
                type="range"
                min={10}
                max={520}
                step={5}
                value={attendees}
                onChange={(e) => setAttendees(Number(e.target.value))}
                className="w-full accent-[#102A43] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#5F666D] tabular-nums">
                <span>10</span>
                <span>100</span>
                <span>250</span>
                <span>400</span>
                <span>520</span>
              </div>
            </div>
          </div>

          {/* 02. Seating Arrangement */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#102A43]">
              {language === 'en' ? '02. Preferred Seating Formation' : '02. የመቀመጫ አቀማመጥ ምርጫ'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {LAYOUT_META.map((item) => {
                const active = layout === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLayoutChange(item.id)}
                    className={`p-3 border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'border-[#102A43] bg-[#F8F6F1]'
                        : 'border-[#102A43]/15 bg-white hover:border-[#C5A46D]'
                    }`}
                  >
                    <LayoutSchematicSvg layout={item.id} />
                    <div className="mt-2 pt-2 border-t border-[#102A43]/10">
                      <div className="text-xs font-semibold text-[#102A43]">
                        {language === 'en' ? item.labelEn : item.labelAm}
                      </div>
                      <div className="text-[10px] text-[#5F666D] leading-snug mt-0.5">
                        {language === 'en' ? item.descEn : item.descAm}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03. Matched Halls */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#102A43]">
                {language === 'en'
                  ? `03. Matching Halls in ${property.cityEn}`
                  : `03. በ${property.cityAm} የሚስማሙ አዳራሾች`}
              </h3>
              <span className="text-xs text-[#5F666D] tabular-nums">
                {language === 'en'
                  ? `Capacity shown for ${layoutLabel} layout`
                  : `ለ${layoutLabel} አቀማመጥ የሚይዘው ሰው`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {rankedHalls.map(({ space, capacityForLayout, fits }, idx) => {
                const isSelected = activeHallMatch?.space.nameEn === space.nameEn;
                return (
                  <button
                    key={space.nameEn}
                    type="button"
                    onClick={() => setSelectedHallName(space.nameEn)}
                    className={`p-4 border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#102A43] bg-[#F8F6F1]'
                        : 'border-[#102A43]/12 bg-white hover:border-[#C5A46D]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#A68650] font-medium">
                          {idx === 0 && fits
                            ? language === 'en'
                              ? 'Best Match'
                              : 'ምርጥ ምርጫ'
                            : fits
                            ? language === 'en'
                              ? 'Fits Capacity'
                              : 'በቂ ስፋት'
                            : language === 'en'
                            ? 'Below Group Size'
                            : 'ከብዛቱ ያነሰ'}
                        </div>
                        <div className="font-display text-xl text-[#102A43] mt-0.5">
                          {language === 'en' ? space.nameEn : space.nameAm}
                        </div>
                      </div>
                      <span
                        className={`h-5 w-5 border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-[#102A43] border-[#102A43] text-white'
                            : 'border-[#102A43]/25'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-[#5F666D] font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                      <span>{space.areaSqm} m²</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {capacityForLayout} {layoutLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{space.capacityTheater} Theater</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 04. Equipment, Catering & Room Preferences */}
          <div className="space-y-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#102A43]">
              {language === 'en'
                ? '04. Technical Equipment, Catering & Staging'
                : '04. የቴክኒክ መሣሪያ፣ መስተንግዶ እና መድረክ'}
            </h3>

            {(
              [
                {
                  group: 'av',
                  titleEn: 'Audio-Visual & Technical',
                  titleAm: 'ድምጽ፣ ምስል እና ቴክኖሎጂ',
                },
                {
                  group: 'catering',
                  titleEn: 'Catering & Hospitality',
                  titleAm: 'ምግብ እና የቡና እረፍት',
                },
                {
                  group: 'staging',
                  titleEn: 'Stage, Signage & Decor',
                  titleAm: 'መድረክ እና የአዳራሽ ውበት',
                },
              ] as const
            ).map((cat) => (
              <div key={cat.group} className="space-y-2.5">
                <div className="text-xs font-semibold text-[#5F666D]">
                  {language === 'en' ? cat.titleEn : cat.titleAm}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADDON_OPTIONS.filter((o) => o.group === cat.group).map((opt) => {
                    const checked = selectedAddons.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start justify-between gap-3 p-3 border cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#102A43] bg-[#F8F6F1]'
                            : 'border-[#102A43]/12 bg-white hover:border-[#C5A46D]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(opt.id)}
                            className="mt-0.5 accent-[#102A43] cursor-pointer"
                          />
                          <div>
                            <div className="text-xs font-medium text-[#102A43]">
                              {language === 'en' ? opt.labelEn : opt.labelAm}
                            </div>
                            <div className="text-[11px] font-mono text-[#5F666D] tabular-nums mt-0.5">
                              {formatMoney(opt.rateEtb, opt.rateUsd, currency)}
                              {opt.pricingMode === 'per_guest_per_day'
                                ? language === 'en'
                                  ? ' / guest / day'
                                  : ' / ሰው / ቀን'
                                : language === 'en'
                                ? ' / day'
                                : ' / ቀን'}
                            </div>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Breakout Rooms & Airport Group Shuttle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center justify-between border border-[#102A43]/12 p-3.5 bg-[#F8F6F1]">
                <div>
                  <div className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Extra Syndicate / Breakout Rooms' : 'ተጨማሪ የቡድን ክፍሎች'}
                  </div>
                  <div className="text-[11px] text-[#5F666D] font-mono tabular-nums">
                    {formatMoney(9500, 76, currency)} {language === 'en' ? 'each / day' : 'በቀን'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease breakout rooms"
                    onClick={() => setBreakoutRooms((n) => Math.max(0, n - 1))}
                    className="w-7 h-7 border border-[#102A43]/25 bg-white text-[#102A43] text-sm font-semibold cursor-pointer hover:border-[#102A43]"
                  >
                    -
                  </button>
                  <span className="w-5 text-center text-sm font-mono font-semibold tabular-nums">
                    {breakoutRooms}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase breakout rooms"
                    onClick={() => setBreakoutRooms((n) => Math.min(3, n + 1))}
                    className="w-7 h-7 border border-[#102A43]/25 bg-white text-[#102A43] text-sm font-semibold cursor-pointer hover:border-[#102A43]"
                  >
                    +
                  </button>
                </div>
              </div>

              <label className="flex items-center justify-between border border-[#102A43]/12 p-3.5 bg-[#F8F6F1] cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Airport Group Shuttle Service' : 'የቡድን አየር ማረፊያ ትራንስፖርት'}
                  </div>
                  <div className="text-[11px] text-[#5F666D]">
                    {property.airportTransferAvailable
                      ? language === 'en'
                        ? 'Dedicated coach coordination'
                        : 'የጋራ አውቶብስ አገልግሎት'
                      : language === 'en'
                      ? 'Arranged from regional airport'
                      : 'ከአቅራቢያ አየር ማረፊያ'}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={airportShuttle}
                  onChange={(e) => setAirportShuttle(e.target.checked)}
                  className="accent-[#102A43] cursor-pointer h-4 w-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Live Specification & Proposal Form */}
        <aside className="lg:col-span-5 bg-[#F8F6F1] border border-[#102A43]/15 p-6 space-y-6 lg:sticky lg:top-24">
          <div className="border-b border-[#102A43]/12 pb-4 space-y-1">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#A68650]">
              {language === 'en' ? 'Your Custom Hall Specification' : 'የተዘጋጀው የአዳራሽ ዝርዝር'}
            </p>
            <h3 className="font-display text-2xl text-[#102A43]">
              {activeHallMatch
                ? language === 'en'
                  ? activeHallMatch.space.nameEn
                  : activeHallMatch.space.nameAm
                : ''}
            </h3>
            <p className="text-xs text-[#5F666D]">
              {language === 'en' ? property.nameEn : property.nameAm}
            </p>
          </div>

          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#102A43]/8 pb-2">
              <dt className="text-[#5F666D]">{language === 'en' ? 'Event Type' : 'የዝግጅት ዓይነት'}</dt>
              <dd className="font-medium text-[#102A43] text-right">{purposeLabel}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#102A43]/8 pb-2">
              <dt className="text-[#5F666D]">{language === 'en' ? 'Formation & Guests' : 'አቀማመጥ እና ብዛት'}</dt>
              <dd className="font-medium text-[#102A43] text-right tabular-nums">
                {layoutLabel} · {attendees} {language === 'en' ? 'guests' : 'እንግዶች'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#102A43]/8 pb-2">
              <dt className="text-[#5F666D]">{language === 'en' ? 'Hall Capacity & Area' : 'ስፋት እና መጠን'}</dt>
              <dd className="font-mono text-[#102A43] text-right tabular-nums">
                {activeHallMatch?.space.areaSqm ?? 0} m² · max {activeHallMatch?.capacityForLayout ?? 0}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#102A43]/8 pb-2">
              <dt className="text-[#5F666D]">{language === 'en' ? 'Schedule' : 'ቀን እና ቆይታ'}</dt>
              <dd className="font-mono text-[#102A43] text-right tabular-nums">
                {eventDate} · {estimate.effectiveDays}{' '}
                {language === 'en' ? (estimate.effectiveDays > 1 ? 'days' : 'day') : 'ቀን'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#102A43]/8 pb-2">
              <dt className="text-[#5F666D]">{language === 'en' ? 'Selected Add-ons' : 'ተጨማሪ አገልግሎቶች'}</dt>
              <dd className="text-[#102A43] text-right max-w-[60%]">
                {selectedAddonLabels.length > 0
                  ? `${selectedAddonLabels.length} ${language === 'en' ? 'selected' : 'ተመርጠዋል'}`
                  : language === 'en'
                  ? 'Hall space only'
                  : 'አዳራሽ ብቻ'}
                {breakoutRooms > 0 ? ` + ${breakoutRooms} breakout` : ''}
              </dd>
            </div>
          </dl>

          {activeHallMatch && !activeHallMatch.fits && (
            <div className="border border-[#A68650]/40 bg-white p-3 text-xs text-[#102A43]">
              {language === 'en'
                ? `Selected hall holds up to ${activeHallMatch.capacityForLayout} in ${layoutLabel}. Our events team can pair adjoining halls or switch to Theater (${activeHallMatch.space.capacityTheater} capacity).`
                : `የተመረጠው አዳራሽ በ${layoutLabel} አቀማመጥ እስከ ${activeHallMatch.capacityForLayout} ሰው ይይዛል። ተጨማሪ አዳራሽ ማጣመር ይቻላል።`}
            </div>
          )}

          {/* Indicative Package Estimate */}
          <div className="bg-[#102A43] text-white p-4 flex items-center justify-between gap-4">
            <div>
              <div className="text-[11px] text-[#C5A46D] font-semibold">
                {language === 'en' ? 'Indicative Custom Estimate' : 'ግምታዊ ጠቅላላ ዋጋ'}
              </div>
              <div className="text-[11px] text-white/75 mt-0.5">
                {language === 'en'
                  ? 'Final BEO & contract confirmed by events desk'
                  : 'የመጨረሻ ዋጋ በዝግጅት ክፍሉ ይረጋገጣል'}
              </div>
            </div>
            <div className="font-mono text-lg font-semibold text-white tabular-nums text-right">
              {formatMoney(estimate.totalEtb, estimate.totalUsd, currency)}
            </div>
          </div>

          {ticketCode ? (
            <div className="bg-white border border-[#102A43]/15 p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#102A43] font-semibold text-sm">
                <CheckCircle2 className="h-5 w-5 text-[#A68650]" />
                {language === 'en' ? 'Custom Proposal Logged' : 'የአዳራሽ ጥያቄዎ ተመዝግቧል'}
              </div>
              <p className="text-xs text-[#5F666D] leading-relaxed">
                {language === 'en'
                  ? `Reference ${ticketCode} has been routed to the ${property.cityEn} Events & Management team with your exact room layout, equipment, and catering specs.`
                  : `የማመሳከሪያ ቁጥር ${ticketCode} ከሙሉ የአዳራሽ ዝርዝርዎ ጋር ለ${property.cityAm} ዝግጅት ክፍል ተልኳል።`}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#128C7E] text-white px-4 py-2 text-xs font-semibold hover:bg-[#0F766A] transition-colors"
                >
                  {language === 'en' ? 'Send Spec on WhatsApp' : 'በWhatsApp ይላኩ'}
                </a>
                <button
                  type="button"
                  onClick={() => setTicketCode('')}
                  className="border border-[#102A43]/25 px-4 py-2 text-xs font-semibold text-[#102A43] cursor-pointer"
                >
                  {language === 'en' ? 'Modify Spec' : 'ዝርዝሩን አስተካክል'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={organizerName}
                  onChange={(e) => setOrganizerName(e.target.value)}
                  placeholder={language === 'en' ? 'Your Full Name *' : 'ሙሉ ስም *'}
                  className="border border-[#102A43]/20 bg-white px-3 py-2 text-xs focus:border-[#C5A46D] focus:outline-none"
                />
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={language === 'en' ? 'Company / Organization' : 'ድርጅት (አማራጭ)'}
                  className="border border-[#102A43]/20 bg-white px-3 py-2 text-xs focus:border-[#C5A46D] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  value={organizerEmail}
                  onChange={(e) => setOrganizerEmail(e.target.value)}
                  placeholder={language === 'en' ? 'Email Address *' : 'ኢሜይል *'}
                  className="border border-[#102A43]/20 bg-white px-3 py-2 text-xs focus:border-[#C5A46D] focus:outline-none"
                />
                <input
                  type="tel"
                  value={organizerPhone}
                  onChange={(e) => setOrganizerPhone(e.target.value)}
                  placeholder={language === 'en' ? 'Phone / WhatsApp *' : 'ስልክ ቁጥር *'}
                  className="border border-[#102A43]/20 bg-white px-3 py-2 text-xs focus:border-[#C5A46D] focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder={
                  language === 'en'
                    ? 'Special branding, VIP protocol, dietary requirements, or timing notes...'
                    : 'ልዩ የመድረክ ፍላጎት፣ የምግብ ምርጫ ወይም ተጨማሪ ማስታወሻ...'
                }
                className="w-full border border-[#102A43]/20 bg-white px-3 py-2 text-xs focus:border-[#C5A46D] focus:outline-none"
              />

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="submit"
                  className="w-full bg-[#102A43] text-white px-5 py-3 text-xs font-semibold hover:bg-[#1E3E5C] transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Submit Custom Hall Proposal' : 'ብጁ የአዳራሽ ጥያቄ ላክ'}
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center bg-[#128C7E] text-white px-4 py-2.5 text-xs font-semibold hover:bg-[#0F766A] transition-colors"
                  >
                    {language === 'en' ? 'Send via WhatsApp' : 'በWhatsApp ላክ'}
                  </a>
                  {onOpenBooking && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          propertyId: property.id,
                          checkIn: eventDate,
                          roomsCount: Math.max(1, Math.min(10, Math.round(attendees / 10))),
                          promoCode: 'NILECORP',
                        })
                      }
                      className="border border-[#102A43]/25 bg-white text-[#102A43] px-4 py-2.5 text-xs font-semibold hover:border-[#102A43] cursor-pointer"
                    >
                      {language === 'en' ? 'Add Delegate Rooms' : 'የእንግዳ ክፍሎች ጨምር'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
