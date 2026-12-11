// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import { hastToc } from './src/lib/hast-toc.mjs';

// 「使ったサービス一覧」と記事0本のカテゴリはサイトマップに入れない（ページ側は noindex）
const catCount = {};
for (const f of readdirSync('src/content/posts').filter((f) => /\.mdx?$/.test(f))) {
	const fm = readFileSync(`src/content/posts/${f}`, 'utf-8').split(/^---$/m)[1] ?? '';
	if (/^draft:\s*true/m.test(fm)) continue;
	const c = fm.match(/^category:\s*(\S+)/m);
	if (c) catCount[c[1]] = (catCount[c[1]] ?? 0) + 1;
}
const excluded = new Set([
	'/services/',
	'/search/',
	// 記事が0本のカテゴリページも入れない（Search Console でソフト404になった。ページ側は noindex）
	...['prequel', 'concept', 'design', 'setup', 'operation', 'monthly'].filter((c) => !catCount[c]).map((c) => `/category/${c}/`),
]);

// 本番URL（ドメインは 2026-10-06 決定。取得は Cloudflare で後日）
export default defineConfig({
	site: 'https://tatamu-hojin.com',
	trailingSlash: 'always',
	markdown: { processor: satteri({ hastPlugins: [hastToc()] }) },
	integrations: [mdx(), sitemap({
			filter: (page) => !page.includes('/preview/') && !excluded.has(decodeURIComponent(new URL(page).pathname)),
		})],
});
