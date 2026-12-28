<script lang="ts">
	import {
		INSTAGRAM_HANDLE,
		INSTAGRAM_URL,
		WHATSAPP_DISPLAY,
		buildWhatsAppUrl
	} from '#lib/contacts.ts';
	import { ArrowRight, Check, FileCheck2, ShieldCheck } from 'lucide-svelte';

	const marginDots = [
		{ x: 24, y: 24 },
		{ x: 56, y: 24 },
		{ x: 88, y: 24 },
		{ x: 320, y: 24 },
		{ x: 352, y: 24 },
		{ x: 384, y: 24 },
		{ x: 24, y: 56 },
		{ x: 56, y: 56 },
		{ x: 352, y: 56 },
		{ x: 384, y: 56 },
		{ x: 24, y: 392 },
		{ x: 56, y: 392 },
		{ x: 352, y: 392 },
		{ x: 384, y: 392 },
		{ x: 24, y: 424 },
		{ x: 56, y: 424 },
		{ x: 88, y: 424 },
		{ x: 320, y: 424 },
		{ x: 352, y: 424 },
		{ x: 384, y: 424 }
	];
</script>

<section class="relative overflow-x-clip pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
			<!-- Left Editorial Column -->
			<div class="relative lg:col-span-6 lg:pl-7">
				<!-- Signature Cobalt vertical fold stripe inspired by banner-light.svg -->
				<div
					aria-hidden="true"
					class="absolute top-1 bottom-2 left-0 hidden w-1.5 rounded-full bg-[#2563EB] lg:block"
				></div>

				<p
					class="hero-stagger font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
					style="color: var(--accent-text);"
				>
					Format Dokumen · AI Agents + Human-in-the-Loop
				</p>

				<h1
					class="hero-stagger mt-4 text-4xl leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]"
					style="color: var(--ink-primary);"
				>
					Dokumenmu udah <span class="stabilo-mark">diformat?</span>
				</h1>

				<!-- Signature two-segment Cobalt Fold underline bar -->
				<div class="hero-stagger mt-4 flex items-center gap-2" aria-hidden="true">
					<span class="h-1.5 w-28 rounded-full bg-[#FEF08A]"></span>
					<span class="h-1.5 w-8 rounded-full bg-[#93C5FD] dark:bg-[#3B82F6]"></span>
				</div>

				<p
					class="hero-stagger mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
					style="color: var(--ink-secondary);"
				>
					Berhenti buang malam gara-gara margin geser dan Daftar Isi berantakan. Kirim catatan
					atau naskah PKL, KKN, LPJ, dan laporan akademikmu — tim kami bantu rapihin ke
					<span class="font-mono text-[0.9em] font-semibold" style="color: var(--ink-primary);">.docx</span>
					presisi tanpa mengarang fakta.
				</p>

				<div class="hero-stagger mt-8 flex flex-wrap items-center gap-3">
					<a id="hero-cta-estimate" href="#harga" class="btn-cobalt px-5 py-3 text-sm sm:text-[15px]">
						Hitung Estimasi &amp; Pesan
						<ArrowRight class="h-4 w-4" />
					</a>
					<a
						id="hero-cta-compare"
						href="#transformasi"
						class="btn-ghost px-5 py-3 text-sm sm:text-[15px]"
					>
						Lihat Before–After
					</a>
				</div>

				<p class="hero-stagger mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed" style="color: var(--ink-muted);">
					<span>Lebih tenang ngobrol dulu sama admin?</span>
					<a
						id="hero-link-whatsapp"
						href={buildWhatsAppUrl()}
						target="_blank"
						rel="noopener noreferrer"
						class="font-semibold text-[#059669] underline decoration-[#059669]/30 underline-offset-2 transition-colors hover:decoration-[#059669] dark:text-[#34D399] dark:decoration-[#34D399]/30 dark:hover:decoration-[#34D399]"
					>
						WhatsApp {WHATSAPP_DISPLAY}
					</a>
					<span aria-hidden="true">·</span>
					<a
						id="hero-link-instagram"
						href={INSTAGRAM_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="font-semibold text-[#2563EB] underline decoration-[#2563EB]/30 underline-offset-2 transition-colors hover:decoration-[#2563EB] dark:text-[#93C5FD] dark:decoration-[#93C5FD]/30 dark:hover:decoration-[#93C5FD]"
					>
						Instagram {INSTAGRAM_HANDLE}
					</a>
				</p>

				<!-- Concise Spec Strip -->
				<dl
					class="hero-stagger mt-10 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-3"
					style="border-color: var(--border-hairline);"
				>
					<div>
						<dt class="text-[11px] font-bold tracking-[0.08em] uppercase" style="color: var(--ink-muted);">
							Margin OOXML
						</dt>
						<dd class="tabular-nums mt-1 font-mono text-sm font-semibold" style="color: var(--ink-primary);">
							4 · 4 · 3 · 3 cm
						</dd>
					</div>
					<div>
						<dt class="text-[11px] font-bold tracking-[0.08em] uppercase" style="color: var(--ink-muted);">
							Penomoran
						</dt>
						<dd class="mt-1 font-mono text-sm font-semibold" style="color: var(--ink-primary);">
							i, ii, iii → 1, 2, 3
						</dd>
					</div>
					<div>
						<dt class="text-[11px] font-bold tracking-[0.08em] uppercase" style="color: var(--ink-muted);">
							Kontrol Mutu
						</dt>
						<dd class="mt-1 text-sm font-bold" style="color: var(--ink-primary);">
							4 Gerbang Approval
						</dd>
					</div>
				</dl>
			</div>

			<!-- Right Multi-Layer Cobalt Fold Parallax Stage -->
			<div class="relative mx-auto w-full max-w-[430px] lg:col-span-6 lg:max-w-none">
				<div
					id="hero-parallax-stage"
					class="relative mx-auto aspect-[4/4.35] w-full max-w-[430px] select-none sm:aspect-[4/4.15]"
				>
					<!-- Layer 0: Sparse archival margin dots & soft ambient halo -->
					<div
						data-parallax-speed="-12"
						data-pointer-depth="8"
						aria-hidden="true"
						class="pointer-events-none absolute inset-0"
					>
						<div
							class="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#93C5FD]/25 dark:bg-[#2563EB]/18 sm:h-[340px] sm:w-[340px]"
						></div>
						<div
							class="absolute top-1/2 left-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DBEAFE]/55 dark:bg-[#3B82F6]/12 sm:h-[250px] sm:w-[250px]"
						></div>
						<svg
							viewBox="0 0 410 448"
							fill="none"
							class="absolute inset-0 h-full w-full"
							xmlns="http://www.w3.org/2000/svg"
						>
							{#each marginDots as dot (`${dot.x}-${dot.y}`)}
								<circle cx={dot.x} cy={dot.y} r="2.2" fill="var(--paper-dot)" />
							{/each}
						</svg>
					</div>

					<!-- Layer 1: Tilted back Fold Tint sheet -->
					<div
						data-parallax-speed="-22"
						data-pointer-depth="14"
						aria-hidden="true"
						class="pointer-events-none absolute inset-x-7 top-9 bottom-10 -rotate-6 rounded-[20px] bg-[#93C5FD]/45 dark:bg-[#1D4ED8]/35 sm:inset-x-9"
					></div>

					<!-- Layer 2: Primary Folded Document (.docx) Sheet with Dog-Ear Corner -->
					<div
						data-parallax-speed="-8"
						data-pointer-depth="18"
						class="paper-sheet relative z-10 mx-auto mt-6 w-[84%] overflow-hidden p-5 sm:mt-8 sm:w-[82%] sm:p-6"
					>
						<!-- Dog-ear folded corner -->
						<svg
							aria-hidden="true"
							viewBox="0 0 56 56"
							class="pointer-events-none absolute top-0 right-0 h-12 w-12 sm:h-14 sm:w-14"
							fill="none"
						>
							<path d="M0 0 H56 V56 Z" fill="var(--bg-canvas)" />
							<path d="M0 0 L56 56 H14 A14 14 0 0 1 0 42 Z" fill="#2563EB" />
							<path d="M0 0 V42 A14 14 0 0 0 14 56 H56 L0 0 Z" fill="#93C5FD" opacity="0.88" />
						</svg>

						<!-- Document header strip -->
						<div class="pr-10">
							<p class="font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[#2563EB] dark:text-[#93C5FD]">
								LAPORAN_PKL_FINAL.DOCX
							</p>
							<p class="mt-1.5 text-sm font-extrabold tracking-[-0.02em] sm:text-base" style="color: var(--ink-primary);">
								BAB I · PENDAHULUAN
							</p>
						</div>

						<!-- Margin guide ruler -->
						<div
							class="mt-3 flex items-center gap-2 rounded-lg border border-dashed px-2.5 py-1.5 font-mono text-[10px]"
							style="border-color: var(--accent-soft-border); background-color: var(--accent-soft); color: var(--accent-text);"
						>
							<span>ATAS 4cm</span>
							<span class="opacity-45">·</span>
							<span>KIRI 4cm</span>
							<span class="opacity-45">·</span>
							<span>BAWAH 3cm</span>
							<span class="opacity-45">·</span>
							<span>KANAN 3cm</span>
						</div>

						<!-- Native heading lines -->
						<div class="mt-4 space-y-2.5">
							<div class="flex items-center justify-between text-[11px] font-bold" style="color: var(--ink-primary);">
								<span>1.1 Latar Belakang</span>
								<span class="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-[#93C5FD]">Heading 2</span>
							</div>
							<div class="space-y-1.5" aria-hidden="true">
								<div class="h-2 w-full rounded-full" style="background-color: var(--bg-subtle);"></div>
								<div class="h-2 w-[92%] rounded-full" style="background-color: var(--bg-subtle);"></div>
								<div class="h-2 w-[78%] rounded-full" style="background-color: var(--bg-subtle);"></div>
							</div>
						</div>

						<!-- Signature Stabilo Zero-Fabrication callout -->
						<div class="mt-4 rounded-xl bg-[#FEF08A] px-3 py-2.5 text-[#0F172A]">
							<div class="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.04em]">
								<ShieldCheck class="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
								<span>[PERLU KONFIRMASI KLIEN]</span>
							</div>
							<p class="mt-1 text-[11px] leading-snug font-medium text-[#0F172A]/85">
								Tanggal mulai kegiatan belum ada di logbook — tidak diisi asal.
							</p>
						</div>

						<!-- Second section -->
						<div class="mt-4 space-y-2 border-t pt-3.5" style="border-color: var(--border-hairline);">
							<div class="flex items-center justify-between text-[11px] font-bold" style="color: var(--ink-primary);">
								<span>Daftar Isi Otomatis</span>
								<span class="font-mono text-[10px]" style="color: var(--ink-muted);">Field TOC</span>
							</div>
							<div class="flex items-center justify-between font-mono text-[10px]" style="color: var(--ink-muted);">
								<span>Kata Pengantar</span>
								<span>ii</span>
							</div>
							<div class="flex items-center justify-between font-mono text-[10px]" style="color: var(--ink-muted);">
								<span>BAB I Pendahuluan</span>
								<span>1</span>
							</div>
						</div>

						<!-- Section break footer -->
						<div
							class="mt-4 flex items-center justify-between border-t pt-3 font-mono text-[10px] font-semibold"
							style="border-color: var(--border-hairline); color: var(--ink-secondary);"
						>
							<span class="inline-flex items-center gap-1 text-[#059669] dark:text-[#34D399]">
								<FileCheck2 class="h-3.5 w-3.5" />
								Section Break OK
							</span>
							<span class="tabular-nums">Hal. 1 / 32</span>
						</div>
					</div>

					<!-- Layer 3: Floating typography spec pill -->
					<div
						data-parallax-speed="-34"
						data-pointer-depth="24"
						class="paper-card absolute top-2 left-0 z-20 px-3 py-2 sm:-left-3"
					>
						<p class="font-mono text-[10px] font-semibold" style="color: var(--ink-primary);">
							A4 · TNR 12pt · Spasi 1.5
						</p>
					</div>

					<!-- Layer 4: Floating approval seal (from banner-light.svg) -->
					<div
						data-parallax-speed="-44"
						data-pointer-depth="28"
						class="paper-card absolute right-1 bottom-2 z-20 flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2 sm:right-0 sm:bottom-3"
					>
						<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB]">
							<Check class="h-5 w-5 text-[#FEF08A]" strokeWidth={3} />
						</span>
						<div class="leading-tight">
							<p class="text-xs font-extrabold" style="color: var(--ink-primary);">QA Human ACC</p>
							<p class="font-mono text-[10px] font-semibold text-[#059669] dark:text-[#34D399]">
								Skor 98 / 100
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
