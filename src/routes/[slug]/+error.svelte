<script lang="ts">
	let { error } = $props();
</script>

<main>
	<h1>{error.status}: {error.message}</h1>

	{#if error.status === 404}
		<p>Sorry, this link is either expired or doesn't exist.</p>
	{/if}
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	main {
		width: calc(100% - 1rem);
		max-width: 500px;
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.5rem;
	}

	h1 {
		font-size: 24px;
		font-weight: 400;
		color: var(--m3c-error);
	}

	p {
		font-size: 14px;
		color: var(--m3c-on-surface-variant);
	}
</style>
