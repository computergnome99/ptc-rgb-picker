<script lang="ts">
	import { colors } from '$lib/stores/colors';
	import { teacherMode } from '$lib/stores/teacher-mode';

	const { red, green, blue } = $colors;

	const rgb = $derived(() => {
		return `${red}, ${green}, ${blue}`;
	});

	const hex = $derived(() => {
		const r = red.toString(16).padStart(2, '0').toUpperCase();
		const g = green.toString(16).padStart(2, '0').toUpperCase();
		const b = blue.toString(16).padStart(2, '0').toUpperCase();

		return `#${r}${g}${b}`;
	});

	const bg = $derived(() => {
		const yiq = (red * 299 + green * 587 + blue * 114) / 1000;
		return yiq >= 128 ? 'black' : 'white';
	});

	function toggleTeacherMode(event: MouseEvent): void {
		event.preventDefault();
		$teacherMode = !$teacherMode;
	}
</script>

{#if !$teacherMode}
	<div style:--red={red} style:--green={green} style:--blue={blue} style:--bg={bg()}>
		<p>
			RGB: {rgb()}
		</p>

		<p>
			Hex: {hex()}
		</p>
	</div>
{:else}
	<button onclick={toggleTeacherMode}> & </button>
{/if}

<style>
	div,
	button {
		position: absolute;
		bottom: 8px;
		right: 8px;
		display: grid;
		justify-items: end;
		gap: 8px;
	}

	p {
		text-align: right;
		line-height: 1;
		margin: 0;
		color: rgb(var(--red), var(--green), var(--blue));
		font-weight: bold;
		background-color: var(--bg);
		padding: 8px 16px;
		border-radius: 9999px;
	}
</style>
