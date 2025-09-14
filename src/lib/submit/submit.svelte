<button type="submit"> Check </button>

<style>
	button {
		font-size: 48px;
		font-weight: bold;
		background-color: black;
		color: white;
		cursor: pointer;
		padding: 24px 0;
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
