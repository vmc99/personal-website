// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import { logbookLight, logbookDark } from './src/styles/code-theme.mjs';

export default defineConfig({
  site: 'https://mvamsi.com',
  trailingSlash: 'always',
  // CSS goes inside each page instead of separate files. Chrome drops the cross-document
  // view transition when the new page has to fetch or revalidate its stylesheets and scripts
  // (a cold cache, an expired cache, `astro preview`); with the CSS inline it runs every time.
  // About 10KB gzipped per page. See DESIGN.md, "Page transitions".
  build: { inlineStylesheets: 'always' },
  integrations: [
    // Must come before mdx so code blocks in .mdx posts are handled too.
    expressiveCode({
      // The design system's code colours, read from tokens.css (src/styles/code-theme.mjs).
      themes: [logbookLight, logbookDark],
      // Follow the site's theme switch: data-theme on <html> pins a theme,
      // otherwise the OS preference decides (useDarkModeMediaQuery).
      themeCssSelector: (theme) => (theme.type === 'dark' ? '[data-theme="dark"]' : '[data-theme="light"]'),
      useDarkModeMediaQuery: true,
      styleOverrides: {
        borderRadius: '4px',
        codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
        uiFontFamily: "'Hanken Grotesk Variable', system-ui, sans-serif",
        borderColor: 'transparent',
        codeFontSize: '0.9375rem',
        codeFontWeight: 'var(--code-weight)',
        codeLineHeight: '1.6',
        codeBackground: 'var(--sunken)',
        // One block, as in the design system: a slightly lighter strip with the file name in grey,
        // then the code. No tab shape, no rule between them.
        frames: {
          frameBoxShadowCssValue: 'none',
          editorTabBarBackground: 'color-mix(in oklab, var(--sunken) 70%, var(--raised))',
          editorActiveTabBackground: 'transparent',
          editorActiveTabForeground: 'var(--muted)',
          editorActiveTabIndicatorTopColor: 'transparent',
          editorActiveTabIndicatorBottomColor: 'transparent',
          editorActiveTabIndicatorHeight: '0',
          editorTabBarBorderBottomColor: 'transparent',
          editorTabBorderRadius: '0',
          terminalBackground: 'var(--sunken)',
          terminalTitlebarBackground: 'color-mix(in oklab, var(--sunken) 70%, var(--raised))',
          terminalTitlebarForeground: 'var(--muted)',
          terminalTitlebarDotsForeground: 'var(--muted)',
          terminalTitlebarDotsOpacity: '0.4',
          terminalTitlebarBorderBottomColor: 'transparent',
          inlineButtonForeground: 'var(--ink)',
          inlineButtonBorder: 'var(--line)',
          tooltipSuccessBackground: 'var(--accent)',
          tooltipSuccessForeground: 'var(--on-accent)',
        },
        // Marked lines take the highlighter's amber, as <mark> does in prose; added lines the
        // accent, removed lines the string colour.
        textMarkers: {
          markBackground: 'color-mix(in oklab, var(--field-amber) 60%, transparent)',
          markBorderColor: 'var(--code-str)',
          insBackground: 'color-mix(in oklab, var(--code-kw) 14%, transparent)',
          insBorderColor: 'var(--code-kw)',
          insDiffIndicatorColor: 'var(--code-kw)',
          delBackground: 'color-mix(in oklab, var(--code-str) 14%, transparent)',
          delBorderColor: 'var(--code-str)',
          delDiffIndicatorColor: 'var(--code-str)',
        },
      },
    }),
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
});
