<script lang="ts">
	import { ChevronDown } from 'lucide-svelte';

	const faqs = [
		{
			q: 'Apa bedanya Paket Rapi dan Paket Lengkap?',
			a: 'Paket Rapi cocok kalau naskahmu sudah selesai ditulis dan tinggal butuh penataan margin, font, Heading, Daftar Isi otomatis, serta nomor halaman Romawi/Arab. Paket Lengkap cocok kalau kamu baru punya catatan mentah atau logbook harian dan ingin dibantu menyusun struktur laporan dari datamu sekaligus diformat rapi ke .docx.'
		},
		{
			q: 'Apakah diformat.id mengarang isi atau data penelitian?',
			a: 'Tidak pernah. Prinsip kerja kami adalah zero fabrication — setiap angka, tanggal, lokasi, atau fakta yang belum kamu kirim akan ditandai dengan penanda Stabilo [PERLU KONFIRMASI KLIEN] agar kamu bisa melengkapinya sendiri sebelum dicetak atau dikumpulkan.'
		},
		{
			q: 'Apakah file dan data pribadiku aman?',
			a: 'Ya. Dokumen asli klien, nama lengkap, nomor WhatsApp, dan NIM/NIS tidak pernah disimpan di repositori publik. Halaman cek progres publik pun hanya menampilkan status tahap pengerjaan non-PII berdasarkan kode order acak.'
		},
		{
			q: 'Apakah hasil akhirnya bisa diedit lagi di Microsoft Word?',
			a: 'Bisa banget. Output yang kamu terima adalah file OOXML .docx asli (bukan PDF mati), lengkap dengan Heading 1/2 native, field Daftar Isi otomatis Word, dan Section Break yang bersih sehingga tetap nyaman diedit di Word maupun LibreOffice.'
		},
		{
			q: 'Berapa lama pengerjaan dan apakah bisa revisi?',
			a: 'Tergantung target deadline yang kamu pilih: Reguler (>72 jam), Prioritas (24–72 jam), atau Express (≤24 jam). Revisi minor terkait tata letak dan kerapian format sudah termasuk sampai dokumenmu siap ACC.'
		},
		{
			q: 'Bagaimana cara memantau progres order tanpa login?',
			a: 'Setelah mengirim order lewat form publik, kamu akan mendapatkan kode tracking berformat DF-YYMMDD-XXXX. Masukkan kode tersebut bersama nomor WhatsApp yang dipakai saat order pada bagian Cek Order di halaman ini untuk melihat progres, skor QA, dan daftar bab secara real-time.'
		},
		{
			q: 'Saya masih ragu isi form sendiri — bisa pesan langsung ke admin?',
			a: 'Boleh banget! Kamu tidak wajib langsung mengisi form web. Sapa admin langsung lewat WhatsApp Business (+62 831-9978-2730) atau DM Instagram resmi @diformat.id untuk tanya-tanya, kirim panduan, dan sepakati estimasi sebelum mulai pengerjaan.'
		}
	];

	let openIndex = $state<number | null>(0);

	function toggle(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section id="faq" class="py-16 sm:py-24">
	<div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
		<div class="reveal-block text-center">
			<p class="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style="color: var(--accent-text);">
				Pertanyaan Umum
			</p>
			<h2
				class="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl"
				style="color: var(--ink-primary);"
			>
				Masih ada yang bikin ragu?
			</h2>
		</div>

		<div class="reveal-grid mt-10 space-y-3">
			{#each faqs as item, idx (item.q)}
				{@const isOpen = openIndex === idx}
				<div class="reveal-item paper-card overflow-hidden">
					<button
						id={`faq-btn-${idx}`}
						type="button"
						onclick={() => toggle(idx)}
						aria-expanded={isOpen}
						aria-controls={`faq-panel-${idx}`}
						class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] sm:px-6 sm:py-5"
					>
						<span class="text-sm font-extrabold sm:text-[15px]" style="color: var(--ink-primary);">
							{item.q}
						</span>
						<ChevronDown
							class="h-4 w-4 shrink-0 transition-transform duration-200 {isOpen ? 'rotate-180 text-[#2563EB] dark:text-[#93C5FD]' : ''}"
							style={isOpen ? '' : 'color: var(--ink-muted);'}
						/>
					</button>

					{#if isOpen}
						<div
							id={`faq-panel-${idx}`}
							role="region"
							aria-labelledby={`faq-btn-${idx}`}
							class="border-t px-5 py-4 text-sm leading-relaxed sm:px-6 sm:py-5"
							style="border-color: var(--border-hairline); color: var(--ink-secondary);"
						>
							{item.a}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>
</section>
