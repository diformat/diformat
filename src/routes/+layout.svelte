<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { theme } from '#lib/stores/theme.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		theme.init();
	});
</script>

{@render children()}
