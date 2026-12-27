export type ReportType = 'pkl' | 'kkn' | 'lpj' | 'lainnya';
export type PackageType = 'paket_rapi' | 'paket_lengkap';
export type UrgencyLevel = 'reguler' | 'prioritas' | 'express';

export type OrderStatus =
	| 'intake_pending'
	| 'quoted'
	| 'outline_approval'
	| 'drafting'
	| 'qa_review'
	| 'ready_to_send'
	| 'completed_acc';

export interface QuoteBreakdownItem {
	label: string;
	amountIdr: number;
}

export interface QuoteSimulationInput {
	reportType: ReportType;
	packageType: PackageType;
	estimatedPages: number;
	chapters: number;
	urgency: UrgencyLevel;
}

export interface QuoteSimulationResult {
	basePriceIdr: number;
	estimatedPages: number;
	chapters: number;
	urgencyLevel: UrgencyLevel;
	urgencyMultiplier: number;
	complexityFeeIdr: number;
	urgencyFeeIdr: number;
	totalPriceIdr: number;
	breakdown: QuoteBreakdownItem[];
	rationale: string;
}

export interface PublicOrderStatusResponse {
	order_code: string;
	client_name_masked: string;
	status: OrderStatus;
	status_label: string;
	status_description: string;
	progress_percent: number;
	report_type: ReportType;
	package_type: PackageType;
	deadline_at: string;
	estimated_total_idr: number | null;
	urgency_level: string | null;
	estimated_pages: number | null;
	outline_chapters: string[];
	qa_score: number | null;
	needs_client_confirmation_count: number;
	has_docx: boolean;
	generated_docx_filename: string | null;
	created_at: string;
	updated_at: string;
	completed_at: string | null;
}

export interface OrderStatusMeta {
	label: string;
	shortLabel: string;
	description: string;
	gateLabel?: string;
}

export const REPORT_TYPE_META: Record<
	ReportType,
	{
		label: string;
		fullTitle: string;
		defaultChapters: number;
		typicalPages: number;
		summary: string;
		chapters: string[];
	}
> = {
	pkl: {
		label: 'PKL / Prakerin',
		fullTitle: 'Laporan PKL & Prakerin',
		defaultChapters: 5,
		typicalPages: 32,
		summary:
			'Cocok untuk siswa SMK dan mahasiswa magang yang butuh tata letak industri, lampiran foto kegiatan, dan pengesahan yang presisi.',
		chapters: [
			'BAB I PENDAHULUAN',
			'BAB II PROFIL PERUSAHAAN / INSTANSI',
			'BAB III PELAKSANAAN PKL',
			'BAB IV HASIL DAN PEMBAHASAN',
			'BAB V PENUTUP'
		]
	},
	kkn: {
		label: 'KKN / Pengabdian',
		fullTitle: 'Laporan KKN & Pengabdian',
		defaultChapters: 5,
		typicalPages: 45,
		summary:
			'Rapihin logbook program kerja, dokumentasi desa/komunitas, tabel evaluasi, serta pemisahan halaman Romawi dan Arab sesuai buku panduan kampus.',
		chapters: [
			'BAB I PENDAHULUAN',
			'BAB II GAMBARAN UMUM LOKASI',
			'BAB III PROGRAM KERJA DAN METODE',
			'BAB IV HASIL DAN EVALUASI',
			'BAB V PENUTUP'
		]
	},
	lpj: {
		label: 'LPJ Organisasi',
		fullTitle: 'LPJ Kegiatan & Organisasi',
		defaultChapters: 5,
		typicalPages: 28,
		summary:
			'Struktur rapi untuk OSIS, BEM, UKM, dan panitia event: rencana pelaksanaan, tabel realisasi anggaran yang sejajar, dan evaluasi kendala.',
		chapters: [
			'BAB I PENDAHULUAN',
			'BAB II RENCANA DAN PELAKSANAAN KEGIATAN',
			'BAB III REALISASI ANGGARAN',
			'BAB IV EVALUASI DAN KENDALA',
			'BAB V PENUTUP'
		]
	},
	lainnya: {
		label: 'Akademik Lainnya',
		fullTitle: 'Laporan Akademik & Tugas Akhir',
		defaultChapters: 4,
		typicalPages: 24,
		summary:
			'Laporan praktikum, makalah terstruktur, laporan observasi, atau dokumen resmi lainnya dengan format konsisten yang siap diedit di Microsoft Word.',
		chapters: [
			'BAB I PENDAHULUAN',
			'BAB II LANDASAN DAN METODE',
			'BAB III PEMBAHASAN',
			'BAB IV PENUTUP'
		]
	}
};

