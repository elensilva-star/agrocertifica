import type { Locale } from '../i18n/translations';

export interface PtaxRates {
  usdSellBrl: number;
  eurSellBrl: number;
  quotedAt: string;
  checkedAt: string;
  source: 'bcb_live' | 'offline_fallback' | 'manual_override';
}

const LOCALE_MAP: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  it: 'it-IT',
};

const PTAX_MESSAGES: Record<Locale, { offlineRef: string; lastClose: string }> = {
  pt: { offlineRef: 'Referência Offline', lastClose: 'Último fechamento BCB' },
  en: { offlineRef: 'Offline Reference', lastClose: 'Latest BCB close' },
  fr: { offlineRef: 'Référence Hors Ligne', lastClose: 'Dernière clôture BCB' },
  de: { offlineRef: 'Offline-Referenz', lastClose: 'Letzter BCB-Schlusskurs' },
  es: { offlineRef: 'Referencia Offline', lastClose: 'Último cierre BCB' },
  it: { offlineRef: 'Riferimento Offline', lastClose: 'Ultima chiusura BCB' },
};

export function formatConsultTimestampPtBR(
  date: Date = new Date(),
  locale: Locale = 'pt',
): string {
  return date.toLocaleString(LOCALE_MAP[locale], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function createOfflineFallbackPtax(
  now: Date = new Date(),
  locale: Locale = 'pt',
): PtaxRates {
  return {
    usdSellBrl: 5.7,
    eurSellBrl: 6.15,
    quotedAt: PTAX_MESSAGES[locale].offlineRef,
    checkedAt: formatConsultTimestampPtBR(now, locale),
    source: 'offline_fallback',
  };
}

export const OFFLINE_FALLBACK_PTAX: PtaxRates = createOfflineFallbackPtax();

function formatBcbDate(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${mm}-${dd}-${yyyy}`;
}

export function buildBcbPtaxCurrencyUrl(
  currency: 'USD' | 'EUR',
  now: Date = new Date(),
): string {
  const start = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);
  const startStr = formatBcbDate(start);
  const endStr = formatBcbDate(now);
  return (
    `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/` +
    `CotacaoMoedaPeriodo(moeda=@moeda,dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)` +
    `?@moeda='${currency}'&@dataInicial='${startStr}'&@dataFinalCotacao='${endStr}'` +
    `&$top=5&$orderby=dataHoraCotacao%20desc&$format=json`
  );
}

interface BcbQuoteRow {
  cotacaoCompra?: number;
  cotacaoVenda?: number;
  dataHoraCotacao?: string;
  tipoBoletim?: string;
}

function pickLatestQuote(rows: BcbQuoteRow[] | undefined): BcbQuoteRow | null {
  if (!Array.isArray(rows) || rows.length === 0) return null;
  const fechamento = rows.find(
    (r) =>
      typeof r.cotacaoVenda === 'number' &&
      r.cotacaoVenda > 0 &&
      r.tipoBoletim?.toLowerCase().includes('fechamento'),
  );
  if (fechamento) return fechamento;
  return rows.find((r) => typeof r.cotacaoVenda === 'number' && r.cotacaoVenda > 0) ?? null;
}

export function formatBcbTimestampPtBR(
  isoLike?: string,
  locale: Locale = 'pt',
): string {
  if (!isoLike) return PTAX_MESSAGES[locale].lastClose;
  const normalized = isoLike.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) {
    return isoLike;
  }
  return d.toLocaleString(LOCALE_MAP[locale], {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function fetchLatestBcbPtaxRates(
  timeoutMs = 4500,
  fetchFn: typeof fetch = fetch,
  now: Date = new Date(),
  locale: Locale = 'pt',
): Promise<PtaxRates> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const [usdRes, eurRes] = await Promise.all([
      fetchFn(buildBcbPtaxCurrencyUrl('USD', now), { signal: controller.signal }),
      fetchFn(buildBcbPtaxCurrencyUrl('EUR', now), { signal: controller.signal }),
    ]);

    if (!usdRes.ok || !eurRes.ok) {
      return createOfflineFallbackPtax(now, locale);
    }

    const usdJson = (await usdRes.json()) as { value?: BcbQuoteRow[] };
    const eurJson = (await eurRes.json()) as { value?: BcbQuoteRow[] };

    const usdQuote = pickLatestQuote(usdJson.value);
    const eurQuote = pickLatestQuote(eurJson.value);

    if (!usdQuote?.cotacaoVenda || !eurQuote?.cotacaoVenda) {
      return createOfflineFallbackPtax(now, locale);
    }

    return {
      usdSellBrl: Number(usdQuote.cotacaoVenda.toFixed(4)),
      eurSellBrl: Number(eurQuote.cotacaoVenda.toFixed(4)),
      quotedAt: formatBcbTimestampPtBR(
        usdQuote.dataHoraCotacao ?? eurQuote.dataHoraCotacao,
        locale,
      ),
      checkedAt: formatConsultTimestampPtBR(now, locale),
      source: 'bcb_live',
    };
  } catch {
    return createOfflineFallbackPtax(now, locale);
  } finally {
    clearTimeout(timer);
  }
}
