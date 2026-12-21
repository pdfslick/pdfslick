import { fileURLToPath } from 'node:url';
import adapter from '@sveltejs/adapter-cloudflare';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter(),
			preprocess: vitePreprocess(),
			alias: { $lib: './src/lib' }
		})
	],
	server: {
		port: 5174,
		fs: {
			// The linked core package loads its emitted PDF.js worker at runtime.
			allow: [fileURLToPath(new URL('../../packages/core/dist', import.meta.url))]
		}
	}
});