export const PACKAGE_META: Record<
	PackageType,
	{
		label: string;
		startingDisplay: string;
		basePriceIdr: number;
		tagline: string;
		features: string[];
	}
> = {
	paket_rapi: {
		label: 'Paket Rapi',
		startingDisplay: 'Rp 65rb+',
		basePriceIdr: 45_000,
		tagline:
			'Naskah sudah ada. Kita bantu formatin margin, font, Heading native, Daftar Isi otomatis, dan penomoran halaman Romawi/Arab.',
		features: [
			'Margin presisi cm → twips sesuai panduan',
			'Font, spasi, dan paragraf konsisten satu dokumen',
			'Heading 1 & 2 native + Daftar Isi otomatis Word',
			'Section Break Romawi (i, ii, iii) & Arab (1, 2, 3)',
			'Audit QA typo, konsistensi istilah & revisi minor'
		]
	},
	paket_lengkap: {
		label: 'Paket Lengkap',
		startingDisplay: 'Rp 145rb+',
		basePriceIdr: 120_000,
		tagline:
			'Punya catatan mentah atau logbook saja? Kita bantu susun struktur laporan dari datamu (tanpa mengarang fakta) plus format .docx rapi.',
		features: [
			'Semua fitur formatting presisi Paket Rapi',
			'Ekstraksi buku panduan & checklist bahan kurang',
			'Outline BAB disetujui dulu sebelum penyusunan',
			'Penanda [PERLU KONFIRMASI KLIEN] untuk data kosong',
			'Output .docx asli siap edit & revisi sampai ACC'
		]
	}
};

export const URGENCY_META: Record<
	UrgencyLevel,
	{ label: string; windowLabel: string; multiplier: number }
> = {
	reguler: { label: 'Reguler', windowLabel: '> 72 jam', multiplier: 0 },
	prioritas: { label: 'Prioritas', windowLabel: '24–72 jam', multiplier: 0.25 },
	express: { label: 'Express', windowLabel: '≤ 24 jam', multiplier: 0.5 }
};

export const PIPELINE_STEPS: OrderStatus[] = [
	'intake_pending',
	'quoted',
	'outline_approval',
	'drafting',
	'qa_review',
	'ready_to_send',
	'completed_acc'
];

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
	intake_pending: {
		label: 'Intake Bahan & Panduan',
		shortLabel: 'Intake',
		description: 'Catatan/logbook, file Word mentah (opsional), foto, dan buku panduan diterima aman.'
	},
	quoted: {
		label: 'Ekstraksi Panduan & Estimasi',
		shortLabel: 'Quoted',
		description: 'AI mengekstrak margin, font, struktur bab, serta rincian biaya transparan sebelum lanjut.',
		gateLabel: 'Gate 1 · Approval Quote'
	},
	outline_approval: {
		label: 'Persetujuan Outline BAB',
		shortLabel: 'Outline',
		description: 'Build dokumen ditahan sampai kerangka BAB/sub-BAB disetujui manusia.',
		gateLabel: 'Gate 2 · Approval Outline'
	},
	drafting: {
		label: 'Penyusunan & Build .docx',
		shortLabel: 'Drafting',
		description: 'Naskah dirakit ke OOXML .docx asli dengan Heading, Daftar Isi otomatis, dan section break.'
	},
	qa_review: {
		label: 'Audit QA & Checklist',
		shortLabel: 'QA',
		description: 'Pemeriksaan skor 0–100 untuk typo, konsistensi istilah, kelengkapan bab, dan sisa penanda.',
		gateLabel: 'Gate 3 · Approval QA'
	},
	ready_to_send: {
		label: 'Siap Kirim & Cek Klien',
		shortLabel: 'Ready',
		description: 'Dokumen lolos audit mutu dan siap diunduh serta dicek bersama sebelum pengumpulan.'
	},
	completed_acc: {
		label: 'Selesai (ACC)',
		shortLabel: 'ACC',
		description: 'Revisi minor selesai sampai ACC; data klien tetap privat dan tidak dipublikasikan.',
		gateLabel: 'Gate 4 · Final ACC'
	}
};

