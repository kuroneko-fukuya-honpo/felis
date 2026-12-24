# felis

FELIS の公式サイト。Docusaurus で作り、GitHub Pages に置いています。構成は AURA の公式サイト（`kuroneko-fukuya-honpo/aura`）に合わせています。

- 公開 URL: <https://kuroneko-fukuya-honpo.github.io/felis/>
- 中身はすべて `docs/` の Markdown
- 並び順は `sidebars.js`、上の帯とフッタは `docusaurus.config.js`、配色は `src/css/custom.css`

```bash
npm install     # 最初の 1 回だけ
npm start       # http://localhost:3000/felis/ が開く
npm run build   # 公開されるものと同じ形で書き出す（リンク切れもここで分かる）
```

`main` に push すると、GitHub Actions がビルドして公開します。

## 書くときの決まり

- 推測で書かない。アプリの実装で確かめられることだけを書く（とくに `docs/privacy.md`）
- 開発者名の表記は **黒猫福家本舗**
- 全角の閉じかっこのすぐ後に助詞が続く太字は `<strong>` で書く（`**` が記号のまま出るため）
