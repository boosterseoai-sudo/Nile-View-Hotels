import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type {
  GuestServiceRequest,
  Language,
  Property,
  PropertyId,
  ServiceCategory,
} from '../types/hospitality.ts';
import { DEPARTMENT_BY_SERVICE } from '../data/hotelsData.ts';
import { generateCode } from '../lib/format.ts';

interface GuestServicesPageProps {
  properties: Property[];
  language: Language;
  onSubmitRequest: (req: GuestServiceRequest) => void;
}

const SERVICE_OPTIONS: { id: ServiceCategory; en: string; am: string }[] = [
  { id: 'digital_checkin', en: 'Digital Check-In Request', am: 'ዲጂታል ቼክ-ኢን ጥያቄ' },
  { id: 'airport_transfer', en: 'Airport Transfer Request', am: 'የአየር ማረፊያ ትራንስፖርት' },
  { id: 'room_service', en: 'Room Service Request', am: 'የክፍል ውስጥ ምግብ/አገልግሎት' },
  { id: 'laundry', en: 'Laundry Service Request', am: 'የልብስ ማጠብ አገልግሎት' },
  { id: 'dining', en: 'Restaurant & Dining Enquiry', am: 'የሬስቶራንት እና እራት ጥያቄ' },
  { id: 'general', en: 'General Hotel Enquiry', am: 'አጠቃላይ የሆቴል ጥያቄ' },
  { id: 'complaint', en: 'Service Feedback & Complaint', am: 'ቅሬታ እና አስተያየት' },
];

