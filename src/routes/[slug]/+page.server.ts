import { getApi } from '#lib/server/api.js';
import { error } from '@sveltejs/kit';

export const load = async (e) => {
	const api = getApi(e);

	const response = await api.POST('/api/v1/short_links/{slug}/visit', {
		params: { path: { slug: e.params.slug } }
	});

	if (response.error) {
		error(response.error.error, response.error.message);
	}

	return {
		link: {
			original_url: response.data.original_url
		}
	};
};
