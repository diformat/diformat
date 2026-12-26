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
						<a
							id="sim-cta-email"
							href={`mailto:diformat.id@gmail.com?subject=${encodeURIComponent(
								`Konsultasi ${PACKAGE_META[packageType].label} - ${REPORT_TYPE_META[selectedReportType].label}`
							)}`}
							class="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#334155] bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
						>
							<Mail class="h-3.5 w-3.5 text-[#93C5FD]" />
							Tanya Dulu via Email
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
