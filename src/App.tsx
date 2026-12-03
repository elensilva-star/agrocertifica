import { useEffect, useState } from 'react';
import { ArrowLeft, Info, MessageSquareText } from 'lucide-react';
import { AgroLogo } from './components/AgroLogo';
import { AuditChecklist } from './components/AuditChecklist';
import { CertificationSimulator } from './components/CertificationSimulator';
import { CoffeeStandardsGuide } from './components/CoffeeStandardsGuide';
import { ConsultationModal } from './components/ConsultationModal';
import { FairTradeCalculator } from './components/FairTradeCalculator';
import { GlossarySection } from './components/GlossarySection';
import {
  getNavLabel,
  HeaderNav,
  NAV_IDS,
  type NavSectionId,
} from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfficialSources } from './components/OfficialSources';
import { PillarArticleSection } from './components/PillarArticleSection';
import { ProfileSelector } from './components/ProfileSelector';
import { LocaleProvider } from './i18n/LocaleContext';
import {
  TRANSLATIONS,
  type Locale,
  type ProducerProfileId,
} from './i18n/translations';
import type {
  RoiContextSnapshot,
  SimulatorContextSnapshot,
} from './utils/consultationContext';

export default function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [activeTab, setActiveTab] = useState<NavSectionId>('inicio');
  const [selectedProfile, setSelectedProfile] = useState<ProducerProfileId>('small');

  const [simSnapshot, setSimSnapshot] = useState<SimulatorContextSnapshot | undefined>(
    undefined,
  );
  const [roiSnapshot, setRoiSnapshot] = useState<RoiContextSnapshot | undefined>(
    undefined,
  );
  const [consultModalOpen, setConsultModalOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : locale;
  }, [locale]);

  const handleNavigateTab = (tab: NavSectionId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToArticle = () => {
    if (activeTab !== 'inicio') {
      setActiveTab('inicio');
      setTimeout(() => {
        document.getElementById('artigo-pilar')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById('artigo-pilar')?.scrollIntoView({ behavior: 'smooth' });
  };

  const tTabs = TRANSLATIONS[locale].tabs;
  const tFooter = TRANSLATIONS[locale].footer;
  const tConsult = TRANSLATIONS[locale].consultation;
  const activeProfileTitle = TRANSLATIONS[locale].profiles.items[selectedProfile].title;

  const renderTabBanner = (subtitle: string) => (
    <div className="no-print bg-white/70 border-b border-[#1F2937]/10 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-medium text-[#1F2937]/80">{subtitle}</p>
        <button
          type="button"
          onClick={() => handleNavigateTab('inicio')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B4332] hover:text-[#D97706] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{tTabs.backToGuide}</span>
        </button>
      </div>
    </div>
  );

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1F2937] pb-24 md:pb-0">
      <HeaderNav
        locale={locale}
        onChangeLocale={setLocale}
        activeSection={activeTab}
        onNavigate={handleNavigateTab}
      />

      <main className="flex-1">
        {activeTab === 'inicio' && (
          <>
            <HeroSection
              locale={locale}
              onNavigateTab={handleNavigateTab}
              onScrollToArticle={handleScrollToArticle}
            />
            <div
              data-testid="hero-legal-disclaimer"
              className="bg-white/90 border-b border-[#1F2937]/10 py-3.5"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-2.5 text-xs sm:text-[13px] text-[#1F2937]/80 leading-relaxed">
                <Info className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{tFooter.legalDisclaimer}</p>
              </div>
            </div>
            <ProfileSelector
              locale={locale}
              selectedProfile={selectedProfile}
              onSelectProfile={setSelectedProfile}
            />
            <PillarArticleSection
              locale={locale}
              selectedProfile={selectedProfile}
              onNavigateTab={handleNavigateTab}
            />
            <CoffeeStandardsGuide locale={locale} />
            <GlossarySection locale={locale} />
          </>
        )}

        {activeTab === 'simulador-certificacao' && (
          <>
            {renderTabBanner(tTabs.simulatorIntro)}
            <CertificationSimulator
              locale={locale}
              onNavigateToCalculator={() => handleNavigateTab('calculadora-roi')}
              onSnapshotChange={setSimSnapshot}
              onOpenConsultation={() => setConsultModalOpen(true)}
            />
          </>
        )}

        {activeTab === 'calculadora-roi' && (
          <>
            {renderTabBanner(tTabs.calculatorIntro)}
            <FairTradeCalculator
              locale={locale}
              onRoiSnapshotChange={setRoiSnapshot}
              onOpenConsultation={() => setConsultModalOpen(true)}
            />
          </>
        )}

        {activeTab === 'checklist-lmr' && (
          <>
            {renderTabBanner(tTabs.checklistIntro)}
            <AuditChecklist locale={locale} />
          </>
        )}

        {activeTab === 'fontes-oficiais' && (
          <>
            {renderTabBanner(tTabs.sourcesIntro)}
            <OfficialSources locale={locale} />
          </>
        )}
      </main>

      <footer className="bg-white border-t border-[#1F2937]/12 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#1F2937]/10">
            <div className="md:col-span-5 space-y-3">
              <button
                type="button"
                data-testid="footer-logo-btn"
                onClick={() => handleNavigateTab('inicio')}
                className="rounded-lg focus-visible:outline-2 shrink-0 text-left cursor-pointer"
              >
                <AgroLogo size="footer" />
              </button>
              <p className="text-sm font-semibold text-[#1B4332]">{tFooter.consultancyTitle}</p>
              <p className="text-xs text-[#6F3E2C] font-medium">{tFooter.consultancySubtitle}</p>
            </div>

            <div className="md:col-span-7 flex flex-col sm:flex-row justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                  {tFooter.quickNav}
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {NAV_IDS.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => handleNavigateTab(id)}
                        className="text-[#1F2937]/80 hover:text-[#1B4332] hover:underline transition-colors cursor-pointer text-left"
                      >
                        {getNavLabel(locale, id)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="max-w-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                  {tFooter.referenceStandardsTitle}
                </p>
                <p className="mt-3 text-xs text-[#1F2937]/75 leading-relaxed">
                  {tFooter.disclaimer}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-3 text-xs text-[#1F2937]/65">
            <div
              data-testid="footer-legal-disclaimer"
              className="rounded-xl border border-[#1B4332]/15 bg-[#F9F8F6] px-4 py-3.5 text-xs text-[#1F2937]/85 leading-relaxed"
            >
              <p>{tFooter.legalDisclaimer}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1">
              <p>© 2026 AgroCertifica — {tFooter.consultancyTitle}</p>
              <p>PT · EN · FR · DE · ES · IT</p>
            </div>
            <p
              data-testid="footer-research-note"
              className="text-[11px] sm:text-xs text-[#1F2937]/70 leading-relaxed"
            >
              {tFooter.researchNote}
            </p>
          </div>
        </div>
      </footer>

      {/* Discreet Floating "Falar com Consultor" Button (localized per active language) */}
      {!consultModalOpen && (
        <button
          type="button"
          data-testid="floating-consult-btn"
          onClick={() => setConsultModalOpen(true)}
          aria-label={tConsult.floatingBtn}
          className="no-print fixed bottom-20 right-3 sm:right-5 md:bottom-5 md:right-6 z-40 inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 min-h-[44px] rounded-full bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold shadow-lg border border-[#D97706]/50 transition-colors cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
          <span className="sm:hidden">{tConsult.floatingBtnShort}</span>
          <span className="hidden sm:inline">{tConsult.floatingBtn}</span>
        </button>
      )}

      <ConsultationModal
        locale={locale}
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        contextData={{
          activeProfileHome: activeProfileTitle,
          simulator: simSnapshot,
          roi: roiSnapshot,
        }}
      />

      <MobileBottomNav
        locale={locale}
        activeSection={activeTab}
        onNavigate={handleNavigateTab}
      />
      </div>
    </LocaleProvider>
  );
}
