<script lang="ts">
	import { AlertTriangle, CheckCircle2, FileCheck2, FileWarning } from 'lucide-svelte';

	type CompareMode = 'split' | 'before' | 'after';
	let mode = $state<CompareMode>('split');

	const beforeIssues = [
		'Margin campur (kiri 2.5 cm, kanan 3.8 cm) — gagal cetak jilid',
		'Daftar isi diketik titik manual, halaman geser tiap diedit',
		'Halaman cover ikut bernomor angka Arab "1"',
		'Spasi & ukuran font lompat antar BAB tanpa Heading style'
	];

	const afterSpecs = [
		'Margin 4-4-3-3 cm dikonversi presisi cm → twips OOXML',
		'Field TOC otomatis Microsoft Word (tinggal klik Update Field)',
		'Section Break rapi: Romawi (i, ii, iii) & Arab (1, 2, 3)',
		'Native Heading 1 & 2, spasi 1.5, audit konsistensi istilah'
	];
</script>

<section id="transformasi" class="py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="reveal-block flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
			<div class="max-w-2xl">
				<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
					Transformasi Dokumen
				</p>
				<h2
					class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
					style="color: var(--ink-primary);"
				>
					Dari naskah mentah ke <span class="stabilo-mark">siap kumpul.</span>
				</h2>
				<p class="mt-3 text-sm leading-relaxed sm:text-base" style="color: var(--ink-secondary);">
					Bandingkan kondisi file sebelum dirapihin dengan hasil rakitan OOXML
					<span class="font-mono text-[0.9em]">.docx</span> yang tetap enak diedit di Microsoft Word.
				</p>
			</div>

			<div
				role="tablist"
				aria-label="Mode tampilan perbandingan"
				class="inline-flex w-fit rounded-full border p-1"
				style="background-color: var(--bg-surface); border-color: var(--border-hairline);"
			>
				<button
					id="compare-tab-split"
					type="button"
					role="tab"
					aria-selected={mode === 'split'}
					onclick={() => (mode = 'split')}
					class="segmented-pill {mode === 'split' ? 'segmented-pill-active' : ''}"
				>
					Bandingkan
				</button>
				<button
					id="compare-tab-before"
					type="button"
					role="tab"
					aria-selected={mode === 'before'}
					onclick={() => (mode = 'before')}
					class="segmented-pill {mode === 'before' ? 'segmented-pill-active' : ''}"
				>
					Sebelum
				</button>
				<button
					id="compare-tab-after"
					type="button"
					role="tab"
					aria-selected={mode === 'after'}
					onclick={() => (mode = 'after')}
					class="segmented-pill {mode === 'after' ? 'segmented-pill-active' : ''}"
				>
					Sesudah
				</button>
			</div>
		</div>

		<div
			class="mt-10 grid gap-6 {mode === 'split' ? 'lg:grid-cols-2' : 'mx-auto max-w-2xl grid-cols-1'}"
		>
			{#if mode === 'split' || mode === 'before'}
				<article
					data-parallax-drift="before"
					class="paper-card flex flex-col p-5 sm:p-7"
				>
					<div class="flex items-center justify-between gap-3">
						<span
							class="pill-label border"
							style="background-color: var(--danger-soft); border-color: var(--danger-border); color: var(--danger);"
						>
							<FileWarning class="h-3.5 w-3.5" />
							Sebelum Diformat
						</span>
						<span class="font-mono text-xs" style="color: var(--ink-muted);">draft_final_revisi9.docx</span>
					</div>

					<!-- Simulated messy page -->
					<div
						class="mt-5 flex-1 rounded-xl border border-dashed p-4 font-mono text-xs sm:p-5"
						style="background-color: var(--bg-elevated); border-color: var(--danger-border); color: var(--ink-secondary);"
					>
						<p class="text-right text-[10px]" style="color: var(--danger);">Hal. 1 (cover ikut bernomor)</p>
						<p class="mt-2 text-left text-[13px] font-bold" style="color: var(--ink-primary);">
							bab 1 pendahuluan
						</p>
						<p class="mt-2 pl-3 leading-loose" style="color: var(--ink-muted);">
							Daftar Isi:
							<br />kata pengantar .................. 2
							<br />bab I pendahuluan ............... 5
							<br />bab II tinjauan ................. 14
						</p>
						<div class="mt-4 flex items-center gap-2 text-[11px] font-medium" style="color: var(--danger);">
							<AlertTriangle class="h-3.5 w-3.5 shrink-0" />
							<span>Spacing acak (1.0 / 2.0), gambar loncat ke halaman berikutnya.</span>
						</div>
					</div>

					<ul class="mt-5 space-y-2.5 text-sm" style="color: var(--ink-secondary);">
						{#each beforeIssues as issue (issue)}
							<li class="flex items-start gap-2.5">
								<AlertTriangle class="mt-0.5 h-4 w-4 shrink-0" style="color: var(--danger);" />
								<span>{issue}</span>
							</li>
						{/each}
					</ul>
				</article>
			{/if}

			{#if mode === 'split' || mode === 'after'}
				<article
					data-parallax-drift="after"
					class="paper-card relative flex flex-col overflow-hidden p-5 sm:p-7"
					style="border-color: var(--accent-soft-border);"
				>
					<div class="flex items-center justify-between gap-3">
						<span class="pill-label pill-cobalt">
							<FileCheck2 class="h-3.5 w-3.5" />
							Sesudah Diformat
						</span>
						<span class="font-mono text-xs font-semibold text-[#059669] dark:text-[#34D399]">
							QA 98 / 100
						</span>
					</div>

					<!-- Simulated crisp Cobalt Fold OOXML document -->
					<div
						class="mt-5 flex-1 rounded-xl border p-4 sm:p-5"
						style="background-color: var(--bg-canvas); border-color: var(--border-strong);"
					>
						<div class="flex items-center justify-between border-b pb-2.5 font-mono text-[10px]" style="border-color: var(--border-hairline); color: var(--accent-text);">
							<span>MARGIN 4–4–3–3 CM</span>
							<span>SECTION BREAK: i, ii → 1</span>
						</div>

						<div class="mt-3.5 text-center">
							<p class="font-mono text-[10px] font-semibold uppercase tracking-[0.1em]" style="color: var(--ink-muted);">
								Heading 1 · Native Style
							</p>
							<p class="mt-0.5 text-sm font-extrabold tracking-tight" style="color: var(--ink-primary);">
								BAB I · PENDAHULUAN
							</p>
						</div>

						<div class="mt-3.5 space-y-1.5 font-mono text-[11px]" style="color: var(--ink-secondary);">
							<div class="flex items-baseline justify-between gap-2">
								<span>Kata Pengantar</span>
								<span class="flex-1 border-b border-dotted" style="border-color: var(--border-strong);"></span>
								<span class="tabular-nums">ii</span>
							</div>
							<div class="flex items-baseline justify-between gap-2">
								<span>Daftar Isi Otomatis</span>
								<span class="flex-1 border-b border-dotted" style="border-color: var(--border-strong);"></span>
								<span class="tabular-nums">iii</span>
							</div>
							<div class="flex items-baseline justify-between gap-2 font-semibold" style="color: var(--ink-primary);">
								<span>BAB I Pendahuluan</span>
								<span class="flex-1 border-b border-dotted" style="border-color: var(--border-strong);"></span>
								<span class="tabular-nums">1</span>
							</div>
						</div>

						<div
							class="mt-4 flex items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[10px] font-semibold"
							style="background-color: var(--success-soft); color: var(--success);"
						>
							<span>Siap diedit penuh di MS Word</span>
							<span>Hal. 1</span>
						</div>
					</div>

					<ul class="mt-5 space-y-2.5 text-sm" style="color: var(--ink-secondary);">
						{#each afterSpecs as spec (spec)}
							<li class="flex items-start gap-2.5">
								<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" style="color: var(--success);" />
								<span>{spec}</span>
							</li>
						{/each}
					</ul>
				</article>
			{/if}
		</div>
	</div>
</section>
