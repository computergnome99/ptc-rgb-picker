<script lang="ts">
	import { colors } from '$lib/stores/colors';
	import { onMount } from 'svelte';

	interface Props {
		color: 'red' | 'green' | 'blue';
	}

	const { color }: Props = $props();

	onMount(() => {
		value = $colors[color] ?? 128;
	});

	let value: number = $state(128);
	let element: HTMLInputElement;

	$effect(() => {
		if (value === null) value = 0;
		if (value > 255) value = 255;
		if (value < 0) value = 0;

		trimLeading();
	});

	function trimLeading() {
		if (element.value.startsWith('0') && value !== 0) {
			element.value = value.toString();
		}
	}

	function handleFocusOut() {
		trimLeading();
		colors.update((c) => ({ ...c, [color]: value }));
	}

	function handleScroll(event: WheelEvent) {
		value -= event.deltaY / 12;
		if (value < 0) value = 0;
		if (value > 255) value = 255;

		colors.update((c) => ({ ...c, [color]: value }));
	}
</script>

<div class="layout">
	<div data-color={color} style:opacity={value / 255} class="background"></div>

	<input
		aria-label={color}
		name={color}
		type="number"
		min="0"
		max="255"
		bind:value
		bind:this={element}
		onfocusout={handleFocusOut}
		onwheel={handleScroll}
	/>
</div>

<style>
	.layout {
		position: relative;
	}

	.background {
		mix-blend-mode: lighten;
		position: absolute;
		inset: 0;

		&[data-color='red'] {
			background-color: red;
		}

		&[data-color='green'] {
			background-color: green;
		}

		&[data-color='blue'] {
			background-color: blue;
		}
	}

	input {
		color: white;
		position: absolute;
		inset: 0;
		background-color: transparent;
		text-align: center;
		font-weight: bold;
		font-size: 15vw;

		&,
		&:focus-visible {
			border: 0;
			outline: 0;
		}

		&[aria-label='red']::selection {
			color: red;
			background-color: white;
		}

		&[aria-label='green']::selection {
			color: green;
			background-color: white;
		}

		&[aria-label='blue']::selection {
			color: blue;
			background-color: white;
		}
	}
</style>
