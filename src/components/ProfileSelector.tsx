import React from 'react';
import { Building2, CheckCircle2, Tractor, Users } from 'lucide-react';
import { TRANSLATIONS, type Locale, type ProducerProfileId } from '../i18n/translations';

interface ProfileSelectorProps {
  locale: Locale;
  selectedProfile: ProducerProfileId;
  onSelectProfile: (profile: ProducerProfileId) => void;
}

const PROFILE_ORDER: ProducerProfileId[] = ['small', 'medium_large', 'cooperative'];

const PROFILE_ICONS: Record<
  ProducerProfileId,
  React.ComponentType<{ className?: string }>
> = {
  small: Tractor,
  medium_large: Building2,
  cooperative: Users,
};

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  locale,
  selectedProfile,
  onSelectProfile,
}) => {
  const t = TRANSLATIONS[locale].profiles;

  return (
    <section
      aria-labelledby="profile-selector-heading"
      className="py-10 sm:py-14 border-b border-[#1F2937]/10 bg-white/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            {t.sectionKicker}
          </p>
          <h2
            id="profile-selector-heading"
            className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance"
          >
            {t.sectionTitle}
          </h2>
          <p className="mt-2.5 text-base text-[#1F2937]/80 leading-relaxed">{t.sectionSubtitle}</p>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFILE_ORDER.map((id) => {
            const item = t.items[id];
            const Icon = PROFILE_ICONS[id];
            const isSelected = selectedProfile === id;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                data-testid={`profile-card-${id}`}
                onClick={() => onSelectProfile(id)}
                className={`text-left rounded-xl border p-5 sm:p-6 min-h-[160px] flex flex-col justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B4332] text-white border-[#1B4332] shadow-sm'
                    : 'bg-white text-[#1F2937] border-[#1F2937]/15 hover:border-[#1B4332]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/15 text-amber-300' : 'bg-[#F9F8F6] text-[#1B4332]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.activeTag}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-lg font-bold leading-snug">{item.title}</h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isSelected ? 'text-emerald-100' : 'text-[#6F3E2C]'
                    }`}
                  >
                    {item.scale}
                  </p>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isSelected ? 'text-white/90' : 'text-[#1F2937]/80'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <p
                  className={`mt-4 pt-3 border-t text-xs leading-relaxed ${
                    isSelected
                      ? 'border-white/15 text-amber-200'
                      : 'border-[#1F2937]/10 text-[#1B4332] font-medium'
                  }`}
                >
                  {item.eudrRule}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
