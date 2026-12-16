import { defineParams } from '@sveltejs/kit/params';
import { PLANNED_SLUGS } from '#lib/data/nav.js';

export const params = defineParams({
	/** Sections that exist in the site map but are not built yet (see `live` in src/lib/data/nav.ts). */
	planned: (param) => (PLANNED_SLUGS.includes(param) ? param : undefined)
});
