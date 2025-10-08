<script lang="ts">
	import { colors } from '$lib/stores/colors';
	import Output from '$lib/output/output.svelte';
	import { resolve } from '$app/paths';

	const { red, green, blue } = $colors;
</script>

<div style:--red={red} style:--green={green} style:--blue={blue}>
	<Output />
</div>

<a href={resolve('/')}>RESTART</a>

<style>
	div {
		background-color: rgb(var(--red), var(--green), var(--blue));
		position: relative;
	}

	a {
		font-size: 48px;
		font-weight: bold;
		background-color: black;
		color: white;
		cursor: pointer;
		padding: 24px 0;
		text-decoration: none;
		text-align: center;
		display: block;
		line-height: 1;

		&,
		&:focus-visible {
			border: 0;
			outline: 0;
		}

		&:focus-visible {
			box-shadow:
				inset 0 0 0 2px black,
				inset 0 0 0 4px white;
		}

		&:hover,
		&:focus-visible {
			background-color: #181818;
		}
	}
</style>
