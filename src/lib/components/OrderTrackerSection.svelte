<script lang="ts">
	import { onMount } from 'svelte';
	import { PUBLIC_API_BASE_URL } from '$app/env/public';
	import {
		DEMO_ORDER_PHONE,
		DEMO_ORDER_STATUS,
		ORDER_STATUS_META,
		PIPELINE_STEPS,
		OrderLookupError,
		fetchOrderStatus,
		formatIdr,
		formatShortDate,
		type PublicOrderStatusResponse
	} from '#lib/quote.ts';
	import { FileText, Phone, Search, ShieldCheck, Sparkles } from 'lucide-svelte';

	let lookupCode = $state('');
	let lookupPhone = $state('');
	let loading = $state(false);
	let errorMessage = $state('');
	let result = $state<PublicOrderStatusResponse | null>(null);

	onMount(() => {
		try {
			const params = new URLSearchParams(window.location.search);
			const prefillCode = params.get('order')?.trim();
			if (prefillCode) {
				lookupCode = prefillCode.toUpperCase();
			}
		} catch {
			// Ignore URL parsing issues in restricted environments
		}
	});

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const code = lookupCode.trim();
		const phone = lookupPhone.trim();

		if (!code) {
			errorMessage = 'Masukkan kode order terlebih dahulu, mis. DF-261227-AB12.';
			return;
		}
		if (!phone) {
			errorMessage = 'Masukkan nomor WhatsApp yang dipakai saat order (minimal 8 digit).';
			return;
		}

		loading = true;
		errorMessage = '';
		result = null;
		try {
			result = await fetchOrderStatus(code, phone, PUBLIC_API_BASE_URL);
		} catch (err) {
			if (err instanceof OrderLookupError && err.status === 429 && err.retryAfterSecs) {
				errorMessage = `${err.message}`;
			} else {
				errorMessage =
					err instanceof Error
						? err.message
						: 'Tidak dapat memuat status order saat ini.';
			}
		} finally {
			loading = false;
		}
	}

	function loadDemo() {
		lookupCode = DEMO_ORDER_STATUS.order_code;
		lookupPhone = DEMO_ORDER_PHONE;
		errorMessage = '';
		result = DEMO_ORDER_STATUS;
	}

	const currentStepIndex = $derived(result ? PIPELINE_STEPS.indexOf(result.status) : -1);
	const isDemoResult = $derived(
		result !== null && result.order_code === DEMO_ORDER_STATUS.order_code
	);
	const progressWidth = $derived(
		result ? Math.max(4, Math.min(100, result.progress_percent)) : 0
	);
</script>

