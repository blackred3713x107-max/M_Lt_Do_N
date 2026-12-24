# M_Lt_Do_N — MELT DOWN

めるとの個人サイト。HTML・CSS・JavaScriptだけで動く GitHub Pages 用ファイルです。

## GitHub Pages で公開する

1. GitHubでリポジトリを作成します。
2. このフォルダの**中身すべて**をリポジトリ直下へアップロードします。隠しファイル `.nojekyll` も含めてください。
3. リポジトリの Settings → Pages を開きます。
4. Build and deployment の Source を Deploy from a branch にします。
5. Branch を main、フォルダを / (root) にして Save を押します。ブランチ名が違う場合はアップロード先を選んでください。
6. Pages の画面に表示される公開URLを開きます。

通常のプロジェクトサイトのURLは `https://ユーザー名.github.io/リポジトリ名/` です。

## 現在の掲載内容

- `prompts.html`：プロンプトのカテゴリ一覧（衣装／構図／ChatGPT向け）。各カテゴリは `prompts-*.html` で、現在は準備中です。
- `gacha.html` と `gacha-*.html`：ガチャ3種の案内ページ。抽選の実処理は未実装です。
- `works.html`、`log.html`、`links.html`、`prompts.html`：準備中ページです。内容ができたら各HTMLを編集して追加してください。

## ファイルの編集

- `index.html` はホーム、`about.html` はサイトについてと利用ルール、`404.html` は見つからないページ用です。
- プロンプトを追加するときは、カテゴリページ（`prompts-*.html`）にカードを追加してください。タグ検索は上部バーの検索欄（`search.js`）です。プロンプトを追加するときは `search.js` の ENTRIES にタイトル・URL・タグ（衣装／構図／ChatGPT向け、アイドル／ファンタジー／可愛い／かっこいい等）を追加してください。タグは検索・表示用で、プロンプト本文のコピー対象に含めないでください。コピー用の id と data-copy は同じ値にし、各カードで重複しないようにしてください。
- `site.css` は共通デザイン、`navigation.js` はページ切替時の横スライド、`theme.js` はライト／ダークテーマ切替です。
- `images/` にヘッダー用透過ロゴ（`mltdon-header.webp`）、表紙・共有用画像（`og-cover.webp`）と画像があります。画像を変更するときは HTML の参照先も更新してください。

リンクと画像は相対パスを使っています。リポジトリ名のあるURLでも動きます。
テーマ設定はブラウザの localStorage に保存されます。コピー機能は HTTPS の Pages 上で利用できます。
上部バーの検索は、サイト全体のタグ検索です（`search.js`）。
