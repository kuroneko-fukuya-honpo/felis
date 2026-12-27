// @ts-check
// サイドバーの構成。**ここだけが並び順の出どころ**（考え方は AURA のサイトと同じ）。
// 公開される URL は各ファイルの `slug` で決まるので、ファイルを移しても URL は変わらない。

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  main: [
    'index',
    'sync',
    'manual',
    {
      type: 'category',
      label: '使い方',
      collapsed: false,
      items: [
        'guide/add',
        'guide/lists',
        'guide/remind',
        'guide/calendar',
        'guide/habits',
        'guide/places',
        'guide/save',
        'guide/widgets',
        'guide/look',
        'guide/import',
      ],
    },
    'story/index',
    'changelog',
    'roadmap',
    'privacy',
    'delete-account',
    'credits',
    'contact',
  ],
};

export default sidebars;
