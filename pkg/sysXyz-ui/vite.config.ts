//import adapter from '@sveltejs/adapter-auto';
import adapter from '@sveltejs/adapter-static';

import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

const PROD_PATH = process.env.BASE_PATH;
const dev = process.argv.includes('dev') || !PROD_PATH;

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.svx', '.md']
			//templates: {
			//	default: '#lib/DocsLayout.svelte'
			//}
		}),
		sveltekit({
			extensions: ['.svelte'],
			// Consult https://kit.svelte.dev/docs/integrations#preprocessors
			// for more information about preprocessors
			preprocess: [vitePreprocess()],

			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			}),

			//appDir: 'app_',
			paths: { base: dev ? '' : `/${PROD_PATH}` }
		})
	],
	test: { include: ['src/**/*.{test,spec}.{js,ts}'] }
});
