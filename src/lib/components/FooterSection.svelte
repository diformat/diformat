<script lang="ts">
	import { PUBLIC_ORDER_URL } from '$app/env/public';
	import DiformatLogo from './DiformatLogo.svelte';
	import { ArrowRight, ExternalLink, Mail } from 'lucide-svelte';

	const currentYear = new Date().getFullYear();
</script>

<!-- Closing CTA Banner -->
<section class="py-12 sm:py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div
			class="reveal-block relative overflow-hidden rounded-[24px] border p-8 sm:p-12 lg:p-14"
			style="background-color: var(--bg-dark-strip); border-color: var(--border-dark);"
		>
			<!-- Subtle Cobalt Fold dog-ear corner accent -->
			<svg
				aria-hidden="true"
				viewBox="0 0 96 96"
				class="pointer-events-none absolute top-0 right-0 h-20 w-20 sm:h-24 sm:w-24"
				fill="none"
			>
				<path d="M0 0 H96 V96 Z" fill="var(--bg-canvas)" />
				<path d="M0 0 L96 96 H22 A22 22 0 0 1 0 74 Z" fill="#1D4ED8" />
				<path d="M0 0 V74 A22 22 0 0 0 22 96 H96 L0 0 Z" fill="#3B82F6" opacity="0.85" />
			</svg>

			<div class="relative max-w-2xl">
				<p class="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
					Siap Mulai?
				</p>
				<h2 class="mt-3 text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
					Biar deadline fokus ke isinya, <span class="stabilo-mark">formatnya kami rapihin.</span>
				</h2>
				<p class="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
					Kirim buku panduan dan bahan mentahmu sekarang. Estimasi transparan muncul instan dan
					tim kami langsung follow-up sebelum pengerjaan dimulai.
				</p>
				<div class="mt-8 flex flex-wrap gap-3">
					<a
						id="footer-cta-order"
						href={PUBLIC_ORDER_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="btn-cobalt px-5 py-3 text-sm"
					>
						Buka Form Order
						<ArrowRight class="h-4 w-4" />
					</a>
					<a
						id="footer-cta-email"
						href="mailto:diformat.id@gmail.com"
						class="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
					>
						<Mail class="h-4 w-4 text-[#FEF08A]" />
						diformat.id@gmail.com
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Editorial Footer -->
<footer
	class="border-t py-12"
	style="background-color: var(--bg-canvas); border-color: var(--border-hairline);"
>
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
			<div class="lg:col-span-2">
				<DiformatLogo variant="full" size="md" />
				<p class="mt-3 max-w-sm text-sm leading-relaxed" style="color: var(--ink-secondary);">
					Dokumenmu udah diformat? Otomatisasi formatting dan penyusunan laporan PKL, KKN, LPJ,
					serta akademik berbasis AI Agents + Human-in-the-Loop.
				</p>
				<a
					href="https://github.com/diformat"
					target="_blank"
					rel="noopener noreferrer"
					class="mt-4 inline-flex items-center gap-2 text-xs font-semibold transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
					style="color: var(--ink-secondary);"
				>
					<svg
						viewBox="0 0 24 24"
						class="h-4 w-4 fill-current"
						aria-hidden="true"
					>
						<path
							d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
						/>
					</svg>
					github.com/diformat
					<ExternalLink class="h-3 w-3" />
				</a>
			</div>

			<div>
				<h3 class="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase" style="color: var(--ink-muted);">
					Navigasi
				</h3>
				<ul class="mt-3 space-y-2 text-sm" style="color: var(--ink-secondary);">
					<li><a href="#transformasi" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Transformasi</a></li>
					<li><a href="#layanan" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Layanan</a></li>
					<li><a href="#alur" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Alur Kerja</a></li>
					<li><a href="#harga" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Paket &amp; Harga</a></li>
					<li><a href="#cek-order" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Cek Order</a></li>
					<li><a href="#faq" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">FAQ</a></li>
				</ul>
			</div>

			<div>
				<h3 class="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase" style="color: var(--ink-muted);">
					Organisasi &amp; Kebijakan
				</h3>
				<ul class="mt-3 space-y-2 text-sm" style="color: var(--ink-secondary);">
					<li>
						<a
							href="https://github.com/diformat/dashboard"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
						>
							Dashboard &amp; API
						</a>
					</li>
					<li>
						<a
							href="https://github.com/diformat/.github/blob/main/CONTRIBUTING.md"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
						>
							Panduan Kontribusi
						</a>
					</li>
					<li>
						<a
							href="https://github.com/diformat/.github/blob/main/SECURITY.md"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
						>
							Keamanan &amp; Privasi
						</a>
					</li>
					<li>
						<a
							href="https://github.com/diformat/.github/blob/main/SUPPORT.md"
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
						>
							Dukungan
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
			style="border-color: var(--border-hairline); color: var(--ink-muted);"
		>
			<p>© {currentYear} diformat.id · Cobalt Fold V1.0</p>
			<p>Indonesia · AI Agents + Human-in-the-Loop Document Engineering</p>
		</div>
	</div>
</footer>
