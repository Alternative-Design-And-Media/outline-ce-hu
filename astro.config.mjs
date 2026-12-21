// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Tisztán statikus oldal: a Cloudflare Worker csak a ./dist fájljait szolgálja ki,
// szerveroldali kód nem fut (kisebb támadási felület, nincs mit feltörni).
export default defineConfig({
	site: "https://www.outline-ce.hu",
	output: "static",
	integrations: [sitemap()],
});
