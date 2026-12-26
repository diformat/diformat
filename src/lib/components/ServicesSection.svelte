<script lang="ts">
	import { REPORT_TYPE_META, type ReportType } from '#lib/quote.ts';
	import {
		ArrowRight,
		BookOpen,
		FileCode2,
		FileText,
		GraduationCap,
		Lock,
		ShieldCheck,
		Users
	} from 'lucide-svelte';

	interface Props {
		onSelectReportType?: (type: ReportType) => void;
	}

	let { onSelectReportType }: Props = $props();

	const serviceCards: Array<{ key: ReportType; icon: typeof BookOpen; badge: string }> = [
		{ key: 'pkl', icon: BookOpen, badge: 'SMK & Magang' },
		{ key: 'kkn', icon: Users, badge: 'Mahasiswa' },
		{ key: 'lpj', icon: FileText, badge: 'OSIS / BEM / Event' },
		{ key: 'lainnya', icon: GraduationCap, badge: 'Akademik' }
	];

	const engineeringPillars = [
		{
			icon: FileCode2,
			title: 'Pure-Rust OOXML .docx',
			desc: 'Struktur file Word dibangun langsung di level XML: margin cm→twips akurat, Heading native, dan TOC siap diperbarui.'
		},
		{
			icon: ShieldCheck,
			title: 'Tanpa Mengarang Fakta',
			desc: 'Jika ada angka, tanggal, atau data lapangan yang belum kamu kirim, kami tandai [PERLU KONFIRMASI KLIEN] — bukan dikarang.'
		},
		{
			icon: Lock,
			title: 'Privasi & PII Scrubbing',
			desc: 'Dokumen asli, nama, nomor WA, dan NIM/NIS klien tidak pernah diunggah ke repositori publik maupun dipakai sembarangan.'
		},
		{
			icon: GraduationCap,
			title: 'Enak Diedit Ulang',
			desc: 'Hasil akhir bukan PDF kaku atau trik spasi manual — tinggal buka di Microsoft Word atau LibreOffice untuk revisi kecil.'
		}
	];

	function handleSimulate(type: ReportType) {
		onSelectReportType?.(type);
		const target = document.getElementById('harga');
		target?.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<section id="layanan" class="py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="reveal-block max-w-2xl">
			<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
				Jenis Dokumen &amp; Layanan
			</p>
			<h2
				class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
				style="color: var(--ink-primary);"
			>
				Satu standar rapi untuk semua laporan pentingmu.
			</h2>
			<p class="mt-3 text-sm leading-relaxed sm:text-base" style="color: var(--ink-secondary);">
				Setiap jenis laporan punya urutan bab default yang otomatis menyesuaikan buku panduan
				sekolah, kampus, atau organisasimu.
			</p>
		</div>

		<div class="reveal-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each serviceCards as item (item.key)}
				{@const meta = REPORT_TYPE_META[item.key]}
				{@const Icon = item.icon}
				<article class="reveal-item paper-card paper-card-interactive flex flex-col p-5">
					<div class="flex items-center justify-between gap-2">
						<span
							class="flex h-10 w-10 items-center justify-center rounded-xl"
							style="background-color: var(--accent-soft); color: var(--accent-text);"
						>
							<Icon class="h-5 w-5" />
						</span>
						<span
							class="font-mono text-[10px] font-semibold tracking-[0.06em] uppercase"
							style="color: var(--ink-muted);"
						>
							{item.badge}
						</span>
					</div>

					<h3 class="mt-4 text-base font-extrabold tracking-tight" style="color: var(--ink-primary);">
						{meta.fullTitle}
					</h3>
					<p class="mt-2 flex-1 text-sm leading-relaxed" style="color: var(--ink-secondary);">
						{meta.summary}
					</p>

					<div class="mt-4 border-t pt-3.5" style="border-color: var(--border-hairline);">
						<p class="font-mono text-[10px] font-semibold uppercase" style="color: var(--ink-muted);">
							Struktur Umum ({meta.defaultChapters} BAB)
						</p>
						<p class="mt-1 line-clamp-2 text-xs leading-relaxed" style="color: var(--ink-secondary);">
							{meta.chapters.slice(0, 3).join(' · ')}
							{meta.chapters.length > 3 ? ` +${meta.chapters.length - 3} BAB` : ''}
						</p>
					</div>

					<button
						id={`service-sim-${item.key}`}
						type="button"
						onclick={() => handleSimulate(item.key)}
						class="mt-4 inline-flex items-center gap-1.5 text-left text-xs font-bold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#93C5FD] dark:hover:text-white"
					>
						Simulasikan Biaya
						<ArrowRight class="h-3.5 w-3.5" />
					</button>
				</article>
			{/each}
		</div>

		<!-- Ink Dark Engineering & Integrity Strip -->
		<div
			class="reveal-block mt-12 rounded-[20px] border p-6 text-white sm:p-8 lg:p-10"
			style="background-color: var(--bg-dark-strip); border-color: var(--border-dark);"
		>
			<div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<p class="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
						Prinsip Engineering Diformat
					</p>
					<h3 class="mt-1.5 text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
						Cepat karena otomatisasi. Aman karena diawasi manusia.
					</h3>
				</div>
				<span class="font-mono text-xs text-[#FEF08A]">Cobalt Fold V1.0</span>
			</div>

			<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each engineeringPillars as pillar (pillar.title)}
					{@const Icon = pillar.icon}
					<div class="space-y-2">
						<Icon class="h-5 w-5 text-[#FEF08A]" />
						<h4 class="text-sm font-bold text-white">{pillar.title}</h4>
						<p class="text-xs leading-relaxed text-[#CBD5E1]">{pillar.desc}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
