import React, { createContext, useContext } from 'react';
import type { Locale } from './translations';

export const LocaleContext = createContext<Locale>('pt');

export const LocaleProvider: React.FC<{ locale: Locale; children: React.ReactNode }> = ({
  locale,
  children,
}) => <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;

export function useLocale(): Locale {
  return useContext(LocaleContext);
}
