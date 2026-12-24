// @ts-check
// FELIS の公式サイト。構成は AURA の公式サイト（kuroneko-fukuya-honpo/aura）に合わせている。
// 公開先は https://kuroneko-fukuya-honpo.github.io/felis/ （プロジェクトサイト）。

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'FELIS',
  tagline: '忘れても、大丈夫。',
  favicon: 'img/favicon.ico',

  url: 'https://kuroneko-fukuya-honpo.github.io',
  // ここを間違えると CSS も画像も 404 になる
  baseUrl: '/felis/',

  organizationName: 'kuroneko-fukuya-honpo',
  projectName: 'felis',
  trailingSlash: false,

  // リンク切れはビルドで止める（公開前に気づけるように）
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  // 英語・スペイン語の頁は、アプリがその言語に対応したら足す（AURA と同じ i18n の形）
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja'],
    localeConfigs: {ja: {label: '日本語', htmlLang: 'ja'}},
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // サイトぜんぶをドキュメントにする。トップページも docs/index.md
          routeBasePath: '/',
          editUrl: undefined,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // リンクカード（og:image / twitter:image）の既定
      image: 'img/og-felis.jpg',
      colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
      navbar: {
        title: 'FELIS',
        items: [
          {to: '/manual', label: '使い方', position: 'left'},
          {to: '/guide/places', label: '場所の記録', position: 'left'},
          {to: '/guide/import', label: '引っ越し', position: 'left'},
          {to: '/story', label: '開発の記録', position: 'left'},
          {to: '/changelog', label: '更新履歴', position: 'right'},
          {to: '/privacy', label: 'プライバシー', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'FELIS',
            items: [
              {label: 'FELIS とは', to: '/'},
              {label: '使い方', to: '/manual'},
              {label: '場所の記録', to: '/guide/places'},
              {label: '同期のしくみ', to: '/sync'},
            ],
          },
          {
            title: 'この先も読む',
            items: [
              {label: '更新履歴', to: '/changelog'},
              {label: '開発予定', to: '/roadmap'},
              {label: 'プライバシーポリシー', to: '/privacy'},
              {label: '問い合わせ', to: '/contact'},
            ],
          },
          {
            title: '黒猫福家本舗',
            items: [
              {label: 'AURA', href: 'https://kuroneko-fukuya-honpo.github.io/aura/'},
              {label: 'YouTube', href: 'https://www.youtube.com/@kuronekofukuyahonpo'},
              {label: 'X（旧 Twitter）', href: 'https://x.com/kuroneko_fukuya'},
              {label: 'note', href: 'https://note.com/kuroneko_fukuya'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} 黒猫福家本舗`,
      },
    }),
};

export default config;
