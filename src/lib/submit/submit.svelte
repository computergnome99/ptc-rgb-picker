<script lang="ts">
	// import { teacherMode } from '$lib/stores/teacher-mode';

	// function toggleTeacherMode(event: MouseEvent): void {
	// 	event.preventDefault();
	// 	$teacherMode = !$teacherMode;
	// }
</script>

<div>
	<button type="submit"> CHECK </button>
	<!-- <button aria-label="Help"> ? </button> -->
	<!-- <button aria-label="Teacher Mode" aria-pressed={$teacherMode} onclick={toggleTeacherMode}> -->
	<!-- 	& -->
	<!-- </button> -->
</div>

<style>
	div {
		display: grid;
		grid-template-columns: 1fr auto;
		grid-template-rows: repeat(2, auto);

		:first-child {
			grid-row: 1 / span 2;
		}
	}

	button {
		font-size: 48px;
		font-weight: bold;
		background-color: black;
		color: white;
		cursor: pointer;
		padding: 24px 0;
		line-height: 1;

		&:not(:first-of-type) {
			aspect-ratio: 1 / 1;
			font-size: 32px;
			padding: 0;
		}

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

		&[aria-pressed='true'] {
			background-color: white;
			color: black;

			&:focus-visible {
				box-shadow:
					inset 0 0 0 2px white,
					inset 0 0 0 4px black;
			}
		}
	}
</style>
