import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import type { AppView, Language, PropertyId } from '../types/hospitality.ts';
import { UI_COPY, LANGUAGE_OPTIONS } from '../data/translations.ts';

interface HeaderProps {
  activeView: AppView;
  language: Language;
  onNavigate: (view: AppView, propertyId?: PropertyId) => void;
  onLanguageChange: (lang: Language) => void;
}

const SHORT_LANG_CODE: Record<Language, string> = {
  en: 'EN',
  am: 'አማ',
  om: 'OM',
  ti: 'ትግ',
};

export function Header({
  activeView,
  language,
  onNavigate,
  onLanguageChange,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen]);

  const isHeroOverlay = activeView === 'home' && !scrolled && !mobileOpen;

  const primaryLinks: { label: string; view: AppView }[] = [
    { label: t.nav.hotels, view: 'home' },
    { label: t.nav.rooms, view: 'rooms' },
    { label: t.nav.dining, view: 'dining' },
    { label: t.nav.experiences, view: 'experiences' },
    { label: t.nav.meetings, view: 'meetings' },
    { label: t.nav.offers, view: 'offers' },
    { label: t.nav.services, view: 'services' },
  ];

  const handleNavClick = (view: AppView) => {
    setMobileOpen(false);
    if (view === 'home') {
      onNavigate('home');
      setTimeout(() => {
        const el = document.getElementById('our-hotels');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    onNavigate(view);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 font-nav transition-colors duration-200 ${
        isHeroOverlay
          ? 'bg-gradient-to-b from-black/45 via-black/15 to-transparent text-white border-b border-white/10'
          : 'bg-[#FFFFFF]/96 backdrop-blur-md text-[#102A43] border-b border-[#102A43]/10'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand logo & Amharic wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <img
            src="/assets/aistudio/Abstract_Navy_Globe_with_Orange_Sun_250505fb.png"
            alt="ናይል ቪው ሆቴል logo"
            className="h-8 w-8 lg:h-9 lg:w-9 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <span className="font-nav text-lg lg:text-[21px] font-semibold tracking-tight">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: Clean single-line uppercase Playfair Display typography links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 font-nav text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.07em]"
        >
          {primaryLinks.map((item) => {
            const isActive = activeView === item.view && item.view !== 'home';
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                  isHeroOverlay
                    ? 'text-white/90 hover:text-[#C5A46D]'
                    : isActive
                    ? 'text-[#102A43]'
                    : 'text-[#5F666D] hover:text-[#102A43]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Language Icon & Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              aria-label="Select language"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-2 py-1.5 border text-[11px] font-medium uppercase tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isHeroOverlay
                  ? 'border-white/25 bg-black/20 text-white hover:border-[#C5A46D]'
                  : 'border-[#102A43]/15 bg-white text-[#102A43] hover:border-[#C5A46D]'
              }`}
            >
              <Globe className="h-3.5 w-3.5 text-[#C5A46D] shrink-0" />
              <span>{SHORT_LANG_CODE[language]}</span>
              <ChevronDown
                className={`h-3 w-3 shrink-0 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 mt-1.5 w-36 bg-white text-[#102A43] border border-[#102A43]/15 shadow-lg py-1 z-50"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const selected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onLanguageChange(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#102A43] text-white font-semibold'
                          : 'text-[#102A43] hover:bg-[#F8F6F1]'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          selected ? 'text-[#C5A46D]' : 'text-[#5F666D]'
                        }`}
                      >
                        {SHORT_LANG_CODE[opt.code]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden font-nav bg-[#FFFFFF] text-[#102A43] border-b border-[#102A43]/10 px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-[13px] font-medium uppercase tracking-[0.06em]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left py-1 cursor-pointer hover:text-[#C5A46D]"
            >
              {t.nav.home}
            </button>
            {primaryLinks.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className="text-left py-1 cursor-pointer hover:text-[#C5A46D]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('about');
              }}
              className="text-left py-1 cursor-pointer hover:text-[#C5A46D]"
            >
              {t.nav.about}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('contact');
              }}
              className="text-left py-1 cursor-pointer hover:text-[#C5A46D]"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
