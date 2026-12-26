import { describe, expect, it } from 'bun:test';
import {
	DEMO_ORDER_STATUS,
	ORDER_STATUS_META,
	PIPELINE_STEPS,
	calculateQuote,
	fetchOrderStatus,
	formatIdr,
	isValidOrderCode
} from '../src/lib/quote.ts';

describe('calculateQuote (mirrors dashboard/backend/src/agents.rs)', () => {
	it('computes base Paket Rapi reguler quote for <=20 pages and <=5 chapters', () => {
		const res = calculateQuote({
			reportType: 'pkl',
			packageType: 'paket_rapi',
			estimatedPages: 20,
			chapters: 5,
			urgency: 'reguler'
		});
		expect(res.basePriceIdr).toBe(45_000);
		expect(res.complexityFeeIdr).toBe(0);
		expect(res.urgencyFeeIdr).toBe(0);
		expect(res.totalPriceIdr).toBe(45_000);
		expect(res.breakdown.length).toBe(1);
	});

	it('adds page tier (+15k per 10 extra pages) and extra chapter (+10k per chapter >5)', () => {
		const res = calculateQuote({
			reportType: 'kkn',
			packageType: 'paket_lengkap',
			estimatedPages: 35,
			chapters: 6,
			urgency: 'reguler'
		});
		// 35 pages -> 15 extra -> ceil(15/10)=2 tiers -> 30,000; 1 extra chapter -> 10,000
		expect(res.basePriceIdr).toBe(120_000);
		expect(res.complexityFeeIdr).toBe(40_000);
		expect(res.totalPriceIdr).toBe(160_000);
		expect(res.breakdown.length).toBe(2);
	});

	it('rounds urgency fee to nearest Rp 1.000 for prioritas (+25%) and express (+50%)', () => {
		const prioritas = calculateQuote({
			reportType: 'lpj',
			packageType: 'paket_rapi',
			estimatedPages: 20,
			chapters: 5,
			urgency: 'prioritas'
		});
		// 45,000 * 0.25 = 11,250 -> rounded to 11,000
		expect(prioritas.urgencyFeeIdr).toBe(11_000);
		expect(prioritas.totalPriceIdr).toBe(56_000);

		const express = calculateQuote({
			reportType: 'pkl',
			packageType: 'paket_lengkap',
			estimatedPages: 30,
			chapters: 5,
			urgency: 'express'
		});
		// subtotal = 120,000 + 15,000 = 135,000; 50% = 67,500 -> rounded to 68,000
		expect(express.urgencyFeeIdr).toBe(68_000);
		expect(express.totalPriceIdr).toBe(203_000);
	});

	it('clamps pages to 10..120 and chapters to 3..10', () => {
		const low = calculateQuote({
			reportType: 'lainnya',
			packageType: 'paket_rapi',
			estimatedPages: 2,
			chapters: 1,
			urgency: 'reguler'
		});
		expect(low.estimatedPages).toBe(10);
		expect(low.chapters).toBe(3);

		const high = calculateQuote({
			reportType: 'pkl',
			packageType: 'paket_lengkap',
			estimatedPages: 250,
			chapters: 20,
			urgency: 'reguler'
		});
		expect(high.estimatedPages).toBe(120);
		expect(high.chapters).toBe(10);
	});
});

describe('formatters, pipeline integrity, and demo lookup', () => {
	it('formats IDR cleanly and handles null', () => {
		expect(formatIdr(null)).toBe('—');
		expect(formatIdr(145_000)).toContain('145.000');
	});

	it('keeps all 7 pipeline stages defined in ORDER_STATUS_META', () => {
		expect(PIPELINE_STEPS.length).toBe(7);
		for (const step of PIPELINE_STEPS) {
			expect(ORDER_STATUS_META[step]).toBeDefined();
			expect(ORDER_STATUS_META[step].label.length).toBeGreaterThan(0);
		}
	});

	it('validates DFM order code pattern and returns anonymized demo without PII', async () => {
		expect(isValidOrderCode('DFM-2612-DEMO')).toBe(true);
		expect(isValidOrderCode('dfm-2612-ab12')).toBe(true);
		expect(isValidOrderCode('INVALID-123')).toBe(false);

		const demo = await fetchOrderStatus('dfm-2612-demo', 'https://api.diformat.id');
		expect(demo.order_code).toBe(DEMO_ORDER_STATUS.order_code);
		expect(Object.keys(demo)).not.toContain('client_name');
		expect(Object.keys(demo)).not.toContain('client_wa');
	});
});
