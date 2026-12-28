export const WHATSAPP_NUMBER_E164 = '6283199782730';
export const WHATSAPP_DISPLAY = '+62 831-9978-2730';
export const INSTAGRAM_USERNAME = 'diformat.id';
export const INSTAGRAM_HANDLE = '@diformat.id';
export const INSTAGRAM_URL = 'https://instagram.com/diformat.id';
export const CONTACT_EMAIL = 'diformat.id@gmail.com';

export const DEFAULT_WA_CONSULT_MESSAGE =
	'Halo tim diformat.id! Saya mau tanya-tanya dan konsultasi dulu langsung sama admin soal layanan formatin & rapihin laporan.';

export interface WhatsAppOrderMessageParams {
	packageLabel: string;
	reportLabel: string;
	estimatedPages: number;
	chapters: number;
	urgencyLabel: string;
	totalFormatted: string;
}

export function buildWhatsAppUrl(message: string = DEFAULT_WA_CONSULT_MESSAGE): string {
	return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderMessage(params: WhatsAppOrderMessageParams): string {
	return [
		'Halo admin diformat.id! Saya mau pesan/konsultasi langsung soal laporan:',
		`• Paket: ${params.packageLabel}`,
		`• Jenis laporan: ${params.reportLabel}`,
		`• Perkiraan: ~${params.estimatedPages} halaman, ${params.chapters} BAB`,
		`• Target deadline: ${params.urgencyLabel}`,
		`• Estimasi simulator: ${params.totalFormatted}`,
		'',
		'Boleh dibantu cek panduan & arahannya dulu ya?'
	].join('\n');
}
