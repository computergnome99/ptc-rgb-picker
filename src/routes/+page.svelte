<script lang="ts">
	import Input from '$lib/input/input.svelte';
	import Submit from '$lib/submit/submit.svelte';

	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		goto(resolve('/preview'));
	}
</script>

<form onsubmit={handleSubmit}>
	<Input color="red" />
	<Input color="green" />
	<Input color="blue" />

	<Submit />
</form>

<style>
	form {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: 1fr auto;
		height: 100%;
		background-color: black;

		& > :global(:last-child) {
			grid-column: 1 / span 3;
		}
	}
</style>
