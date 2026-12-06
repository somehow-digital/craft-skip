import { defineConfig } from 'void/config';

export default defineConfig({
	cloudflare: {
		compatibility_date: '2026-11-01',
		name: 'craft-skip',
		preview_urls: true,
		previews: {},
		routes: [
			{ custom_domain: true, pattern: 'craft-skip.somehow-digital.dev' },
		],
		workers_dev: false,
	},
});
