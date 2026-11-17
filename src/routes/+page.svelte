<script lang="ts">
	import favicon from '#lib/assets/favicon.png';
</script>

<svelte:head>
	<title>pieni.link</title>
</svelte:head>

<main>
	<h1>
		<img class="logo" src={favicon} alt="" />
		pieni.link
	</h1>
	<p>
		This is a private URL shortener.<br />
		If you know me, contact me to gain access.
	</p>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	.logo {
		width: 1.75rem;
		height: 1.75rem;
		border-radius: 0.5rem;
	}

	main {
		width: calc(100% - 2rem);
		max-width: 350px;
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: start;
		text-align: left;
		gap: 0.75rem;
		padding: 1.5rem 1.5rem;
		background-color: var(--m3c-surface-container-low);
		border-radius: 1rem;
	}

	h1 {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--m3c-primary);
		font-size: 24px;
		font-weight: 400;
	}

	p {
		color: var(--m3c-on-surface-variant);
		font-weight: 500;
		font-size: 14px;
		line-height: 1.5;
	}
</style>
