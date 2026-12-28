<script lang="ts">
	import { PUBLIC_ORDER_URL } from '$app/env/public';
	import {
		PACKAGE_META,
		REPORT_TYPE_META,
		URGENCY_META,
		calculateQuote,
		formatIdr,
		type PackageType,
		type ReportType,
		type UrgencyLevel
	} from '#lib/quote.ts';
	import {
		CONTACT_EMAIL,
		INSTAGRAM_HANDLE,
		INSTAGRAM_URL,
		buildWhatsAppOrderMessage,
		buildWhatsAppUrl
	} from '#lib/contacts.ts';
	import { ArrowRight, Calculator, CheckCircle2, Mail } from 'lucide-svelte';

	interface Props {
		selectedReportType?: ReportType;
	}

	let { selectedReportType = $bindable<ReportType>('pkl') }: Props = $props();

	let packageType = $state<PackageType>('paket_lengkap');
	let estimatedPages = $state(30);
	let chapters = $state(5);
	let urgency = $state<UrgencyLevel>('reguler');

	const chapterOptions = [4, 5, 6, 7, 8];
	const urgencyOptions: UrgencyLevel[] = ['reguler', 'prioritas', 'express'];

	const quote = $derived(
		calculateQuote({
			reportType: selectedReportType,
			packageType,
			estimatedPages,
			chapters,
			urgency
		})
	);

	const whatsappOrderUrl = $derived(
		buildWhatsAppUrl(
			buildWhatsAppOrderMessage({
				packageLabel: PACKAGE_META[packageType].label,
				reportLabel: REPORT_TYPE_META[selectedReportType].label,
				estimatedPages,
				chapters,
				urgencyLabel: `${URGENCY_META[urgency].label} (${URGENCY_META[urgency].windowLabel})`,
				totalFormatted: formatIdr(quote.totalPriceIdr)
			})
		)
	);

	function activatePackage(pkg: PackageType) {
		packageType = pkg;
		document.getElementById('quote-simulator')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
	}
</script>

