import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { AppView, Currency, Language, Property, PropertyId } from '../types/hospitality.ts';
import { UI_COPY } from '../data/translations.ts';

interface FooterProps {
  properties: Property[];
  language: Language;
  currency: Currency;
  onCurrencyChange: (cur: Currency) => void;
  onNavigate: (view: AppView, propertyId?: PropertyId) => void;
  onOpenBooking: (propertyId?: PropertyId) => void;
}

export function Footer({
  properties,
  language,
  currency,
  onCurrencyChange,
  onNavigate,
  onOpenBooking,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const t = UI_COPY[language];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(language === 'en' ? 'Please enter a valid email address.' : 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ።');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#102A43] text-[#F8F6F1]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3">
              <img
                src="/assets/aistudio/Abstract_Navy_Globe_with_Orange_Sun_250505fb.png"
                alt="ናይል ቪው ሆቴል logo"
                className="h-10 w-10 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <span className="font-display text-2xl font-semibold tracking-tight text-white">
                {t.brand}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#F8F6F1]/75 max-w-sm">
              {language === 'en'
                ? 'Modern Ethiopian hospitality across Bahir Dar, Gondar, and Debre Tabor. Thoughtful spaces, regional dining, and direct guest support.'
                : 'በባህር ዳር፣ ጎንደር እና ደብረ ታቦር ዘመናዊ የኢትዮጵያ መስተንግዶ። ምቹ ክፍሎች፣ ጣፋጭ ምግቦች እና ቀጥተኛ የእንግዳ ድጋፍ።'}
            </p>
            <div className="pt-2 text-xs text-[#C5A46D] tracking-wide">
              reservations@nileviewhotels.com
            </div>
          </div>

          {/* Properties */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A46D]">
              {t.nav.hotels}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6F1]/80">
              {properties.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('property', p.id)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {language === 'en' ? p.cityEn : p.cityAm}
                    {p.status === 'coming_soon' && (
                      <span className="text-[11px] text-[#C5A46D] ml-1.5">
                        ({language === 'en' ? 'Coming Soon' : 'በቅርቡ'})
                      </span>
                    )}
                    <span className="block text-xs text-[#F8F6F1]/55 mt-0.5 tabular-nums">
                      {p.status === 'coming_soon'
                        ? language === 'en'
                          ? 'Pre-opening'
                          : 'በቅርቡ የሚከፈት'
                        : p.phone}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A46D]">
              {language === 'en' ? 'Platform' : 'አገልግሎቶች'}
            </h3>
            <ul className="space-y-2 text-sm text-[#F8F6F1]/80">
              <li>
                <button type="button" onClick={() => onOpenBooking()} className="hover:text-white cursor-pointer">
                  {t.nav.bookNow}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('rooms')} className="hover:text-white cursor-pointer">
                  {t.nav.rooms}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-white cursor-pointer">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-white cursor-pointer">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admin')} className="hover:text-[#C5A46D] cursor-pointer">
                  {t.nav.admin}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A46D]">
              {t.sections.footerNewsletterTitle}
            </h3>
            {subscribed ? (
              <div className="flex items-start gap-2 text-sm text-[#F8F6F1]/90 py-2">
                <Check className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>{t.sections.subscribed}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="flex border-b border-white/25 focus-within:border-[#C5A46D] transition-colors">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.sections.footerNewsletterPlaceholder}
                    aria-label={t.sections.footerNewsletterPlaceholder}
                    className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label={t.sections.subscribe}
                    className="px-2 text-[#C5A46D] hover:text-white cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="text-xs text-[#f0b4a2]">{error}</p>}
              </form>
            )}
            <p className="text-xs text-[#F8F6F1]/50 pt-2">
              {language === 'en'
                ? 'Bahir Dar · Gondar · Debre Tabor, Ethiopia'
                : 'ባህር ዳር · ጎንደር · ደብረ ታቦር፣ ኢትዮጵያ'}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F6F1]/55">
          <div>
            © {new Date().getFullYear()} Nile View Hotels.{' '}
            {language === 'en' ? 'All rights reserved.' : 'መብቱ በሕግ የተጠበቀ ነው።'}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="inline-flex items-center border border-white/20 p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => onCurrencyChange('ETB')}
                className={`px-2 py-0.5 cursor-pointer transition-colors ${
                  currency === 'ETB' ? 'bg-[#C5A46D] text-[#102A43] font-semibold' : 'text-white/75 hover:text-white'
                }`}
              >
                ETB (Birr)
              </button>
              <button
                type="button"
                onClick={() => onCurrencyChange('USD')}
                className={`px-2 py-0.5 cursor-pointer transition-colors ${
                  currency === 'USD' ? 'bg-[#C5A46D] text-[#102A43] font-semibold' : 'text-white/75 hover:text-white'
                }`}
              >
                USD
              </button>
            </div>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
              {language === 'en' ? 'Privacy Policy' : 'የግላዊነት ፖሊሲ'}
            </button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
              {language === 'en' ? 'Terms & Conditions' : 'ደንቦች እና ሁኔታዎች'}
            </button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
              {language === 'en' ? 'Cancellation Policy' : 'የስረዛ ፖሊሲ'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-[#C5A46D] hover:text-white font-medium cursor-pointer"
            >
              {t.nav.admin}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
