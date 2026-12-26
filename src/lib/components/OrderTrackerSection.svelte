<script lang="ts">
	import { PUBLIC_API_BASE_URL } from '$app/env/public';
	import {
		DEMO_ORDER_STATUS,
		ORDER_STATUS_META,
		PIPELINE_STEPS,
		fetchOrderStatus,
		formatIdr,
		formatShortDate,
		type PublicOrderStatusResponse
	} from '#lib/quote.ts';
	import { Search, ShieldCheck, Sparkles } from 'lucide-svelte';

	let lookupCode = $state('');
	let loading = $state(false);
	let errorMessage = $state('');
	let result = $state<PublicOrderStatusResponse | null>(null);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const code = lookupCode.trim();
		if (!code) {
			errorMessage = 'Masukkan kode order, mis. DFM-2612-DEMO.';
			return;
		}

		loading = true;
		errorMessage = '';
		result = null;
		try {
			result = await fetchOrderStatus(code, PUBLIC_API_BASE_URL);
		} catch (err) {
			errorMessage =
				err instanceof Error
					? err.message
					: 'Tidak dapat memuat status order saat ini.';
		} finally {
			loading = false;
		}
	}

	function loadDemo() {
		lookupCode = DEMO_ORDER_STATUS.order_code;
		errorMessage = '';
		result = DEMO_ORDER_STATUS;
	}

	const currentStepIndex = $derived(result ? PIPELINE_STEPS.indexOf(result.status) : -1);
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
				Masukkan kode tracking <span class="font-mono font-semibold">DFM-XXXX-XXXX</span> untuk
				melihat status tahap pengerjaan tanpa menampilkan nama, nomor WhatsApp, atau isi dokumenmu.
			</p>
		</div>

		<div class="reveal-block paper-card mt-8 p-5 sm:p-8">
			<form onsubmit={handleSubmit} class="flex flex-col gap-3 sm:flex-row">
				<label for="tracker-code-input" class="sr-only">Kode tracking order</label>
				<input
					id="tracker-code-input"
					type="text"
					class="archival-input flex-1 font-mono uppercase"
					placeholder="Mis. DFM-2612-AB12"
					bind:value={lookupCode}
					autocomplete="off"
					spellcheck="false"
				/>
				<button id="tracker-submit-btn" type="submit" class="btn-cobalt shrink-0" disabled={loading}>
					<Search class="h-4 w-4" />
					{loading ? 'Mencari...' : 'Cek Progres'}
				</button>
			</form>

			<div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs" style="color: var(--ink-muted);">
				<span class="inline-flex items-center gap-1.5">
					<ShieldCheck class="h-3.5 w-3.5 text-[#059669] dark:text-[#34D399]" />
					Hanya menampilkan status non-PII.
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
					role="alert"
					class="mt-5 rounded-xl border p-3.5 text-sm font-medium"
					style="background-color: var(--danger-soft); border-color: var(--danger-border); color: var(--danger);"
				>
					{errorMessage}
				</div>
			{/if}

			{#if result}
				<div class="mt-6 space-y-5 border-t pt-6" style="border-color: var(--border-hairline);">
					<div class="flex flex-wrap items-center justify-between gap-3">
						<div>
							<p class="font-mono text-lg font-extrabold tracking-wide" style="color: var(--ink-primary);">
								{result.order_code}
							</p>
							<p class="mt-0.5 text-xs font-bold uppercase" style="color: var(--ink-muted);">
								{result.report_type} · {result.package_type === 'paket_lengkap' ? 'Paket Lengkap' : 'Paket Rapi'}
								{#if result.order_code === DEMO_ORDER_STATUS.order_code}
									<span class="ml-1.5 rounded bg-[#FEF08A] px-1.5 py-0.5 font-mono text-[10px] text-[#0F172A]">
										CONTOH
									</span>
								{/if}
							</p>
						</div>
						<span class="pill-label pill-cobalt">
							{ORDER_STATUS_META[result.status]?.label ?? result.status}
						</span>
					</div>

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

					<div class="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Estimasi
							</p>
							<p class="tabular-nums mt-0.5 font-bold" style="color: var(--ink-primary);">
								{formatIdr(result.estimated_total_idr)}
							</p>
						</div>
						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								File .docx
							</p>
							<p class="mt-0.5 font-bold" style="color: var(--ink-primary);">
								{result.has_docx ? 'Sudah dibangun' : 'Menunggu proses'}
							</p>
						</div>
						<div
							class="rounded-xl border p-3.5"
							style="border-color: var(--border-hairline); background-color: var(--bg-elevated);"
						>
							<p class="text-[11px] font-bold tracking-[0.06em] uppercase" style="color: var(--ink-muted);">
								Update Terakhir
							</p>
							<p class="mt-0.5 font-bold" style="color: var(--ink-primary);">
								{formatShortDate(result.updated_at)}
							</p>
						</div>
					</div>
				</div>
			{/if}
		</div>
	</div>
</section>
