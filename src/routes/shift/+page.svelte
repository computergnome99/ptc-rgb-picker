<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	let hue = $state(0);
	let color = $derived(() => `hsl(${hue}, 100%, 50%)`);
	let timeout: number;

	function increment(): void {
		hue = (hue + 0.05) % 360;
		timeout = setTimeout(() => increment());
	}

	onMount(() => {
		timeout = setTimeout(() => increment());
	});

	onDestroy(() => {
		clearTimeout(timeout);
	});
</script>

<div style:background-color={color()}></div>

<style>
	div {
		width: 100%;
		height: 100%;
	}
</style>