export function GuestServicesPage({ properties, language, onSubmitRequest }: GuestServicesPageProps) {
  const [propertyId, setPropertyId] = useState<PropertyId>('bahir-dar');
  const [category, setCategory] = useState<ServiceCategory>('digital_checkin');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<{ code: string; department: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2 || details.trim().length < 5) {
      setError(
        language === 'en'
          ? 'Please enter your name and describe your request.'
          : 'እባክዎ ስምዎን እና የጥያቄዎን ዝርዝር ያስገቡ።'
      );
      return;
    }

    const department = DEPARTMENT_BY_SERVICE[category];
    const code = generateCode('GSR');

    const newReq: GuestServiceRequest = {
      id: `srv-${Date.now()}`,
      ticketCode: code,
      propertyId,
      category,
      department,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim() || undefined,
      roomNumber: roomNumber.trim() || 'Arrival — Pending',
      details: details.trim(),
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    onSubmitRequest(newReq);
    setSubmittedTicket({ code, department });
    setError('');
    setGuestName('');
    setGuestEmail('');
    setRoomNumber('');
    setDetails('');
  };

  return (
    <div className="bg-[#F8F6F1] pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#A68650] mb-3">
            {language === 'en' ? 'Digital Guest Services' : 'ዲጂታል የእንግዳ አገልግሎት'}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-medium text-[#102A43]">
            {language === 'en'
              ? 'Requests routed directly to your hotel team.'
              : 'ጥያቄዎ በቀጥታ ወደሚመለከተው የሆቴል ክፍል ይላካል።'}
          </h1>
          <p className="mt-4 text-base text-[#5F666D] leading-relaxed">
            {language === 'en'
              ? 'Submit pre-arrival check-in details, airport pickups, housekeeping requests, or feedback. Each ticket is automatically assigned to the right department in the centralized operations dashboard.'
              : 'የቼክ-ኢን መረጃ፣ የአየር ማረፊያ ትራንስፖርት፣ የልብስ ማጠብ ወይም አስተያየትዎን ያቅርቡ። እያንዳንዱ ጥያቄ ወደሚመለከተው ክፍል በራሱ ይመደባል።'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-[#102A43]/10 p-7 lg:p-8">
            {submittedTicket ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-[#C5A46D] mx-auto" strokeWidth={1.5} />
                <h2 className="font-display text-3xl text-[#102A43]">
                  {language === 'en' ? 'Request Routed' : 'ጥያቄዎ ተልኳል'}
                </h2>
                <p className="text-sm text-[#5F666D]">
                  {language === 'en'
                    ? `Ticket ${submittedTicket.code} has been assigned to the ${submittedTicket.department} team.`
                    : `ትኬት ${submittedTicket.code} ለ${submittedTicket.department} ክፍል ተመድቧል።`}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedTicket(null)}
                  className="bg-[#102A43] text-white px-6 py-2.5 text-sm font-medium cursor-pointer"
                >
                  {language === 'en' ? 'Submit Another Request' : 'ሌላ ጥያቄ ያቅርቡ'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Property' : 'ሆቴል'}
                    </span>
                    <select
                      value={propertyId}
                      onChange={(e) => setPropertyId(e.target.value as PropertyId)}
                      className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    >
                      {properties.map((p) => (
                        <option key={p.id} value={p.id} disabled={p.status !== 'active'}>
                          {language === 'en' ? p.nameEn : p.nameAm}
                          {p.status === 'coming_soon'
                            ? language === 'en'
                              ? ' (Coming Soon — Not Operational)'
                              : ' (በቅርቡ — ገና አልተጀመረም)'
                            : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Service Category' : 'የአገልግሎት ዓይነት'}
                    </span>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                      className="w-full border border-[#102A43]/20 bg-white px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {language === 'en' ? opt.en : opt.am}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="text-xs text-[#5F666D] border-b border-[#102A43]/10 pb-3">
                  {language === 'en' ? 'Automatically routed to: ' : 'የሚላክበት ክፍል: '}
                  <span className="font-semibold text-[#102A43]">{DEPARTMENT_BY_SERVICE[category]}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Guest Full Name *' : 'ሙሉ ስም *'}
                    </span>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#102A43]">
                      {language === 'en' ? 'Room Number (if checked in)' : 'የክፍል ቁጥር'}
                    </span>
                    <input
                      type="text"
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="e.g. 204 or Pre-arrival"
                      className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Email (optional for confirmation)' : 'ኢሜይል'}
                  </span>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#102A43]">
                    {language === 'en' ? 'Request Details *' : 'የጥያቄ ዝርዝር *'}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      language === 'en'
                        ? 'Share flight details, meal preferences, pickup time, or room request...'
                        : 'የበረራ መረጃ፣ የምግብ ምርጫ ወይም የክፍል ጥያቄዎን ይግለጹ...'
                    }
                    className="w-full border border-[#102A43]/20 px-3 py-2.5 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </label>

                {error && <p className="text-sm text-red-700">{error}</p>}

                <button
                  type="submit"
                  className="bg-[#102A43] text-white px-7 py-3 text-sm font-semibold hover:bg-[#1E3E5C] cursor-pointer"
                >
                  {language === 'en' ? 'Submit Service Request' : 'ጥያቄውን ላክ'}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#102A43] text-white p-7 space-y-4">
              <h2 className="font-display text-2xl">
                {language === 'en' ? 'Department Routing' : 'የክፍል አመዳደብ'}
              </h2>
              <ul className="space-y-3 text-sm text-[#F8F6F1]/80 divide-y divide-white/10">
                <li className="pt-2 flex justify-between">
                  <span>{language === 'en' ? 'Digital Check-In' : 'ዲጂታል ቼክ-ኢን'}</span>
                  <span className="text-[#C5A46D]">Front Office</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span>{language === 'en' ? 'Airport Transfers' : 'የአየር ማረፊያ ትራንስፖርት'}</span>
                  <span className="text-[#C5A46D]">Concierge</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span>{language === 'en' ? 'Room Service & Dining' : 'የክፍል ውስጥ ምግብ'}</span>
                  <span className="text-[#C5A46D]">Food & Beverage</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span>{language === 'en' ? 'Laundry & Pressing' : 'ልብስ ማጠብ'}</span>
                  <span className="text-[#C5A46D]">Housekeeping</span>
                </li>
                <li className="pt-3 flex justify-between">
                  <span>{language === 'en' ? 'Complaints & Feedback' : 'ቅሬታ እና አስተያየት'}</span>
                  <span className="text-[#C5A46D]">Management</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
