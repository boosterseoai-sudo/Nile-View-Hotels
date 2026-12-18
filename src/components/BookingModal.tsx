import { useEffect, useState, type FormEvent } from 'react';
import { X, ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import type {
  Currency,
  Language,
  Property,
  PropertyId,
  ReservationEnquiry,
  RoomType,
  SpecialOffer,
  VipTransferVehicle,
} from '../types/hospitality.ts';
import { RATE_PLANS } from '../data/hotelsData.ts';
import { calculateNights, formatMoney, generateCode, getDefaultDates } from '../lib/format.ts';
import { HotelImage } from './HotelImage.tsx';

export interface BookingPrefill {
  propertyId?: PropertyId;
  roomId?: string;
  roomType?: RoomType;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  roomsCount?: number;
  promoCode?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  properties: Property[];
  offers: SpecialOffer[];
  language: Language;
  currency: Currency;
  prefill?: BookingPrefill;
  onClose: () => void;
  onSubmitEnquiry: (enquiry: ReservationEnquiry) => void;
}

export function BookingModal({
  isOpen,
  properties,
  offers,
  language,
  currency,
  prefill,
  onClose,
  onSubmitEnquiry,
}: BookingModalProps) {
  const defaults = getDefaultDates();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [propertyId, setPropertyId] = useState<PropertyId>(prefill?.propertyId ?? 'bahir-dar');
  const [checkIn, setCheckIn] = useState(prefill?.checkIn ?? defaults.checkIn);
  const [checkOut, setCheckOut] = useState(prefill?.checkOut ?? defaults.checkOut);
  const [adults, setAdults] = useState(prefill?.adults ?? 2);
  const [children, setChildren] = useState(prefill?.children ?? 0);
  const [roomsCount, setRoomsCount] = useState(prefill?.roomsCount ?? 1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [selectedRoomType, setSelectedRoomType] = useState<'all' | RoomType>('all');
  const [ratePlanId, setRatePlanId] = useState<string>('direct-flex');
  const [promoCode, setPromoCode] = useState(prefill?.promoCode ?? '');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [vipTransferEnabled, setVipTransferEnabled] = useState(false);
  const [vipVehicle, setVipVehicle] = useState<VipTransferVehicle>('luxury');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  useEffect(() => {
    if (isOpen) {
      const requestedProp = prefill?.propertyId
        ? properties.find((p) => p.id === prefill.propertyId)
        : undefined;
      const firstActive = properties.find((p) => p.status === 'active') ?? properties[0];
      const prop = requestedProp && requestedProp.status === 'active' ? requestedProp : firstActive;
      const targetPropId = prop.id;
      setPropertyId(targetPropId);
      setCheckIn(prefill?.checkIn ?? defaults.checkIn);
      setCheckOut(prefill?.checkOut ?? defaults.checkOut);
      setAdults(prefill?.adults ?? 2);
      setChildren(prefill?.children ?? 0);
      setRoomsCount(prefill?.roomsCount ?? 1);
      setPromoCode(prefill?.promoCode ?? '');
      const nextRoomType = prefill?.roomType ?? 'all';
      setSelectedRoomType(nextRoomType);
      const matchedByType =
        nextRoomType !== 'all'
          ? prop.rooms.find((r) => r.roomType === nextRoomType)
          : undefined;
      setSelectedRoomId(
        requestedProp?.status === 'active' && prefill?.roomId
          ? prefill.roomId
          : matchedByType?.id ?? prop.rooms[0]?.id ?? ''
      );
      setVipTransferEnabled(false);
      setVipVehicle('luxury');
      setStep(requestedProp?.status === 'active' && prefill?.roomId ? 2 : 1);
      setError('');
      setSubmittedRef('');
    }
  }, [isOpen, prefill, properties]);

  if (!isOpen) return null;

  const property = properties.find((p) => p.id === propertyId) ?? properties[0];
  const selectedRoom = property.rooms.find((r) => r.id === selectedRoomId) ?? property.rooms[0];
  const ratePlan = RATE_PLANS.find((rp) => rp.id === ratePlanId) ?? RATE_PLANS[0];
  const nights = calculateNights(checkIn, checkOut);

  const normalizedPromo = promoCode.trim().toUpperCase();
  const matchedOffer = offers.find(
    (o) => o.active && o.code.toUpperCase() === normalizedPromo && (o.propertyId === 'all' || o.propertyId === property.id)
  );
  const discountFactor = matchedOffer ? 1 - matchedOffer.discountPercent / 100 : 1;

  const totalEtb = Math.round(selectedRoom.rackRateEtb * ratePlan.multiplier * discountFactor * nights * roomsCount);
  const totalUsd = Math.round(selectedRoom.rackRateUsd * ratePlan.multiplier * discountFactor * nights * roomsCount);

  const handlePropertyChange = (nextId: PropertyId) => {
    setPropertyId(nextId);
    const nextProp = properties.find((p) => p.id === nextId);
    if (nextProp && nextProp.rooms[0]) {
      const matched =
        selectedRoomType !== 'all'
          ? nextProp.rooms.find((r) => r.roomType === selectedRoomType)
          : undefined;
      setSelectedRoomId(matched?.id ?? nextProp.rooms[0].id);
    }
  };

  const handleRoomTypeChange = (nextType: 'all' | RoomType) => {
    setSelectedRoomType(nextType);
    if (nextType !== 'all') {
      const matched = property.rooms.find((r) => r.roomType === nextType);
      if (matched) setSelectedRoomId(matched.id);
    }
  };

  const handleNextStep1 = () => {
    if (property.status !== 'active') {
      setError(
        language === 'en'
          ? `${property.cityEn} hotel services are coming soon and not yet available for reservation.`
          : `የ${property.cityAm} ሆቴል አገልግሎት በቅርቡ ይጀመራል።`
      );
      return;
    }
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setError(
        language === 'en'
          ? 'Check-out date must be after the check-in date.'
          : 'የመውጫ ቀን ከመግቢያ ቀን በኋላ መሆን አለበት።'
      );
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2) {
      setError(language === 'en' ? 'Please enter the primary guest full name.' : 'እባክዎ ሙሉ ስምዎን ያስገቡ።');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError(language === 'en' ? 'Please enter a valid email address.' : 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ።');
      return;
    }
    if (guestPhone.trim().length < 6) {
      setError(language === 'en' ? 'Please enter a contact phone number.' : 'እባክዎ ስልክ ቁጥርዎን ያስገቡ።');
      return;
    }

    const prefix =
      property.id === 'bahir-dar' ? 'NVH-BD' : property.id === 'gondar' ? 'NVH-GD' : 'NVH-DT';
    const refCode = generateCode(prefix);

    const vipLabel = vipVehicle === 'toyota_land_cruiser' ? 'Toyota Land Cruiser' : 'Luxury';
    const combinedSpecialRequests = [
      vipTransferEnabled ? `VIP Airport Transfer: ${vipLabel}` : '',
      specialRequests.trim(),
    ]
      .filter(Boolean)
      .join(' · ');

    const enquiry: ReservationEnquiry = {
      id: `res-${Date.now()}`,
      referenceCode: refCode,
      propertyId: property.id,
      roomId: selectedRoom.id,
      roomName: selectedRoom.nameEn,
      ratePlanId: ratePlan.id,
      ratePlanName: ratePlan.nameEn,
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      roomsCount,
      promoCode: matchedOffer ? matchedOffer.code : undefined,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      vipAirportTransfer: vipTransferEnabled ? vipVehicle : undefined,
      specialRequests: combinedSpecialRequests || undefined,
      displayCurrency: currency,
      quotedTotalEtb: totalEtb,
      quotedTotalUsd: totalUsd,
      status: 'pending_pms',
      paymentStatus: 'unpaid_enquiry',
      source: 'Direct Website',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    onSubmitEnquiry(enquiry);
    setSubmittedRef(refCode);
    setError('');
    setStep(4);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E30]/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Reservation Enquiry Engine"
    >
      <div className="bg-[#FFFFFF] text-[#252525] w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl border border-[#102A43]/15">
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-[#102A43] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium">
              {language === 'en' ? 'Reservation Enquiry' : 'የቆይታ ጥያቄ'}
            </h2>
            <p className="text-xs text-[#F8F6F1]/70 mt-0.5">
              {language === 'en'
                ? 'Step ' + step + ' of 3 · Pending PMS Verification'
                : 'ደረጃ ' + Math.min(step, 3) + ' ከ 3 · በሆቴሉ የሚረጋገጥ'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="p-2 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Direct Booking Benefits Notice */}
        <div className="bg-[#F8F6F1] border-b border-[#102A43]/10 px-6 py-3 flex items-start gap-2.5 text-xs text-[#5F666D]">
          <Info className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
          <span>
            {language === 'en'
              ? 'Benefits of direct booking: Free airport transfer and Express check-in / Late Check-Out.'
              : 'የቀጥታ ቦኪንግ ጥቅሞች፡ ነፃ የአየር ማረፊያ ትራንስፖርት እና ፈጣን ቼክ-ኢን / ዘግይቶ ቼክ-አውት።'}
          </span>
        </div>

        <div className="p-6 lg:p-8">
          {/* Step 1: Dates & Property */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Destination Hotel' : 'ሆቴል ይምረጡ'}
                  </span>
                  <select
                    value={propertyId}
                    onChange={(e) => handlePropertyChange(e.target.value as PropertyId)}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    {properties.map((p) => (
                      <option key={p.id} value={p.id} disabled={p.status !== 'active'}>
                        {language === 'en' ? p.nameEn : p.nameAm}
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
                    {language === 'en' ? 'Check-in Date' : 'መግቢያ ቀን'}
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none tabular-nums"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Check-out Date' : 'መውጫ ቀን'}
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <label className="col-span-2 md:col-span-1 block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Room Type' : 'የክፍል ዓይነት'}
                  </span>
                  <select
                    value={selectedRoomType}
                    onChange={(e) => handleRoomTypeChange(e.target.value as 'all' | RoomType)}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    <option value="all">{language === 'en' ? 'All Room Types' : 'ሁሉም ክፍሎች'}</option>
                    <option value="single">{language === 'en' ? 'Single Room' : 'ሲንግል ክፍል'}</option>
                    <option value="king">{language === 'en' ? 'King Room' : 'ኪንግ ክፍል'}</option>
                    <option value="twin">{language === 'en' ? 'Twin Room' : 'ትዊን ክፍል'}</option>
                    <option value="queen">{language === 'en' ? 'Queen Room' : 'ኩዊን ክፍል'}</option>
                    <option value="suite">{language === 'en' ? 'Suite Room' : 'ስዊት ክፍል'}</option>
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Adults' : 'አዋቂዎች'}
                  </span>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Children' : 'ሕፃናት'}
                  </span>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    {[0, 1, 2, 3].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Rooms' : 'ክፍሎች'}
                  </span>
                  <select
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Promo / Corp Code' : 'የቅናሽ ኮድ'}
                  </span>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="NILEDIRECT"
                    className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm uppercase focus:border-[#C5A46D] focus:outline-none"
                  />
                </label>
              </div>

              {error && <p className="text-sm text-red-700">{error}</p>}

              <div className="pt-4 border-t border-[#102A43]/10 flex items-center justify-between">
                <span className="text-sm text-[#5F666D] tabular-nums">
                  {nights} {language === 'en' ? (nights === 1 ? 'night' : 'nights') : 'ሌሊት'} ·{' '}
                  {language === 'en' ? property.cityEn : property.cityAm}
                </span>
                <button
                  type="button"
                  onClick={handleNextStep1}
                  className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3 text-sm font-medium hover:bg-[#1E3E5C] cursor-pointer"
                >
                  {language === 'en' ? 'Select Room & Rate' : 'ክፍል እና ተመን ይምረጡ'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Room & Rate Plan */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="font-display text-xl text-[#102A43]">
                    {language === 'en'
                      ? `Published Room Categories — ${property.cityEn}`
                      : `የክፍል ዓይነቶች — ${property.cityAm}`}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F6F1] border border-[#102A43]/10">
                    {(
                      [
                        { id: 'all', labelEn: 'All', labelAm: 'ሁሉም' },
                        { id: 'single', labelEn: 'Single', labelAm: 'ሲንግል' },
                        { id: 'king', labelEn: 'King', labelAm: 'ኪንግ' },
                        { id: 'twin', labelEn: 'Twin', labelAm: 'ትዊን' },
                        { id: 'queen', labelEn: 'Queen', labelAm: 'ኩዊን' },
                        { id: 'suite', labelEn: 'Suite', labelAm: 'ስዊት' },
                      ] as const
                    ).map((rt) => (
                      <button
                        key={rt.id}
                        type="button"
                        onClick={() => handleRoomTypeChange(rt.id)}
                        className={`px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                          selectedRoomType === rt.id
                            ? 'bg-[#102A43] text-white'
                            : 'text-[#5F666D] hover:text-[#102A43]'
                        }`}
                      >
                        {language === 'en' ? rt.labelEn : rt.labelAm}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  {(selectedRoomType === 'all'
                    ? property.rooms
                    : property.rooms.filter((r) => r.roomType === selectedRoomType).length > 0
                    ? property.rooms.filter((r) => r.roomType === selectedRoomType)
                    : property.rooms
                  ).map((room) => {
                    const selected = room.id === selectedRoom.id;
                    return (
                      <div
                        key={room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 border cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#C5A46D] bg-[#F8F6F1]'
                            : 'border-[#102A43]/12 hover:border-[#102A43]/30'
                        }`}
                      >
                        <div className="sm:col-span-4 aspect-[4/3] overflow-hidden bg-[#102A43]/5">
                          <HotelImage
                            src={room.image}
                            alt={language === 'en' ? room.nameEn : room.nameAm}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="sm:col-span-8 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-display text-xl text-[#102A43]">
                                {language === 'en' ? room.nameEn : room.nameAm}
                              </h4>
                              <div className="text-right shrink-0">
                                <div className="font-mono text-sm font-semibold text-[#102A43] tabular-nums">
                                  {formatMoney(room.rackRateEtb, room.rackRateUsd, currency)}
                                </div>
                                <div className="text-[11px] text-[#5F666D]">
                                  {language === 'en' ? 'per night (rack)' : 'በሌሊት'}
                                </div>
                              </div>
                            </div>
                            <p className="text-xs text-[#5F666D] mt-1">
                              {room.sizeSqm} m² · {language === 'en' ? room.bedTypeEn : room.bedTypeAm} ·{' '}
                              {language === 'en' ? `Up to ${room.maxAdults} adults` : `እስከ ${room.maxAdults} አዋቂ`}
                            </p>
                            <p className="text-sm text-[#252525]/80 mt-2">
                              {language === 'en' ? room.descriptionEn : room.descriptionAm}
                            </p>
                          </div>
                          <div className="mt-3 text-xs font-medium text-[#A68650]">
                            {selected
                              ? language === 'en'
                                ? 'Selected category'
                                : 'የተመረጠ ክፍል'
                              : language === 'en'
                              ? 'Click to select'
                              : 'ለመምረጥ ይጫኑ'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl text-[#102A43] mb-3">
                  {language === 'en' ? 'Choose Rate Plan' : 'የተመን ዓይነት ይምረጡ'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {RATE_PLANS.map((rp) => {
                    const active = rp.id === ratePlanId;
                    return (
                      <button
                        key={rp.id}
                        type="button"
                        onClick={() => setRatePlanId(rp.id)}
                        className={`text-left p-4 border cursor-pointer transition-colors ${
                          active
                            ? 'border-[#C5A46D] bg-[#F8F6F1]'
                            : 'border-[#102A43]/12 hover:border-[#102A43]/30'
                        }`}
                      >
                        <div className="text-sm font-semibold text-[#102A43]">
                          {language === 'en' ? rp.nameEn : rp.nameAm}
                        </div>
                        <p className="text-xs text-[#5F666D] mt-1 leading-relaxed">
                          {language === 'en' ? rp.descriptionEn : rp.descriptionAm}
                        </p>
                        <div className="font-mono text-xs text-[#102A43] mt-3 tabular-nums">
                          {formatMoney(
                            selectedRoom.rackRateEtb * rp.multiplier * discountFactor,
                            selectedRoom.rackRateUsd * rp.multiplier * discountFactor,
                            currency
                          )}{' '}
                          / {language === 'en' ? 'night' : 'ሌሊት'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#102A43]/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 text-sm text-[#5F666D] hover:text-[#102A43] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {language === 'en' ? 'Back' : 'ተመለስ'}
                </button>
                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <div className="text-[11px] text-[#5F666D]">
                      {language === 'en' ? `Estimated total (${nights} nights)` : `ግምታዊ ጠቅላላ (${nights} ሌሊት)`}
                    </div>
                    <div className="font-mono text-base font-semibold text-[#102A43] tabular-nums">
                      {formatMoney(totalEtb, totalUsd, currency)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3 text-sm font-medium hover:bg-[#1E3E5C] cursor-pointer"
                  >
                    {language === 'en' ? 'Guest Details' : 'የእንግዳ መረጃ'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Guest Details & Review */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-xl text-[#102A43]">
                  {language === 'en' ? 'Primary Guest Information' : 'የእንግዳ ዝርዝር መረጃ'}
                </h3>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Full Name *' : 'ሙሉ ስም *'}
                  </span>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Abebe Kebede"
                    className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Email Address *' : 'ኢሜይል አድራሻ *'}
                    </span>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Phone / WhatsApp *' : 'ስልክ ቁጥር *'}
                    </span>
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+251 91 ..."
                      className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="border border-[#102A43]/15 bg-[#F8F6F1] p-4 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={vipTransferEnabled}
                      onChange={(e) => setVipTransferEnabled(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#102A43] cursor-pointer"
                    />
                    <div>
                      <span className="text-xs font-semibold text-[#102A43] block">
                        {language === 'en'
                          ? 'VIP Luxury Airport Transfer'
                          : 'VIP የቅንጦት የአየር ማረፊያ ትራንስፖርት'}
                      </span>
                      <span className="text-[11px] text-[#5F666D] block mt-0.5">
                        {language === 'en'
                          ? 'Select your preferred chauffeur-driven vehicle for airport pickup.'
                          : 'ለአየር ማረፊያ መቀበያ የሚመርጡትን ተሽከርካሪ ይምረጡ።'}
                      </span>
                    </div>
                  </label>

                  {vipTransferEnabled && (
                    <div
                      role="radiogroup"
                      aria-label={language === 'en' ? 'VIP airport transfer vehicle' : 'የVIP ተሽከርካሪ ምርጫ'}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={vipVehicle === 'luxury'}
                        onClick={() => setVipVehicle('luxury')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          vipVehicle === 'luxury'
                            ? 'border-[#102A43] bg-white'
                            : 'border-[#102A43]/15 bg-white/60 hover:border-[#C5A46D]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#102A43]">
                            {language === 'en' ? 'Luxury' : 'ላግዥሪ (Luxury)'}
                          </span>
                          <span
                            className={`h-3.5 w-3.5 border rounded-full flex items-center justify-center ${
                              vipVehicle === 'luxury' ? 'border-[#102A43]' : 'border-[#102A43]/30'
                            }`}
                          >
                            {vipVehicle === 'luxury' && (
                              <span className="h-2 w-2 rounded-full bg-[#102A43]" />
                            )}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5F666D] mt-1">
                          {language === 'en'
                            ? 'Executive VIP luxury saloon with private chauffeur'
                            : 'ልዩ የቅንጦት ሴዳን ከግል ሹፌር ጋር'}
                        </p>
                      </button>

                      <button
                        type="button"
                        role="radio"
                        aria-checked={vipVehicle === 'toyota_land_cruiser'}
                        onClick={() => setVipVehicle('toyota_land_cruiser')}
                        className={`p-3 border text-left transition-colors cursor-pointer ${
                          vipVehicle === 'toyota_land_cruiser'
                            ? 'border-[#102A43] bg-white'
                            : 'border-[#102A43]/15 bg-white/60 hover:border-[#C5A46D]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#102A43]">
                            Toyota Land Cruiser
                          </span>
                          <span
                            className={`h-3.5 w-3.5 border rounded-full flex items-center justify-center ${
                              vipVehicle === 'toyota_land_cruiser'
                                ? 'border-[#102A43]'
                                : 'border-[#102A43]/30'
                            }`}
                          >
                            {vipVehicle === 'toyota_land_cruiser' && (
                              <span className="h-2 w-2 rounded-full bg-[#102A43]" />
                            )}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5F666D] mt-1">
                          {language === 'en'
                            ? 'VIP 4x4 executive SUV for spacious luggage & delegations'
                            : 'ሰፊ የVIP 4x4 ተሽከርካሪ ከግል ሹፌር ጋር'}
                        </p>
                      </button>
                    </div>
                  )}
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Arrival Details & Special Requests' : 'ተጨማሪ ጥያቄዎች'}
                  </span>
                  <textarea
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder={
                      language === 'en'
                        ? 'Flight number, airport pickup request, bedding preference...'
                        : 'የበረራ ቁጥር፣ የአየር ማረፊያ ትራንስፖርት ጥያቄ...'
                    }
                    className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </label>

                {error && <p className="text-sm text-red-700">{error}</p>}

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 text-sm text-[#5F666D] hover:text-[#102A43] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    {language === 'en' ? 'Back' : 'ተመለስ'}
                  </button>
                  <button
                    type="submit"
                    className="bg-[#102A43] text-white px-7 py-3 text-sm font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                  >
                    {language === 'en' ? 'Submit Reservation Enquiry' : 'የቆይታ ጥያቄ ላክ'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F8F6F1] p-6 border border-[#102A43]/10 space-y-4 h-fit">
                <h4 className="font-display text-xl text-[#102A43]">
                  {language === 'en' ? 'Enquiry Summary' : 'የጥያቄ ማጠቃለያ'}
                </h4>
                <div className="space-y-2.5 text-sm border-t border-b border-[#102A43]/10 py-4">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5F666D]">{language === 'en' ? 'Property' : 'ሆቴል'}</span>
                    <span className="font-medium text-right">{language === 'en' ? property.cityEn : property.cityAm}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5F666D]">{language === 'en' ? 'Room' : 'ክፍል'}</span>
                    <span className="font-medium text-right">{language === 'en' ? selectedRoom.nameEn : selectedRoom.nameAm}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5F666D]">{language === 'en' ? 'Rate Plan' : 'ተመን'}</span>
                    <span className="font-medium text-right">{language === 'en' ? ratePlan.nameEn : ratePlan.nameAm}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5F666D]">{language === 'en' ? 'Dates' : 'ቀናት'}</span>
                    <span className="font-mono text-xs tabular-nums">{checkIn} → {checkOut}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5F666D]">{language === 'en' ? 'Guests' : 'እንግዶች'}</span>
                    <span className="tabular-nums">{adults} / {children} · {roomsCount} rm</span>
                  </div>
                  {vipTransferEnabled && (
                    <div className="flex justify-between gap-2 text-[#102A43]">
                      <span className="text-[#5F666D]">
                        {language === 'en' ? 'VIP Airport Transfer' : 'VIP ትራንስፖርት'}
                      </span>
                      <span className="font-medium text-right">
                        {vipVehicle === 'toyota_land_cruiser' ? 'Toyota Land Cruiser' : 'Luxury'}
                      </span>
                    </div>
                  )}
                  {matchedOffer && (
                    <div className="flex justify-between gap-2 text-[#A68650]">
                      <span>{matchedOffer.code}</span>
                      <span className="tabular-nums">-{matchedOffer.discountPercent}%</span>
                    </div>
                  )}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#102A43]">
                    {language === 'en' ? 'Indicative Total' : 'ግምታዊ ጠቅላላ'}
                  </span>
                  <span className="font-mono text-lg font-semibold text-[#102A43] tabular-nums">
                    {formatMoney(totalEtb, totalUsd, currency)}
                  </span>
                </div>
                <p className="text-xs text-[#5F666D] leading-relaxed">
                  {language === 'en' ? ratePlan.cancellationEn : ratePlan.cancellationAm}
                </p>
              </div>
            </form>
          )}

          {/* Step 4: Enquiry Logged Confirmation */}
          {step === 4 && (
            <div className="py-6 text-center max-w-lg mx-auto space-y-4">
              <CheckCircle2 className="h-10 w-10 text-[#C5A46D] mx-auto" strokeWidth={1.5} />
              <h3 className="font-display text-3xl text-[#102A43]">
                {language === 'en' ? 'Enquiry Received' : 'ጥያቄዎ ደርሷል'}
              </h3>
              <p className="text-sm text-[#5F666D] leading-relaxed">
                {language === 'en'
                  ? 'Your reservation enquiry has been logged for review by our property reservation team. No payment has been taken and no room is confirmed until verified in the PMS.'
                  : 'የቆይታ ጥያቄዎ በሆቴሉ ሪሴፕሽን እንዲረጋገጥ ተመዝግቧል። ክፍያ አልተቆረጠም።'}
              </p>
              <div className="bg-[#F8F6F1] border border-[#102A43]/15 py-4 px-6 inline-block">
                <div className="text-[11px] text-[#5F666D]">
                  {language === 'en' ? 'Enquiry Reference' : 'የጥያቄ መለያ ቁጥር'}
                </div>
                <div className="font-mono text-xl font-semibold text-[#102A43] mt-1 tabular-nums">
                  {submittedRef}
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-[#102A43] text-white px-7 py-3 text-sm font-medium hover:bg-[#1E3E5C] cursor-pointer"
                >
                  {language === 'en' ? 'Return to Website' : 'ወደ ድረ-ገጹ ተመለስ'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
