import React from 'react';
import { Award, BookOpen, Calculator, ClipboardCheck, Library } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { getNavLabel, NAV_IDS, type NavSectionId } from './HeaderNav';

interface MobileBottomNavProps {
  locale: Locale;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const TAB_ICONS: Record<NavSectionId, React.ComponentType<{ className?: string }>> = {
  inicio: BookOpen,
  'simulador-certificacao': Award,
  'calculadora-roi': Calculator,
  'checklist-lmr': ClipboardCheck,
  'fontes-oficiais': Library,
};

function getShortLabel(locale: Locale, id: NavSectionId): string {
  const nav = TRANSLATIONS[locale].nav;
  switch (id) {
    case 'inicio':
      return nav.homeShort;
    case 'simulador-certificacao':
      return nav.simulatorShort;
    case 'calculadora-roi':
      return nav.calculatorShort;
    case 'checklist-lmr':
      return nav.checklistShort;
    case 'fontes-oficiais':
      return nav.sourcesShort;
  }
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  locale,
  activeSection,
  onNavigate,
}) => {
  return (
    <nav
      aria-label={TRANSLATIONS[locale].nav.mobileBottomNavAria}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1F2937]/12 h-[60px] px-1"
    >
      <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
        {NAV_IDS.map((id) => {
          const Icon = TAB_ICONS[id];
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={getNavLabel(locale, id)}
              className={`flex flex-col items-center justify-center min-h-[44px] rounded-lg transition-colors cursor-pointer ${
                isActive ? 'text-[#1B4332] font-semibold' : 'text-[#1F2937]/70 hover:text-[#1B4332]'
              }`}
            >
              <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-[#D97706]' : ''}`} />
              <span className="text-[10px] mt-1 leading-none whitespace-nowrap">
                {getShortLabel(locale, id)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
