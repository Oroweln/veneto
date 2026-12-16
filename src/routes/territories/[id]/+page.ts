import { error } from '@sveltejs/kit';
import { PROVINCE_BY_ID } from '#lib/data/provinces.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const province = PROVINCE_BY_ID[params.id];
	if (!province) error(404, 'Territory not found');
	return { province };
};
