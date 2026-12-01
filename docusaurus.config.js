// @ts-check
// Site settings. Docs: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/realBritakee/brita-docs';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Brita Docs',
  tagline: 'Guides for the Minecraft mods and plugins of Britakee Studios',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  // GitHub Pages project site: https://realbritakee.github.io/brita-docs/
  url: 'https://realbritakee.github.io',
  baseUrl: '/brita-docs/',
  organizationName: 'realBritakee',
  projectName: 'brita-docs',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: `${repo}/edit/main/`,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: ['./src/css/custom.css', './src/css/circuit.css'],
        },
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Brita Docs',
        logo: {
          alt: 'Brita Docs',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'britaEssentials',
            position: 'left',
            label: 'Brita Essentials',
          },
          {
            type: 'docSidebar',
            sidebarId: 'falloutGunpack',
            position: 'left',
            label: 'Fallout Gunpack',
          },
          {
            href: `${repo}/issues/new/choose`,
            label: 'Report a bug',
            position: 'right',
          },
          {
            href: repo,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {label: 'Brita Essentials', to: '/brita-essentials'},
              {label: 'Getting started', to: '/brita-essentials/getting-started'},
              {label: 'Fallout Gunpack', to: '/fallout-gunpack'},
              {label: 'Fallout Gunpack settings', to: '/fallout-gunpack/settings'},
            ],
          },
          {
            title: 'Help',
            items: [
              {label: 'Report a bug', href: `${repo}/issues/new?template=bug-report.yml`},
              {label: 'Suggest a feature', href: `${repo}/issues/new?template=feature-request.yml`},
              {label: 'Fix a page', href: `${repo}/blob/main/CONTRIBUTING.md`},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Britakee Studios. Fonts: Saira and JetBrains Mono (SIL Open Font License).`,
      },
      prism: {
        theme: prismThemes.vsDark,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: ['toml', 'json', 'powershell'],
      },
    }),
};

export default config;
