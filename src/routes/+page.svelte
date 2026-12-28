<script lang="ts">
	import { onMount } from 'svelte';
	import type { ReportType } from '#lib/quote.ts';
	import Navbar from '#lib/components/Navbar.svelte';
	import HeroSection from '#lib/components/HeroSection.svelte';
	import BeforeAfterSection from '#lib/components/BeforeAfterSection.svelte';
	import ServicesSection from '#lib/components/ServicesSection.svelte';
	import PipelineSection from '#lib/components/PipelineSection.svelte';
	import PricingSection from '#lib/components/PricingSection.svelte';
	import HumanOrderSection from '#lib/components/HumanOrderSection.svelte';
	import OrderTrackerSection from '#lib/components/OrderTrackerSection.svelte';
	import FaqSection from '#lib/components/FaqSection.svelte';
	import FooterSection from '#lib/components/FooterSection.svelte';

	let selectedReportType = $state<ReportType>('pkl');
	let pageRoot: HTMLElement | undefined = $state();

	function handleSelectReportType(type: ReportType) {
		selectedReportType = type;
	}

	onMount(() => {
		let destroyed = false;
		let revertGsap: (() => void) | undefined;
		let removePointerListener: (() => void) | undefined;

		(async () => {
			const [{ gsap }, { ScrollTrigger }] = await Promise.all([
				import('gsap'),
				import('gsap/ScrollTrigger')
			]);

			if (destroyed || !pageRoot) return;
			gsap.registerPlugin(ScrollTrigger);

			const mm = gsap.matchMedia();

			mm.add('(prefers-reduced-motion: no-preference)', () => {
				const ctx = gsap.context(() => {
					// 1. Hero entrance stagger
					gsap.fromTo(
						'.hero-stagger',
						{ y: 22, opacity: 0 },
						{
							y: 0,
							opacity: 1,
							duration: 0.72,
							stagger: 0.08,
							ease: 'power3.out',
							clearProps: 'transform,opacity'
						}
					);

					// 2. Multi-layer hero scroll parallax
					const heroStage = pageRoot?.querySelector<HTMLElement>('#hero-parallax-stage');
					if (heroStage) {
						heroStage.querySelectorAll<HTMLElement>('[data-parallax-speed]').forEach((layer) => {
							const speed = Number(layer.dataset.parallaxSpeed ?? -15);
							gsap.to(layer, {
								yPercent: speed,
								ease: 'none',
								scrollTrigger: {
									trigger: heroStage,
									start: 'top top+=100',
									end: 'bottom top',
									scrub: 0.65
								}
							});
						});
					}

					// 3. Opposing scroll parallax on Before vs After cards (desktop)
					if (window.matchMedia('(min-width: 1024px)').matches) {
						const beforeCard = pageRoot?.querySelector<HTMLElement>('[data-parallax-drift="before"]');
						const afterCard = pageRoot?.querySelector<HTMLElement>('[data-parallax-drift="after"]');
						if (beforeCard && afterCard) {
							gsap.fromTo(
								beforeCard,
								{ y: 26 },
								{
									y: -18,
									ease: 'none',
									scrollTrigger: {
										trigger: '#transformasi',
										start: 'top bottom',
										end: 'bottom top',
										scrub: 0.7
									}
								}
							);
							gsap.fromTo(
								afterCard,
								{ y: -16 },
								{
									y: 20,
									ease: 'none',
									scrollTrigger: {
										trigger: '#transformasi',
										start: 'top bottom',
										end: 'bottom top',
										scrub: 0.7
									}
								}
							);
						}
					}

					// 4. Pipeline scrubbed progress rail
					const progressFill = pageRoot?.querySelector<HTMLElement>('#pipeline-progress-fill');
					if (progressFill) {
						gsap.fromTo(
							progressFill,
							{ scaleY: 0 },
							{
								scaleY: 1,
								ease: 'none',
								scrollTrigger: {
									trigger: '#alur',
									start: 'top 72%',
									end: 'bottom 68%',
									scrub: 0.5
								}
							}
						);
					}

					// 5. Section heading reveals
					pageRoot?.querySelectorAll<HTMLElement>('.reveal-block').forEach((el) => {
						gsap.fromTo(
							el,
							{ y: 24, opacity: 0 },
							{
								y: 0,
								opacity: 1,
								duration: 0.65,
								ease: 'power2.out',
								clearProps: 'transform,opacity',
								scrollTrigger: {
									trigger: el,
									start: 'top 88%',
									once: true
								}
							}
						);
					});

					// 6. Staggered card grid reveals
					pageRoot?.querySelectorAll<HTMLElement>('.reveal-grid').forEach((grid) => {
						const items = grid.querySelectorAll<HTMLElement>('.reveal-item');
						if (!items.length) return;
						gsap.fromTo(
							items,
							{ y: 22, opacity: 0 },
							{
								y: 0,
								opacity: 1,
								duration: 0.58,
								stagger: 0.08,
								ease: 'power2.out',
								clearProps: 'transform,opacity',
								scrollTrigger: {
									trigger: grid,
									start: 'top 86%',
									once: true
								}
							}
						);
					});
				}, pageRoot);

				// Subtle desktop pointer parallax on hero stage layers
				if (window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) {
					const stage = pageRoot?.querySelector<HTMLElement>('#hero-parallax-stage');
					if (stage) {
						const setters = Array.from(
							stage.querySelectorAll<HTMLElement>('[data-pointer-depth]')
						).map((el) => ({
							depth: Number(el.dataset.pointerDepth ?? 10),
							setX: gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' })
						}));

						const handleMove = (event: PointerEvent) => {
							const rect = stage.getBoundingClientRect();
							const nx = (event.clientX - rect.left) / rect.width - 0.5;
							for (const s of setters) {
								s.setX(nx * s.depth);
							}
						};

						const handleLeave = () => {
							for (const s of setters) {
								s.setX(0);
							}
						};

						stage.addEventListener('pointermove', handleMove);
						stage.addEventListener('pointerleave', handleLeave);
						removePointerListener = () => {
							stage.removeEventListener('pointermove', handleMove);
							stage.removeEventListener('pointerleave', handleLeave);
						};
					}
				}

				return () => {
					removePointerListener?.();
					ctx.revert();
				};
			});

			revertGsap = () => {
				removePointerListener?.();
				mm.revert();
			};
		})();

		return () => {
			destroyed = true;
			revertGsap?.();
		};
	});
</script>

<div bind:this={pageRoot} class="min-h-screen" style="background-color: var(--bg-canvas);">
	<Navbar />

	<main id="top">
		<HeroSection />
		<BeforeAfterSection />
		<ServicesSection onSelectReportType={handleSelectReportType} />
		<PipelineSection />
		<PricingSection bind:selectedReportType />
		<HumanOrderSection />
		<OrderTrackerSection />
		<FaqSection />
	</main>

	<FooterSection />
</div>