<section id="harga" class="py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="reveal-block max-w-2xl">
			<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
				Paket &amp; Transparansi Harga
			</p>
			<h2
				class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
				style="color: var(--ink-primary);"
			>
				Pilih paket yang pas, hitung estimasi langsung di sini.
			</h2>
			<p class="mt-3 text-sm leading-relaxed sm:text-base" style="color: var(--ink-secondary);">
				Rumus estimasi di bawah memakai logika transparan yang sama dengan sistem quote internal
				<span class="font-semibold" style="color: var(--ink-primary);">diformat.id</span> — tanpa biaya tersembunyi.
			</p>
		</div>

		<!-- Package Cards -->
		<div class="reveal-grid mt-10 grid gap-6 md:grid-cols-2">
			{#each ['paket_rapi', 'paket_lengkap'] as pkgKey (pkgKey)}
				{@const key = pkgKey as PackageType}
				{@const meta = PACKAGE_META[key]}
				{@const isFeatured = key === 'paket_lengkap'}
				{@const isActive = packageType === key}
				<article
					class="reveal-item paper-card flex flex-col p-6 sm:p-8"
					style={isActive
						? 'border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent), var(--paper-shadow-hover);'
						: ''}
				>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3 class="text-xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
							{meta.label}
						</h3>
						{#if isFeatured}
							<span class="rounded-full bg-[#FEF08A] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.06em] text-[#0F172A] uppercase">
								Paling Lengkap
							</span>
						{:else}
							<span class="pill-label pill-cobalt">Naskah Siap</span>
						{/if}
					</div>

					<p class="tabular-nums mt-4 text-3xl font-extrabold tracking-[-0.03em]" style="color: var(--ink-primary);">
						{meta.startingDisplay}
						<span class="text-xs font-semibold tracking-normal" style="color: var(--ink-muted);">
							/ dokumen
						</span>
					</p>
					<p class="mt-2.5 text-sm leading-relaxed" style="color: var(--ink-secondary);">
						{meta.tagline}
					</p>

					<ul class="mt-6 flex-1 space-y-2.5 text-sm" style="color: var(--ink-secondary);">
						{#each meta.features as feat (feat)}
							<li class="flex items-start gap-2.5">
								<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#93C5FD]" />
								<span>{feat}</span>
							</li>
						{/each}
					</ul>

					<button
						id={`pkg-select-${key}`}
						type="button"
						onclick={() => activatePackage(key)}
						class="mt-7 w-full {isActive ? 'btn-cobalt' : 'btn-ghost'}"
					>
						{isActive ? 'Aktif di Simulator' : `Simulasikan ${meta.label}`}
						<ArrowRight class="h-4 w-4" />
					</button>
				</article>
			{/each}
		</div>

		<!-- Interactive Quote Simulator -->
		<div id="quote-simulator" class="reveal-block paper-card mt-8 overflow-hidden">
			<div class="grid lg:grid-cols-12">
				<!-- Controls -->
				<div class="space-y-6 p-6 sm:p-8 lg:col-span-7">
					<div class="flex items-center gap-2.5">
						<span
							class="flex h-9 w-9 items-center justify-center rounded-xl"
							style="background-color: var(--accent-soft); color: var(--accent-text);"
						>
							<Calculator class="h-4 w-4" />
						</span>
						<div>
							<h3 class="text-base font-extrabold" style="color: var(--ink-primary);">
								Simulator Estimasi Harga
							</h3>
							<p class="text-xs" style="color: var(--ink-muted);">
								Sesuaikan jenis laporan, panjang halaman, dan deadline.
							</p>
						</div>
					</div>

					<div class="grid gap-5 sm:grid-cols-2">
						<div>
							<span class="mb-2 block text-xs font-bold" style="color: var(--ink-secondary);">
								Paket Pengerjaan
							</span>
							<div
								class="grid grid-cols-2 gap-1.5 rounded-xl border p-1"
								style="background-color: var(--bg-elevated); border-color: var(--border-hairline);"
							>
								<button
									id="sim-pkg-rapi"
									type="button"
									onclick={() => (packageType = 'paket_rapi')}
									class="rounded-lg px-3 py-2 text-xs font-bold transition-colors"
									style={packageType === 'paket_rapi'
										? 'background-color: var(--accent); color: #ffffff;'
										: 'color: var(--ink-secondary);'}
								>
									Paket Rapi
								</button>
								<button
									id="sim-pkg-lengkap"
									type="button"
									onclick={() => (packageType = 'paket_lengkap')}
									class="rounded-lg px-3 py-2 text-xs font-bold transition-colors"
									style={packageType === 'paket_lengkap'
										? 'background-color: var(--accent); color: #ffffff;'
										: 'color: var(--ink-secondary);'}
								>
									Paket Lengkap
								</button>
							</div>
						</div>

						<div>
							<label
								for="sim-report-type"
								class="mb-2 block text-xs font-bold"
								style="color: var(--ink-secondary);"
							>
								Jenis Laporan
							</label>
							<select
								id="sim-report-type"
								class="archival-input text-sm font-semibold"
								bind:value={selectedReportType}
							>
								<option value="pkl">PKL / Prakerin</option>
								<option value="kkn">KKN / Pengabdian</option>
								<option value="lpj">LPJ Organisasi</option>
								<option value="lainnya">Laporan Akademik Lainnya</option>
							</select>
						</div>
					</div>

					<div class="grid gap-5 sm:grid-cols-2">
						<div>
							<div class="mb-2 flex items-center justify-between">
								<label for="sim-pages-range" class="text-xs font-bold" style="color: var(--ink-secondary);">
									Perkiraan Halaman
								</label>
								<span
									class="tabular-nums rounded-md px-2 py-0.5 font-mono text-xs font-bold"
									style="background-color: var(--accent-soft); color: var(--accent-text);"
								>
									~{estimatedPages} hal
								</span>
							</div>
							<input
								id="sim-pages-range"
								type="range"
								min="10"
								max="100"
								step="5"
								bind:value={estimatedPages}
								class="range-cobalt"
							/>
							<div class="mt-1.5 flex justify-between font-mono text-[10px]" style="color: var(--ink-muted);">
								<span>10</span>
								<span>50</span>
								<span>100 hal</span>
							</div>
						</div>

						<div>
							<span class="mb-2 block text-xs font-bold" style="color: var(--ink-secondary);">
								Jumlah BAB
							</span>
							<div class="flex flex-wrap gap-1.5">
								{#each chapterOptions as ch (ch)}
									<button
										id={`sim-chapter-${ch}`}
										type="button"
										onclick={() => (chapters = ch)}
										class="tabular-nums rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors"
										style={chapters === ch
											? 'background-color: var(--accent); border-color: var(--accent); color: #ffffff;'
											: 'background-color: var(--bg-surface); border-color: var(--border-hairline); color: var(--ink-secondary);'}
									>
										{ch}
									</button>
								{/each}
							</div>
						</div>
					</div>

					<div>
						<span class="mb-2 block text-xs font-bold" style="color: var(--ink-secondary);">
							Target Deadline
						</span>
						<div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
							{#each urgencyOptions as opt (opt)}
								{@const meta = URGENCY_META[opt]}
								<button
									id={`sim-urgency-${opt}`}
									type="button"
									onclick={() => (urgency = opt)}
									class="rounded-xl border px-3.5 py-2.5 text-left transition-colors"
									style={urgency === opt
										? 'background-color: var(--accent-soft); border-color: var(--accent); color: var(--ink-primary);'
										: 'background-color: var(--bg-elevated); border-color: var(--border-hairline); color: var(--ink-secondary);'}
								>
									<p class="text-xs font-extrabold">{meta.label}</p>
									<p class="mt-0.5 font-mono text-[10px]" style="color: var(--ink-muted);">
										{meta.windowLabel}{meta.multiplier > 0 ? ` · +${meta.multiplier * 100}%` : ''}
									</p>
								</button>
							{/each}
						</div>
					</div>
				</div>

				<!-- Result Summary Panel -->
				<div
					class="flex flex-col justify-between border-t p-6 text-white sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l"
					style="background-color: var(--bg-dark-strip); border-color: var(--border-dark);"
				>
					<div>
						<p class="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase">
							Ringkasan Estimasi
						</p>
						<p
							id="sim-total-price"
							class="tabular-nums mt-2 text-4xl font-extrabold tracking-[-0.03em] text-[#FEF08A]"
						>
							{formatIdr(quote.totalPriceIdr)}
						</p>
						<p class="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{quote.rationale}</p>

						<ul class="mt-6 space-y-2.5 border-t border-[#334155] pt-5 text-xs">
							{#each quote.breakdown as row (row.label)}
								<li class="flex items-start justify-between gap-3">
									<span class="text-[#CBD5E1]">{row.label}</span>
									<span class="tabular-nums shrink-0 font-mono font-semibold text-white">
										{formatIdr(row.amountIdr)}
									</span>
								</li>
							{/each}
						</ul>
					</div>

					<div class="mt-7 space-y-2.5">
						<a
							id="sim-cta-order"
							href={`${PUBLIC_ORDER_URL}?type=${selectedReportType}&package=${packageType}`}
							target="_blank"
							rel="noopener noreferrer"
							class="btn-cobalt w-full py-3 text-sm"
						>
							Pesan Paket Ini di Form Order
							<ArrowRight class="h-4 w-4" />
						</a>

						<p class="pt-1 text-center text-[11px] font-medium text-[#94A3B8]">
							Lebih nyaman pesan langsung ke manusia?
						</p>

						<a
							id="sim-cta-whatsapp"
							href={whatsappOrderUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#059669]/55 bg-[#059669]/18 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#34D399] hover:bg-[#059669]/28"
						>
							<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-[#34D399]" aria-hidden="true">
								<path
									d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
								/>
							</svg>
							Pesan via WhatsApp Business
						</a>

						<div class="grid grid-cols-2 gap-2">
							<a
								id="sim-cta-instagram"
								href={INSTAGRAM_URL}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
							>
								<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0 fill-[#93C5FD]" aria-hidden="true">
									<path
										d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
									/>
								</svg>
								DM {INSTAGRAM_HANDLE}
							</a>
							<a
								id="sim-cta-email"
								href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
									`Konsultasi ${PACKAGE_META[packageType].label} - ${REPORT_TYPE_META[selectedReportType].label}`
								)}`}
								class="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#334155] bg-[#1E293B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
							>
								<Mail class="h-3.5 w-3.5 shrink-0 text-[#FEF08A]" />
								Email
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
