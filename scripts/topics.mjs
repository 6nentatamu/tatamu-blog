// 話題拾い：Google の検索候補を前回と比べ、新しく出た言葉を出す（毎日の記事.md 手順7）
// node scripts/topics.mjs        … 前回から7日たっていれば比べて表示（保存しない）。まだなら「まだ」と出す
// node scripts/topics.mjs --save … 今の候補と今日の日付を保存する（題材の表に入れ終わってから）
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const FILE = new URL('../editorial/話題の記録.json', import.meta.url);
const SEEDS = ['マイクロ法人','マイクロ法人 社会保険','マイクロ法人 役員報酬','一人社長','一人社長 社会保険','合同会社','合同会社 一人','役員報酬','法人 社会保険','社会保険料','国民健康保険料','任意継続','金融所得','税制改正','確定申告','nisa','nisa 取り崩し','ideco','投資信託 取り崩し','資産管理会社','fire','fire 健康保険','早期退職','法人口座','バーチャルオフィス','インボイス','電子帳簿保存法','年末調整'];
const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const old = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { last: null, words: {} };
const days = old.last ? Math.round((new Date(today) - new Date(old.last)) / 864e5) : 999;
const save = process.argv.includes('--save');
if (!save && days < 7) { console.log(`まだ（前回 ${old.last}、${days}日前）`); process.exit(0); }
const words = {}; let failed = 0;
for (const s of SEEDS) {
  try {
    const r = await fetch('https://suggestqueries.google.com/complete/search?client=firefox&hl=ja&q=' + encodeURIComponent(s), { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(r.status);
    words[s] = JSON.parse(new TextDecoder('utf-8').decode(await r.arrayBuffer()))[1];
  } catch { failed++; words[s] = old.words[s] ?? []; }
}
if (save) {
  // 一度出た言葉は残し、出たり消えたりする候補を「新しい」と数えない
  for (const s of SEEDS) words[s] = [...new Set([...(old.words[s] ?? []), ...words[s]])];
  const last = process.argv.includes('--baseline') ? old.last ?? process.argv.at(-1) : today;
  writeFileSync(FILE, JSON.stringify({ last, words }, null, 1) + '\n');
  console.log(`保存：${last}、${SEEDS.length}語、失敗${failed}`);
} else {
  console.log(`実行する（前回 ${old.last ?? 'なし'}）。失敗${failed}`);
  for (const s of SEEDS) { const n = words[s].filter((w) => !(old.words[s] ?? []).includes(w)); if (n.length) console.log(`${s} → ${n.join(' / ')}`); }
}
