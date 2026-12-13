<script lang="ts">
	let { data } = $props();

	let showHint = $state(false);

	$effect(() => {
		const redirectTimeout = setTimeout(() => {
			window.location.href = data.link.original_url;
		}, 1000);

		const showHintTimeout = setTimeout(() => {
			showHint = true;
		}, 3000);

		return () => {
			clearTimeout(redirectTimeout);
			clearTimeout(showHintTimeout);
		};
	});
</script>

<svelte:head>
	<title>Redirecting...</title>
</svelte:head>

<main>
	<h1>
		<span class="small"> Redirecting to<span class="dots">...</span></span>
		<a href={data.link.original_url} class="url" data-sveltekit-preload-data="off">
			{data.link.original_url}
		</a>
	</h1>

	<p class="hint" class:visible={showHint}>
		If the redirect is not working, try clicking the link manually.
	</p>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	main {
		width: 100%;
		max-width: 500px;
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: start;
		text-align: left;
		gap: 0.75rem;
		padding: 1rem;
		border-radius: 1rem;
	}

	@keyframes blink {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.5;
		}
	}

	h1 {
		display: flex;
		flex-direction: column;
		font-weight: 400;
		gap: 0.5rem;
		width: 100%;

		.small {
			font-size: 14px;
			color: var(--m3c-on-surface-variant);
		}

		.dots {
			animation: blink 1s infinite;
		}

		.url {
			font-size: 24px;
			color: var(--m3c-primary);
			text-decoration: none;
			text-overflow: ellipsis;
			white-space: nowrap;
			overflow: hidden;

			&:hover {
				text-decoration: underline;
			}

			@media screen and (width <= 500px) {
				font-size: 20px;
			}
		}
	}

	p {
		color: var(--m3c-on-surface-variant);
		font-weight: 500;
		font-size: 14px;
		line-height: 1.5;
	}

	.hint {
		visibility: hidden;

		&.visible {
			visibility: visible;
		}
	}
</style>
