<script lang="ts">
	import { theme } from '#lib/stores/theme.svelte.ts';
	import DiformatLogo from './DiformatLogo.svelte';
	import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-svelte';

	const navLinks = [
		{ label: 'Transformasi', href: '#transformasi' },
		{ label: 'Layanan', href: '#layanan' },
		{ label: 'Alur Kerja', href: '#alur' },
		{ label: 'Harga', href: '#harga' },
		{ label: 'Kontak', href: '#kontak' },
		{ label: 'Cek Order', href: '#cek-order' },
		{ label: 'FAQ', href: '#faq' }
	];

	let mobileOpen = $state(false);

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header
	class="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
	style="background-color: color-mix(in srgb, var(--bg-canvas) 88%, transparent); border-color: var(--border-hairline);"
>
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
		<a
			id="nav-brand-link"
			href="#top"
			class="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
			aria-label="Kembali ke beranda diformat.id"
			onclick={closeMobile}
		>
			<DiformatLogo variant="full" size="md" />
		</a>

		<nav aria-label="Navigasi utama" class="hidden items-center gap-1 lg:flex">
			{#each navLinks as item (item.href)}
				<a
					href={item.href}
					class="rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
					style="color: var(--ink-secondary);"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<button
				id="nav-theme-toggle"
				type="button"
				onclick={() => theme.toggle()}
				class="btn-ghost h-9 w-9 p-0"
				aria-label={theme.mode === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
				title={theme.mode === 'dark' ? 'Mode terang' : 'Mode gelap'}
			>
				{#if theme.mode === 'dark'}
					<Sun class="h-4 w-4 text-[#93C5FD]" />
				{:else}
					<Moon class="h-4 w-4" />
				{/if}
			</button>

			<a id="nav-cta-order" href="#harga" class="btn-cobalt hidden px-4 py-2 text-xs sm:inline-flex">
				Estimasi Harga
				<ArrowRight class="h-3.5 w-3.5" />
			</a>

			<button
				id="nav-mobile-toggle"
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="btn-ghost h-9 w-9 p-0 lg:hidden"
				aria-expanded={mobileOpen}
				aria-controls="nav-mobile-drawer"
				aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
			>
				{#if mobileOpen}
					<X class="h-4 w-4" />
				{:else}
					<Menu class="h-4 w-4" />
				{/if}
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<nav
			id="nav-mobile-drawer"
			aria-label="Menu navigasi seluler"
			class="border-t px-4 pt-3 pb-4 lg:hidden"
			style="background-color: var(--bg-surface); border-color: var(--border-hairline);"
		>
			<div class="flex flex-col gap-1">
				{#each navLinks as item (item.href)}
					<a
						href={item.href}
						onclick={closeMobile}
						class="rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--bg-subtle)]"
						style="color: var(--ink-primary);"
					>
						{item.label}
					</a>
				{/each}
			</div>
			<div class="mt-3 border-t pt-3" style="border-color: var(--border-hairline);">
				<a href="#harga" onclick={closeMobile} class="btn-cobalt w-full py-2.5 text-sm">
					Hitung Estimasi &amp; Pesan
					<ArrowRight class="h-4 w-4" />
				</a>
			</div>
		</nav>
	{/if}
</header>
