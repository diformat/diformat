<script lang="ts">
	import { ORDER_STATUS_META, PIPELINE_STEPS } from '#lib/quote.ts';
	import { ShieldCheck } from 'lucide-svelte';
</script>

<section id="alur" class="py-16 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
			<!-- Sticky editorial intro -->
			<div class="lg:col-span-4">
				<div class="reveal-block lg:sticky lg:top-24">
					<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
						AI Agents + Human-in-the-Loop
					</p>
					<h2
						class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
						style="color: var(--ink-primary);"
					>
						7 tahap transparan, 4 gerbang persetujuan manusia.
					</h2>
					<p class="mt-3 text-sm leading-relaxed sm:text-base" style="color: var(--ink-secondary);">
						Otomatisasi mempercepat pekerjaan teknis yang repetitif, tetapi keputusan penting
						seperti harga, struktur bab, audit akhir, dan publikasi selalu berhenti menunggu
						persetujuan manusia.
					</p>

					<div
						class="mt-6 rounded-xl border p-4"
						style="background-color: var(--accent-soft); border-color: var(--accent-soft-border);"
					>
						<div class="flex items-center gap-2 text-xs font-extrabold" style="color: var(--accent-text);">
							<ShieldCheck class="h-4 w-4 shrink-0" />
							<span>Guardrail Anti-Asal</span>
						</div>
						<p class="mt-1.5 text-xs leading-relaxed" style="color: var(--ink-secondary);">
							Tahap penyusunan file <span class="font-mono">.docx</span> dikunci sampai outline BAB
							disetujui secara eksplisit pada Gate 2.
						</p>
					</div>
				</div>
			</div>

			<!-- Scrubbed Cobalt progress rail & 7 step cards -->
			<div class="relative lg:col-span-8">
				<div
					aria-hidden="true"
					class="absolute top-3 bottom-3 left-5 w-0.5 rounded-full sm:left-6"
					style="background-color: var(--border-hairline);"
				></div>
				<div
					id="pipeline-progress-fill"
					aria-hidden="true"
					class="absolute top-3 bottom-3 left-5 w-0.5 origin-top rounded-full bg-[#2563EB] sm:left-6"
				></div>

				<ol class="reveal-grid space-y-4">
					{#each PIPELINE_STEPS as step, idx (step)}
						{@const meta = ORDER_STATUS_META[step]}
						<li class="reveal-item relative flex gap-4 pl-12 sm:gap-5 sm:pl-16">
							<span
								class="tabular-nums absolute top-4 left-1.5 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-xs font-bold sm:left-2.5 sm:h-7 sm:w-7"
								style={meta.gateLabel
									? 'background-color: var(--accent); border-color: var(--accent); color: #ffffff;'
									: 'background-color: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-primary);'}
							>
								{idx + 1}
							</span>

							<div class="paper-card flex-1 p-4 sm:p-5">
								<div class="flex flex-wrap items-center justify-between gap-2">
									<h3 class="text-sm font-extrabold sm:text-base" style="color: var(--ink-primary);">
										{meta.label}
									</h3>
									{#if meta.gateLabel}
										<span class="rounded-full bg-[#FEF08A] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.04em] text-[#0F172A] uppercase">
											{meta.gateLabel}
										</span>
									{:else}
										<span class="font-mono text-[10px] font-semibold uppercase" style="color: var(--ink-muted);">
											Tahap {idx + 1} / 7
										</span>
									{/if}
								</div>
								<p class="mt-1.5 text-sm leading-relaxed" style="color: var(--ink-secondary);">
									{meta.description}
								</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</div>
</section>
