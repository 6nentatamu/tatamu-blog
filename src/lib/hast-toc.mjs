// Cocoon の既定どおり、目次を「最初の h2 の直前」に差し込む（記事の .mdx だけ。h2・h3 が4つ以上のとき）
// Sätteri の hast プラグイン。見出しの id は Astro が後から付けるので、同じ github-slugger で同じ id を計算する
import GithubSlugger from 'github-slugger';

export function hastToc() {
	return () => ({
		name: 'toc-before-first-h2',
		before(root, ctx) {
			const path = ctx.fileURL?.pathname ?? '';
			if (!/\/content\/posts\//.test(decodeURIComponent(path))) return;
			const slugger = new GithubSlugger();
			const items = [];
			let firstH2;
			for (const n of root.children) {
				if (n.type !== 'element' || !/^h[1-6]$/.test(n.tagName)) continue;
				const text = ctx.textContent(n).trim();
				const id = typeof n.properties?.id === 'string' ? n.properties.id : slugger.slug(text);
				if (n.tagName === 'h2' && !firstH2) firstH2 = n;
				if (n.tagName === 'h2' || n.tagName === 'h3') items.push({ depth: Number(n.tagName[1]), text, id });
			}
			if (items.length < 4 || !firstH2) return;
			const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
			const tx = (value) => ({ type: 'text', value });
			const lis = items.map((it) =>
				el('li', { className: [`d${it.depth}`] }, [el('a', { href: `#${it.id}` }, [tx(it.text)])]),
			);
			ctx.insertBefore(
				firstH2,
				el('nav', { className: ['toc'], 'aria-label': '目次' }, [
					el('p', { className: ['toc-title'] }, [tx('目次')]),
					el('ol', { className: ['toc-list'] }, lis),
				]),
			);
		},
	});
}
