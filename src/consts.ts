// サイト全体の設定。公開前に【要記入】を埋める。

export const SITE_TITLE = '6年でたたむマイクロ法人';
export const SITE_DESCRIPTION =
	'会社を辞めて、働かずに資産で暮らす。国保と税を抑えるために、6年でたたむマイクロ法人を作りました。休職・退職から、設立費用・役員報酬・社会保険・解散のときの税金まで、かかったお金をそのまま書きます。';

// 【要記入】仮決めのペンネーム
export const AUTHOR = 'ひとり社長M';

// 【要記入】X のプロフィールURL。空のあいだはリンクを出さない
export const X_URL = 'https://x.com/hitori_shacho_m';

// 公開するまで true。検索エンジンに載せない（noindex）
export const NOINDEX = false;

// お問い合わせ用 Google フォームの共有URL（例: 'https://forms.gle/XXXX'）。空のあいだは「準備中」と表示
export const CONTACT_FORM_URL = 'https://forms.gle/htr6zHkPnBw14to88';

// 6年ゲージ。今が何年目か（年が変わったら手で1つ進める）。記事の「この記事は○年目に書きました」もこれを使う。
// 日・月・年月は出さない（品質基準 D1）。月次記事は frontmatter の year があればそちらを優先する。
// アドセンスの運営者ID（2026-10-28 導入。自動広告で、配置はアドセンスの管理画面で決める）
export const ADSENSE_CLIENT = 'ca-pub-3011738258100266';

export const TOTAL_YEARS = 6;
export const CURRENT_YEAR = 1;

// 記事がこの本数以下のタグページは検索の対象とサイトマップから外す（2026-11-07 AdSense「有用性の低いコンテンツ」対策。Google が読んだうえで登録しなかったため）
export const THIN_TAG_MAX = 2;