<section id="cek-order" class="py-16 sm:py-24">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		<div class="reveal-block text-center">
			<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
				Pelacakan Publik Non-PII
			</p>
			<h2
				class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
				style="color: var(--ink-primary);"
			>
				Cek progres laporanmu kapan saja.
			</h2>
			<p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style="color: var(--ink-secondary);">
				Masukkan kode tracking <span class="font-mono font-semibold">DF-YYMMDD-XXXX</span> dan
				nomor WhatsApp yang kamu pakai saat order. Status ditarik langsung dari server API tanpa
				menampilkan isi dokumen atau data pribadi penuh.
			</p>
		</div>

		<div class="reveal-block paper-card mt-8 p-5 sm:p-8">
			<form onsubmit={handleSubmit} class="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
				<div class="sm:col-span-5">
					<label
						for="tracker-code-input"
						class="mb-1.5 block text-xs font-bold"
						style="color: var(--ink-secondary);"
					>
						Kode Tracking Order
					</label>
					<input
						id="tracker-code-input"
						type="text"
						class="archival-input font-mono uppercase"
						placeholder="Mis. DF-261227-AB12"
						bind:value={lookupCode}
						autocomplete="off"
						spellcheck="false"
					/>
				</div>

				<div class="sm:col-span-4">
					<label
						for="tracker-phone-input"
						class="mb-1.5 block text-xs font-bold"
						style="color: var(--ink-secondary);"
					>
						No. WhatsApp Saat Order
					</label>
					<div class="relative">
						<Phone
							class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
							style="color: var(--ink-muted);"
							aria-hidden="true"
						/>
						<input
							id="tracker-phone-input"
							type="tel"
							inputmode="tel"
							class="archival-input pl-9"
							placeholder="Mis. 081234567890"
							bind:value={lookupPhone}
							autocomplete="tel"
						/>
					</div>
				</div>

				<div class="sm:col-span-3">
					<button
						id="tracker-submit-btn"
						type="submit"
						class="btn-cobalt w-full shrink-0"
						disabled={loading}
					>
						<Search class="h-4 w-4" />
						{loading ? 'Mencari...' : 'Cek Progres'}
					</button>
				</div>
			</form>

			<div class="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs" style="color: var(--ink-muted);">
				<span class="inline-flex items-center gap-1.5">
					<ShieldCheck class="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
					Diverifikasi via POST &amp; nomor WA — tidak dikirim lewat URL.
				</span>
				<button
					id="tracker-demo-btn"
					type="button"
					onclick={loadDemo}
					class="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#93C5FD] dark:hover:text-white"
				>
					<Sparkles class="h-3.5 w-3.5" />
					Coba contoh {DEMO_ORDER_STATUS.order_code}
				</button>
			</div>

			{#if errorMessage}
				<div
					id="tracker-error-alert"
					role="alert"
					class="mt-5 rounded-xl border p-3.5 text-sm font-medium"
					style="background-color: var(--danger-soft); border-color: var(--danger-border); color: var(--danger);"
				>
					{errorMessage}
				</div>
			{/if}

			{#if result}
				<div id="tracker-result-panel" class="mt-6 space-y-5 border-t pt-6" style="border-color: var(--border-hairline);">
					<div class="flex flex-wrap items-start justify-between gap-3">
						<div class="space-y-0.5">
							<p class="font-mono text-lg font-extrabold tracking-wide sm:text-xl" style="color: var(--ink-primary);">
								{result.order_code}
								{#if isDemoResult}
									<span class="ml-1.5 rounded bg-[#FEF08A] px-1.5 py-0.5 align-middle font-mono text-[10px] text-[#0F172A]">
										CONTOH
									</span>
								{/if}
							</p>
							<p class="text-xs font-semibold" style="color: var(--ink-secondary);">
								Atas nama:
								<span class="font-bold" style="color: var(--ink-primary);">{result.client_name_masked}</span>
								· <span class="uppercase">{result.report_type}</span>
								· {result.package_type === 'paket_lengkap' ? 'Paket Lengkap' : 'Paket Rapi'}
							</p>
						</div>
						<span class="pill-label pill-cobalt">
							{result.status_label || ORDER_STATUS_META[result.status]?.label || result.status}
						</span>
					</div>

					<!-- Status Summary & Progress Bar -->
					<div
						class="space-y-2.5 rounded-xl border p-4"
						style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
					>
						<div class="flex items-center justify-between gap-3">
							<p class="text-xs font-semibold sm:text-sm" style="color: var(--ink-primary);">
								{result.status_description || ORDER_STATUS_META[result.status]?.description || ''}
							</p>
							<span class="tabular-nums shrink-0 font-mono text-xs font-extrabold" style="color: var(--accent-text);">
								{result.progress_percent}%
							</span>
						</div>
						<div
							role="progressbar"
							aria-valuenow={result.progress_percent}
							aria-valuemin={0}
							aria-valuemax={100}
							aria-label="Persentase progres order"
							class="h-2.5 w-full overflow-hidden rounded-full"
							style="background-color: var(--bg-subtle);"
						>
							<div
								class="h-full rounded-full transition-all duration-300"
								style="width: {progressWidth}%; background-color: var(--accent);"
							></div>
						</div>
					</div>

					<!-- Pipeline Stage Pills -->
					<div class="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-7">
						{#each PIPELINE_STEPS as step, idx (step)}
							<div
								class="rounded-xl border px-2.5 py-2 text-center text-[11px] font-bold transition-colors"
								style={idx === currentStepIndex
									? 'background-color: var(--accent); border-color: var(--accent); color: #ffffff;'
									: idx < currentStepIndex
										? 'background-color: var(--accent-soft); border-color: var(--accent-soft-border); color: var(--accent-text);'
										: 'background-color: var(--bg-elevated); border-color: var(--border-hairline); color: var(--ink-muted);'}
							>
								{ORDER_STATUS_META[step]?.shortLabel ?? step}
							</div>
						{/each}
					</div>

					<!-- 4-Card Metadata Grid -->
					<div class="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Estimasi Biaya
							</p>
							<p class="tabular-nums mt-0.5 font-extrabold" style="color: var(--ink-primary);">
								{formatIdr(result.estimated_total_idr)}
							</p>
							<p class="mt-0.5 text-[11px]" style="color: var(--ink-muted);">
								{#if result.urgency_level}
									Urgensi: <span class="font-semibold capitalize">{result.urgency_level}</span>
								{/if}
								{#if result.estimated_pages}
									{result.urgency_level ? ' · ' : ''}±{result.estimated_pages} hal
								{/if}
							</p>
						</div>

						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								File .docx
							</p>
							<p class="mt-0.5 font-extrabold" style="color: var(--ink-primary);">
								{result.has_docx ? 'Sudah Dibangun' : 'Menunggu Proses'}
							</p>
							{#if result.generated_docx_filename}
								<p
									class="mt-0.5 truncate font-mono text-[11px]"
									style="color: var(--ink-muted);"
									title={result.generated_docx_filename}
								>
									{result.generated_docx_filename}
								</p>
							{/if}
						</div>

						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Target Deadline
							</p>
							<p class="mt-0.5 font-extrabold" style="color: var(--ink-primary);">
								{formatShortDate(result.deadline_at)}
							</p>
							<p class="mt-0.5 text-[11px]" style="color: var(--ink-muted);">
								Masuk: {formatShortDate(result.created_at)}
							</p>
						</div>

						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Update Terakhir
							</p>
							<p class="mt-0.5 font-extrabold" style="color: var(--ink-primary);">
								{formatShortDate(result.updated_at)}
							</p>
							{#if result.completed_at}
								<p class="mt-0.5 text-[11px] font-semibold" style="color: var(--success);">
									Selesai: {formatShortDate(result.completed_at)}
								</p>
							{/if}
						</div>
					</div>

					<!-- QA Summary Banner -->
					{#if result.qa_score !== null || result.needs_client_confirmation_count > 0}
						<div
							class="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5"
							style="border-color: var(--accent-soft-border); background-color: var(--accent-soft);"
						>
							<div class="space-y-0.5">
								<p class="text-xs font-extrabold tracking-[0.05em] uppercase" style="color: var(--accent-text);">
									Hasil Pemeriksaan Kualitas (QA)
								</p>
								<p class="text-xs sm:text-sm" style="color: var(--ink-primary);">
									{#if result.needs_client_confirmation_count > 0}
										Ada <strong>{result.needs_client_confirmation_count}</strong> bagian bertanda
										<span class="font-mono text-xs">[PERLU KONFIRMASI KLIEN]</span> yang akan
										dikonfirmasi lewat WhatsApp.
									{:else}
										Seluruh data utama laporan sudah lengkap tanpa catatan konfirmasi tambahan.
									{/if}
								</p>
							</div>
							{#if result.qa_score !== null}
								<div
									class="shrink-0 rounded-xl border px-3.5 py-2 text-center"
									style="background-color: var(--bg-surface); border-color: var(--border-hairline);"
								>
									<p class="text-[10px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
										Skor QA
									</p>
									<p class="tabular-nums text-lg font-extrabold" style="color: var(--ink-primary);">
										{result.qa_score}/100
									</p>
								</div>
							{/if}
						</div>
					{/if}

					<!-- Outline Chapters -->
					{#if result.outline_chapters.length > 0}
						<div
							class="space-y-2.5 rounded-xl border p-4"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Daftar Bab yang Disusun ({result.outline_chapters.length} Bab)
							</p>
							<ul class="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2 sm:text-sm">
								{#each result.outline_chapters as chapter, idx (`ch-${idx}`)}
									<li
										class="flex items-start gap-2 rounded-lg border px-2.5 py-1.5"
										style="border-color: var(--border-hairline); background-color: var(--bg-surface); color: var(--ink-primary);"
									>
										<FileText class="mt-0.5 h-3.5 w-3.5 shrink-0" style="color: var(--accent-text);" />
										<span>{chapter}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>
