<script lang="ts">
	let { children } = $props();
</script>

<div>
	{@render children?.()}
</div>

<style>
	div {
		display: grid;
		grid-template-rows: 1fr auto;
		height: 100%;
	}
</style>
