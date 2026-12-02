export interface PtaxRates {
  usdSellBrl: number;
  eurSellBrl: number;
  quotedAt: string;
  source: 'bcb_live' | 'offline_fallback' | 'manual_override';
}

export const OFFLINE_FALLBACK_PTAX: PtaxRates = {
  usdSellBrl: 5.7,
  eurSellBrl: 6.15,
  quotedAt: 'Referência Offline',
  source: 'offline_fallback',
};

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

export function formatBcbTimestampPtBR(isoLike?: string): string {
  if (!isoLike) return 'Último fechamento BCB';
  const normalized = isoLike.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) {
    return isoLike;
  }
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function fetchLatestBcbPtaxRates(timeoutMs = 4500): Promise<PtaxRates> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const [usdRes, eurRes] = await Promise.all([
      fetch(buildBcbPtaxCurrencyUrl('USD'), { signal: controller.signal }),
      fetch(buildBcbPtaxCurrencyUrl('EUR'), { signal: controller.signal }),
    ]);

    if (!usdRes.ok || !eurRes.ok) {
      return OFFLINE_FALLBACK_PTAX;
    }

    const usdJson = (await usdRes.json()) as { value?: BcbQuoteRow[] };
    const eurJson = (await eurRes.json()) as { value?: BcbQuoteRow[] };

    const usdQuote = pickLatestQuote(usdJson.value);
    const eurQuote = pickLatestQuote(eurJson.value);

    if (!usdQuote?.cotacaoVenda || !eurQuote?.cotacaoVenda) {
      return OFFLINE_FALLBACK_PTAX;
    }

    return {
      usdSellBrl: Number(usdQuote.cotacaoVenda.toFixed(4)),
      eurSellBrl: Number(eurQuote.cotacaoVenda.toFixed(4)),
      quotedAt: formatBcbTimestampPtBR(usdQuote.dataHoraCotacao ?? eurQuote.dataHoraCotacao),
      source: 'bcb_live',
    };
  } catch {
    return OFFLINE_FALLBACK_PTAX;
  } finally {
    clearTimeout(timer);
  }
}
