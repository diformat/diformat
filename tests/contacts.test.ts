import { describe, expect, it } from 'bun:test';
import {
	CONTACT_EMAIL,
	DEFAULT_WA_CONSULT_MESSAGE,
	INSTAGRAM_HANDLE,
	INSTAGRAM_URL,
	INSTAGRAM_USERNAME,
	WHATSAPP_DISPLAY,
	WHATSAPP_NUMBER_E164,
	buildWhatsAppOrderMessage,
	buildWhatsAppUrl
} from '../src/lib/contacts.ts';

describe('contacts helpers', () => {
	it('exports official Indonesian WhatsApp Business and Instagram constants', () => {
		expect(WHATSAPP_NUMBER_E164).toBe('6283199782730');
		expect(WHATSAPP_DISPLAY).toBe('+62 831-9978-2730');
		expect(INSTAGRAM_USERNAME).toBe('diformat.id');
		expect(INSTAGRAM_HANDLE).toBe('@diformat.id');
		expect(INSTAGRAM_URL).toBe('https://instagram.com/diformat.id');
		expect(CONTACT_EMAIL).toBe('diformat.id@gmail.com');
	});

	it('builds URL-encoded wa.me links with default and custom messages', () => {
		const defaultUrl = buildWhatsAppUrl();
		expect(defaultUrl).toBe(
			`https://wa.me/6283199782730?text=${encodeURIComponent(DEFAULT_WA_CONSULT_MESSAGE)}`
		);

		const customUrl = buildWhatsAppUrl('Halo admin! Mau tanya PKL & LPJ.');
		expect(customUrl.startsWith('https://wa.me/6283199782730?text=')).toBe(true);
		expect(customUrl).toContain(encodeURIComponent('Halo admin! Mau tanya PKL & LPJ.'));
	});

	it('formats prefilled WhatsApp order message with simulated quote specs', () => {
		const message = buildWhatsAppOrderMessage({
			packageLabel: 'Paket Lengkap',
			reportLabel: 'PKL / Prakerin',
			estimatedPages: 35,
			chapters: 5,
			urgencyLabel: 'Prioritas (24–72 jam)',
			totalFormatted: 'Rp 188.000'
		});

		expect(message).toContain('Paket Lengkap');
		expect(message).toContain('PKL / Prakerin');
		expect(message).toContain('~35 halaman');
		expect(message).toContain('5 BAB');
		expect(message).toContain('Prioritas (24–72 jam)');
		expect(message).toContain('Rp 188.000');
	});
});
