import createClient from 'openapi-fetch';
import type { paths } from './api.generated';
import { API_URL } from '$app/env/private';
import type { RequestEvent } from '@sveltejs/kit';

export const getApi = (e: RequestEvent) => {
	const headers = new Headers(e.request.headers);
	headers.delete('Content-Length');

	return createClient<paths>({
		baseUrl: API_URL,
		fetch: e.fetch, // use SvelteKit's fetch shim
		headers: headers
	});
};
