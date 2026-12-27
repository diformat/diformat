import { describe, expect, it } from 'bun:test';
import {
	DEMO_ORDER_PHONE,
	DEMO_ORDER_STATUS,
	ORDER_STATUS_META,
	PIPELINE_STEPS,
	OrderLookupError,
	calculateQuote,
	fetchOrderStatus,
	formatIdr,
	isValidOrderCode,
	normalizePhoneDigits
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
		expect(prioritas.urgencyFeeIdr).toBe(11_000);
		expect(prioritas.totalPriceIdr).toBe(56_000);

		const express = calculateQuote({
			reportType: 'pkl',
			packageType: 'paket_lengkap',
			estimatedPages: 30,
			chapters: 5,
			urgency: 'express'
		});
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

describe('formatters, pipeline integrity, and live POST order lookup', () => {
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

	it('validates DF and legacy DFM order code patterns and normalizes phone digits', () => {
		expect(isValidOrderCode('DF-261227-AB12')).toBe(true);
		expect(isValidOrderCode('df-261227-demo')).toBe(true);
		expect(isValidOrderCode('DFM-2612-AB12')).toBe(true);
		expect(isValidOrderCode('INVALID-123')).toBe(false);

		expect(normalizePhoneDigits('+62 812-3456-7890')).toBe('6281234567890');
		expect(normalizePhoneDigits('0812 3456 7890')).toBe('081234567890');
	});

	it('returns anonymized 20-field demo without raw PII', async () => {
		const demo = await fetchOrderStatus('df-261227-demo', DEMO_ORDER_PHONE, 'https://api.diformat.id');
		expect(demo.order_code).toBe(DEMO_ORDER_STATUS.order_code);
		expect(demo.progress_percent).toBe(74);
		expect(demo.outline_chapters.length).toBe(5);
		expect(Object.keys(demo)).toHaveLength(20);
		expect(Object.keys(demo)).not.toContain('client_name');
		expect(Object.keys(demo)).not.toContain('client_wa');

		const legacyDemo = await fetchOrderStatus('DFM-2612-DEMO', '', 'https://api.diformat.id');
		expect(legacyDemo.order_code).toBe(DEMO_ORDER_STATUS.order_code);
	});

	it('validates empty order code and phone shorter than 8 digits before calling fetch', async () => {
		let called = false;
		const mockFetch = (async () => {
			called = true;
			return new Response('{}');
		}) as unknown as typeof fetch;

		await expect(fetchOrderStatus('', '081234567890', 'https://api.diformat.id', mockFetch)).rejects.toThrow(
			OrderLookupError
		);
		await expect(
			fetchOrderStatus('DF-261227-AB12', '12345', 'https://api.diformat.id', mockFetch)
		).rejects.toMatchObject({ status: 400, code: 'bad_request' });
		expect(called).toBe(false);
	});

	it('sends POST with JSON phone payload and parses 200 response', async () => {
		let seenUrl = '';
		let seenMethod = '';
		let seenContentType = '';
		let seenBody = '';

		const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
			seenUrl = String(input);
			seenMethod = init?.method ?? '';
			const headers = new Headers(init?.headers);
			seenContentType = headers.get('content-type') ?? '';
			seenBody = String(init?.body ?? '');
			return new Response(JSON.stringify({ ...DEMO_ORDER_STATUS, order_code: 'DF-261227-AB12' }), {
				status: 200,
				headers: { 'Content-Type': 'application/json' }
			});
		}) as unknown as typeof fetch;

		const res = await fetchOrderStatus(
			' df-261227-ab12 ',
			'081234567890',
			'https://api.diformat.id/',
			mockFetch
		);

		expect(seenUrl).toBe('https://api.diformat.id/api/v1/public/orders/DF-261227-AB12');
		expect(seenMethod).toBe('POST');
		expect(seenContentType).toBe('application/json');
		expect(JSON.parse(seenBody)).toEqual({ phone: '081234567890' });
		expect(res.order_code).toBe('DF-261227-AB12');
	});

	it('parses backend 404 error envelope and 429 Retry-After header', async () => {
		const notFoundFetch = (async () =>
			new Response(
				JSON.stringify({
					error: {
						code: 'not_found',
						message: 'Order tidak ditemukan atau nomor telepon tidak cocok.'
					}
				}),
				{ status: 404, headers: { 'Content-Type': 'application/json' } }
			)) as unknown as typeof fetch;

		await expect(
			fetchOrderStatus('DF-261227-0000', '081234567890', 'https://api.diformat.id', notFoundFetch)
		).rejects.toMatchObject({
			status: 404,
			code: 'not_found',
			message: 'Order tidak ditemukan atau nomor telepon tidak cocok.'
		});

		const rateLimitFetch = (async () =>
			new Response(
				JSON.stringify({
					error: {
						code: 'too_many_requests',
						message: 'Terlalu banyak permintaan cek order dari IP ini. Coba lagi dalam 45 detik.'
					}
				}),
				{
					status: 429,
					headers: {
						'Content-Type': 'application/json',
						'Retry-After': '45'
					}
				}
			)) as unknown as typeof fetch;

		await expect(
			fetchOrderStatus('DF-261227-0000', '081234567890', 'https://api.diformat.id', rateLimitFetch)
		).rejects.toMatchObject({
			status: 429,
			code: 'too_many_requests',
			retryAfterSecs: 45
		});
	});
});
