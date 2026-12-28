<script lang="ts">
	import { PUBLIC_ORDER_URL } from '$app/env/public';
	import {
		CONTACT_EMAIL,
		INSTAGRAM_HANDLE,
		INSTAGRAM_URL,
		WHATSAPP_DISPLAY,
		buildWhatsAppUrl
	} from '#lib/contacts.ts';
	import DiformatLogo from './DiformatLogo.svelte';
	import { ArrowRight, ExternalLink, Mail } from 'lucide-svelte';

	const currentYear = new Date().getFullYear();
	const whatsappConsultUrl = buildWhatsAppUrl();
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
					Kirim buku panduan dan bahan mentahmu lewat form online, atau ngobrol dulu langsung
					bareng admin via WhatsApp Business &amp; DM Instagram sebelum mulai.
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
						id="footer-cta-whatsapp"
						href={whatsappConsultUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#059669]/50 bg-[#059669]/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#34D399] hover:bg-[#059669]/25"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4 fill-[#34D399]" aria-hidden="true">
							<path
								d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
							/>
						</svg>
						Chat WhatsApp
					</a>
					<a
						id="footer-cta-instagram"
						href={INSTAGRAM_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
					>
						<svg viewBox="0 0 24 24" class="h-4 w-4 fill-[#93C5FD]" aria-hidden="true">
							<path
								d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
							/>
						</svg>
						DM {INSTAGRAM_HANDLE}
					</a>
					<a
						id="footer-cta-email"
						href={`mailto:${CONTACT_EMAIL}`}
						class="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#475569] hover:bg-[#273549]"
					>
						<Mail class="h-4 w-4 text-[#FEF08A]" />
						{CONTACT_EMAIL}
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
				<div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold" style="color: var(--ink-secondary);">
					<a
						id="footer-link-whatsapp"
						href={whatsappConsultUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
					>
						<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-[#059669] dark:fill-[#34D399]" aria-hidden="true">
							<path
								d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
							/>
						</svg>
						{WHATSAPP_DISPLAY}
					</a>
					<a
						id="footer-link-instagram"
						href={INSTAGRAM_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
					>
						<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-current" aria-hidden="true">
							<path
								d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
							/>
						</svg>
						{INSTAGRAM_HANDLE}
					</a>
					<a
						href="https://github.com/diformat"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 transition-colors hover:text-[#2563EB] dark:hover:text-[#93C5FD]"
					>
						<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-current" aria-hidden="true">
							<path
								d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
							/>
						</svg>
						github.com/diformat
						<ExternalLink class="h-3 w-3" />
					</a>
				</div>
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
					<li><a href="#kontak" class="hover:text-[#2563EB] dark:hover:text-[#93C5FD]">Kontak Admin</a></li>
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
