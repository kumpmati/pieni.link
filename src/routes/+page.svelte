<main>
	<h1>pieni.link</h1>
	<p>
		This is a private URL shortener.<br />
		If you know me, contact me to gain access.
	</p>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
	}

	main {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: left;
		text-align: left;
		gap: 0.75rem;
		padding: 1.5rem 2rem;
		background-color: var(--m3c-surface-container-low);
		border-radius: 1rem;
	}

	h1 {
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