export const DEMO_ORDER_PHONE = '081234567890';

export const DEMO_ORDER_STATUS: PublicOrderStatusResponse = {
	order_code: 'DF-261227-DEMO',
	client_name_masked: 'B*** S***',
	status: 'qa_review',
	status_label: 'Audit Kualitas (QA)',
	status_description:
		'Dokumen sedang dicek kerapian margin, daftar isi, typo, dan kelengkapan data.',
	progress_percent: 74,
	report_type: 'pkl',
	package_type: 'paket_lengkap',
	deadline_at: '2026-12-30T10:00:00.000Z',
	estimated_total_idr: 165_000,
	urgency_level: 'reguler',
	estimated_pages: 32,
	outline_chapters: [
		'BAB 1 — PENDAHULUAN',
		'BAB 2 — PROFIL PERUSAHAAN / INSTANSI',
		'BAB 3 — PELAKSANAAN PKL',
		'BAB 4 — HASIL DAN PEMBAHASAN',
		'BAB 5 — PENUTUP'
	],
	qa_score: 96,
	needs_client_confirmation_count: 1,
	has_docx: true,
	generated_docx_filename: 'Laporan_PKL_DF-261227-DEMO.docx',
	created_at: '2026-12-26T08:00:00.000Z',
	updated_at: '2026-12-27T02:00:00.000Z',
	completed_at: null
};

/**
 * Mirrors `calculate_quote` in `diformat/dashboard/backend/src/agents.rs`.
 */
export function calculateQuote(input: QuoteSimulationInput): QuoteSimulationResult {
	const basePriceIdr = PACKAGE_META[input.packageType].basePriceIdr;
	const estimatedPages = Math.min(120, Math.max(10, Math.round(input.estimatedPages)));
	const chapters = Math.min(10, Math.max(3, Math.round(input.chapters)));

	const extraPageTiers = Math.floor((Math.max(estimatedPages - 20, 0) + 9) / 10);
	const extraChapters = Math.max(chapters - 5, 0);
	const complexityFeeIdr = extraPageTiers * 15_000 + extraChapters * 10_000;

	const urgencyMeta = URGENCY_META[input.urgency];
	const subtotal = basePriceIdr + complexityFeeIdr;
	const urgencyFeeIdr = Math.round((subtotal * urgencyMeta.multiplier) / 1000) * 1000;
	const totalPriceIdr = subtotal + urgencyFeeIdr;

	const breakdown: QuoteBreakdownItem[] = [
		{
			label: `${PACKAGE_META[input.packageType].label} — ${REPORT_TYPE_META[input.reportType].label}`,
			amountIdr: basePriceIdr
		}
	];

	if (complexityFeeIdr > 0) {
		breakdown.push({
			label: `Kompleksitas (~${estimatedPages} halaman, ${chapters} BAB)`,
			amountIdr: complexityFeeIdr
		});
	}

	if (urgencyFeeIdr > 0) {
		breakdown.push({
			label: `Biaya urgensi (${urgencyMeta.label.toLowerCase()}, +${Math.round(urgencyMeta.multiplier * 100)}%)`,
			amountIdr: urgencyFeeIdr
		});
	}

	const rationale = `Estimasi awal ~${estimatedPages} halaman (${chapters} BAB) dengan target deadline ${urgencyMeta.label.toLowerCase()} (${urgencyMeta.windowLabel}). Harga final dikonfirmasi setelah panduanmu dicek tim.`;

	return {
		basePriceIdr,
		estimatedPages,
		chapters,
		urgencyLevel: input.urgency,
		urgencyMultiplier: urgencyMeta.multiplier,
		complexityFeeIdr,
		urgencyFeeIdr,
		totalPriceIdr,
		breakdown,
		rationale
	};
}

export function formatIdr(amount: number | null | undefined): string {
	if (amount === null || amount === undefined || Number.isNaN(amount)) return '—';
	return new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		maximumFractionDigits: 0
	}).format(amount);
}

export function formatShortDate(iso: string): string {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	}).format(date);
}

export function normalizePhoneDigits(phone: string): string {
	return phone.replace(/\D/g, '');
}

export function isValidOrderCode(code: string): boolean {
	const normalized = code.trim().toUpperCase();
	return (
		/^DF-[A-Z0-9]{6}-[A-Z0-9]{4}$/.test(normalized) ||
		/^DFM-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalized)
	);
}

