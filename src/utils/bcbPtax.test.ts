import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBcbPtaxCurrencyUrl,
  fetchLatestBcbPtaxRates,
  formatConsultTimestampPtBR,
} from './bcbPtax';

test('formatConsultTimestampPtBR includes date and HH:mm:ss time', () => {
  const formatted = formatConsultTimestampPtBR(new Date('2026-12-02T14:05:09'));
  assert.match(formatted, /\d{2}\/\d{2}\/\d{4}/);
  assert.match(formatted, /\d{2}:\d{2}:\d{2}/);
});

test('fetchLatestBcbPtaxRates parses live BCB USD/EUR rates and preserves checkedAt', async () => {
  const mockFetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    const isUsd = url.includes("@moeda='USD'");
    return {
      ok: true,
      json: async () => ({
        value: [
          {
            cotacaoVenda: isUsd ? 5.8421 : 6.2315,
            dataHoraCotacao: '2026-12-02 13:08:11.000',
            tipoBoletim: 'Fechamento PTAX',
          },
        ],
      }),
    } as Response;
  }) as typeof fetch;

  const fixedNow = new Date('2026-12-02T14:15:33');
  const rates = await fetchLatestBcbPtaxRates(4500, mockFetch, fixedNow);

  assert.equal(rates.source, 'bcb_live');
  assert.equal(rates.usdSellBrl, 5.8421);
  assert.equal(rates.eurSellBrl, 6.2315);
  assert.equal(rates.checkedAt, formatConsultTimestampPtBR(fixedNow));
  assert.ok(buildBcbPtaxCurrencyUrl('USD', fixedNow).includes("@moeda='USD'"));
});

test('fetchLatestBcbPtaxRates returns offline fallback with fresh checkedAt when network fails', async () => {
  const failingFetch = (async () => {
    throw new Error('Network unreachable');
  }) as unknown as typeof fetch;

  const fixedNow = new Date('2026-12-02T15:22:44');
  const rates = await fetchLatestBcbPtaxRates(4500, failingFetch, fixedNow);

  assert.equal(rates.source, 'offline_fallback');
  assert.equal(rates.usdSellBrl, 5.7);
  assert.equal(rates.eurSellBrl, 6.15);
  assert.equal(rates.checkedAt, formatConsultTimestampPtBR(fixedNow));
});
