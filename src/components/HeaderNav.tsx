import React, { useEffect, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LOCALE_OPTIONS, TRANSLATIONS, type Locale } from '../i18n/translations';
import { AgroLogo } from './AgroLogo';

export type NavSectionId =
  | 'inicio'
  | 'simulador-certificacao'
  | 'calculadora-roi'
  | 'checklist-lmr'
  | 'fontes-oficiais';

export const NAV_IDS: NavSectionId[] = [
  'inicio',
  'simulador-certificacao',
  'calculadora-roi',
  'checklist-lmr',
  'fontes-oficiais',
];

export function getNavLabel(locale: Locale, id: NavSectionId): string {
  const nav = TRANSLATIONS[locale].nav;
  switch (id) {
    case 'inicio':
      return nav.home;
    case 'simulador-certificacao':
      return nav.simulator;
    case 'calculadora-roi':
      return nav.calculator;
    case 'checklist-lmr':
      return nav.checklist;
    case 'fontes-oficiais':
      return nav.sources;
  }
}

interface HeaderNavProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  locale,
  onChangeLocale,
  activeSection,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tNav = TRANSLATIONS[locale].nav;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleSelect = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-[72px] flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="rounded-lg focus-visible:outline-2 shrink-0 text-left cursor-pointer"
        >
          <AgroLogo />
        </button>

        {/* Zone 2: 5 Main Navigation Tabs (Desktop xl+) */}
        <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {NAV_IDS.map((id) => {
            const isActive = activeSection === id;
            const label = getNavLabel(locale, id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[13px] 2xl:text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1B4332] border-[#D97706] font-semibold'
                    : 'text-[#1F2937]/80 border-transparent hover:text-[#1B4332] hover:border-[#1B4332]/30'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (PT/EN/FR/DE/ES) + Mobile Menu Button (< xl) */}
        <div className="flex items-center gap-2 shrink-0">
          {(() => {
            const activeOpt =
              LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];
            return (
              <div className="relative inline-flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#1F2937]/20 bg-white text-xs font-semibold text-[#1B4332] hover:border-[#1B4332]/45 focus-within:ring-2 focus-within:ring-[#1B4332] transition-colors">
                <Globe className="w-3.5 h-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{activeOpt.shortLabel}</span>
                <span className="hidden sm:inline whitespace-nowrap">
                  {activeOpt.shortLabel} · {activeOpt.nativeName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#1F2937]/60 shrink-0" aria-hidden="true" />
                <select
                  aria-label={tNav.languageAria}
                  data-testid="language-selector"
                  value={locale}
                  onChange={(e) => onChangeLocale(e.target.value as Locale)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                >
                  {LOCALE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.shortLabel} · {opt.nativeName}
                    </option>
                  ))}
                </select>
              </div>
            );
          })()}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? tNav.closeMenu : tNav.menu}
            className="xl:hidden inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] min-w-[44px] rounded-lg border border-[#1B4332]/25 bg-white text-[#1B4332] text-xs font-semibold hover:bg-[#1B4332]/5 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{mobileMenuOpen ? tNav.closeMenu : tNav.menu}</span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile/Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu de navegação móvel"
          className="xl:hidden bg-white border-t border-[#1F2937]/10 shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_IDS.map((id) => {
              const isActive = activeSection === id;
              const label = getNavLabel(locale, id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 min-h-[44px] rounded-lg text-sm font-medium text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1B4332] text-white font-semibold'
                      : 'text-[#1F2937] hover:bg-[#F9F8F6]'
                  }`}
                >
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