export class OrderLookupError extends Error {
	status?: number;
	code?: string;
	retryAfterSecs?: number;

	constructor(message: string, options?: { status?: number; code?: string; retryAfterSecs?: number }) {
		super(message);
		this.name = 'OrderLookupError';
		this.status = options?.status;
		this.code = options?.code;
		this.retryAfterSecs = options?.retryAfterSecs;
	}
}

interface BackendErrorEnvelope {
	error?: {
		code?: string;
		message?: string;
	};
}

export async function fetchOrderStatus(
	orderCode: string,
	phone: string,
	apiBaseUrl: string,
	fetchImpl: typeof fetch = fetch
): Promise<PublicOrderStatusResponse> {
	const normalized = orderCode.trim().toUpperCase();
	if (!normalized) {
		throw new OrderLookupError('Masukkan kode order terlebih dahulu.', {
			status: 400,
			code: 'bad_request'
		});
	}

	if (normalized === DEMO_ORDER_STATUS.order_code || normalized === 'DFM-2612-DEMO') {
		return DEMO_ORDER_STATUS;
	}

	const trimmedPhone = phone.trim();
	if (normalizePhoneDigits(trimmedPhone).length < 8) {
		throw new OrderLookupError(
			'Nomor telepon / WhatsApp wajib diisi (minimal 8 digit) untuk verifikasi order.',
			{ status: 400, code: 'bad_request' }
		);
	}

	const base = apiBaseUrl.trim().replace(/\/+$/, '');
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), 8000);

	try {
		const res = await fetchImpl(`${base}/api/v1/public/orders/${encodeURIComponent(normalized)}`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Accept: 'application/json'
			},
			body: JSON.stringify({ phone: trimmedPhone }),
			signal: controller.signal
		});

		if (!res.ok) {
			let payload: BackendErrorEnvelope | null = null;
			try {
				payload = (await res.json()) as BackendErrorEnvelope;
			} catch {
				payload = null;
			}

			const retryHeader = res.headers.get('Retry-After');
			const retryAfterSecs = retryHeader ? Number.parseInt(retryHeader, 10) : undefined;
			const parsedRetry =
				retryAfterSecs !== undefined && Number.isFinite(retryAfterSecs) && retryAfterSecs > 0
					? retryAfterSecs
					: undefined;

			const serverMessage = payload?.error?.message?.trim();
			const serverCode = payload?.error?.code?.trim();

			if (res.status === 400) {
				throw new OrderLookupError(
					serverMessage ||
						'Nomor telepon / WhatsApp wajib diisi (minimal 8 digit) untuk verifikasi order.',
					{ status: 400, code: serverCode || 'bad_request' }
				);
			}

			if (res.status === 404) {
				throw new OrderLookupError(
					serverMessage || 'Order tidak ditemukan atau nomor telepon tidak cocok.',
					{ status: 404, code: serverCode || 'not_found' }
				);
			}

			if (res.status === 429) {
				throw new OrderLookupError(
					serverMessage ||
						(parsedRetry
							? `Terlalu banyak permintaan cek order. Coba lagi dalam ${parsedRetry} detik.`
							: 'Terlalu banyak permintaan cek order. Coba lagi beberapa saat lagi.'),
					{
						status: 429,
						code: serverCode || 'too_many_requests',
						retryAfterSecs: parsedRetry
					}
				);
			}

			throw new OrderLookupError(
				serverMessage ||
					`Server status sedang sibuk. Coba beberapa saat lagi atau gunakan ${DEMO_ORDER_STATUS.order_code} untuk pratinjau.`,
				{ status: res.status, code: serverCode || 'upstream_error' }
			);
		}

		return (await res.json()) as PublicOrderStatusResponse;
	} catch (err) {
		if (err instanceof OrderLookupError) {
			throw err;
		}
		if (err instanceof DOMException && err.name === 'AbortError') {
			throw new OrderLookupError(
				`Koneksi ke server melebihi batas waktu. Coba lagi atau lihat contoh ${DEMO_ORDER_STATUS.order_code}.`,
				{ code: 'timeout' }
			);
		}
		throw new OrderLookupError(
			`Tidak dapat terhubung ke server status saat ini. Pastikan CORS mengizinkan domain ini atau coba ${DEMO_ORDER_STATUS.order_code} untuk pratinjau.`,
			{ code: 'network_error' }
		);
	} finally {
		clearTimeout(timeoutId);
	}
}
