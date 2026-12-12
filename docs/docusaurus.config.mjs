/** @type {import('@docusaurus/types').DocusaurusConfig} */
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

// Code colours: red keywords, umber strings, bold ink names.
const codeTheme = (c) => ({
  plain: {color: c.ink, backgroundColor: c.bg},
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: c.muted}},
    {types: ['keyword', 'selector', 'atrule', 'important', 'tag', 'deleted', 'builtin'], style: {color: c.red}},
    {types: ['string', 'char', 'attr-value', 'regex', 'inserted', 'url'], style: {color: c.str}},
    {types: ['function', 'class-name'], style: {color: c.ink, fontWeight: '600'}},
    {types: ['number', 'boolean', 'constant', 'symbol'], style: {color: c.red}},
    {types: ['punctuation', 'operator'], style: {color: c.muted}},
    {types: ['attr-name', 'property', 'variable', 'parameter'], style: {color: c.ink2}},
  ],
});
const lightCode = codeTheme({bg: '#F6F1E7', ink: '#1A1612', ink2: '#39332B', muted: '#5F574B', red: '#B8381C', str: '#6B5B45'});
const darkCode = codeTheme({bg: '#211C17', ink: '#EEE7D8', ink2: '#CFC6B5', muted: '#A39985', red: '#E0775A', str: '#D6BF94'});

export default {
  title: 'Deep Scout Researcher',
  tagline: 'The leading autonomous AI research agent',
  url: 'https://dsrdevendra.github.io',
  baseUrl: '/',
  onBrokenLinks: 'ignore',
  //deploymentBranch: 'master',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'dsrdevendra',
  trailingSlash: false,
  projectName: 'deep-scout-researcher',
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'}},
    {tagName: 'link', attributes: {rel: 'manifest', href: '/manifest.webmanifest'}},
    {tagName: 'meta', attributes: {name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#EEE7D8'}},
    {tagName: 'meta', attributes: {name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#1A1612'}},
  ],
  themeConfig: {
    image: 'img/dsr-social-card.png',
    prism: {
      theme: lightCode,
      darkTheme: darkCode,
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
    navbar: {
      title: 'Deep Scout Researcher',
      logo: {
        alt: 'Deep Scout Researcher',
        src: 'img/dsr-logo-black.png',
        srcDark: 'img/dsr-logo-white.png',
      },
      items: [
        {
          to: '/docs/welcome',
          position: 'left',
          label: 'Docs',
          activeBaseRegex: '^/docs/(?!faq/?$)',
        },

        {
          to: '/docs/faq',
          position: 'left',
          label: 'FAQ',
          activeBaseRegex: '^/docs/faq/?$',
        },
        {
          href: 'https://github.com/dsrdevendra/deep-scout-researcher',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-github',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Project',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/dsrdevendra/deep-scout-researcher',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Devendra Singh Rajpurohit.`,
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl:
            'https://github.com/dsrdevendra/deep-scout-researcher/tree/master/docs',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Gelasio:wght@400;500;600&family=Instrument+Sans:wdth,wght@75..100,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap',
    {
        href: "https://cdn.jsdelivr.net/npm/katex@0.13.11/dist/katex.min.css",
        integrity: "sha384-Um5gpz1odJg5Z4HAmzPtgZKdTBHZdw8S29IecapCSB31ligYPhHQZMIlWLYQGVoc",
        crossorigin: "anonymous",
    },
  ],

  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexBlog: false,
      },
    ],
  ],
};
