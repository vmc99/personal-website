// The Logbook code theme for Expressive Code, one light and one dark, built from tokens.css so
// code blocks use the design system's colours: --code-kw for keywords, --code-str for strings and
// numbers, --code-fn for function and property names, --muted for comments, --code-ink for the
// rest, on --code-bg. Syntax colours have to be real hex values (Expressive Code measures their contrast
// and nudges any below 5.5:1), so they are read from the token file rather than written twice.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

function token(name) {
  const m = css.match(new RegExp(`--${name}:\\s*light-dark\\((#[0-9a-f]{6}),\\s*(#[0-9a-f]{6})\\)`, 'i'));
  if (!m) throw new Error(`code-theme: --${name} not found as light-dark(#hex, #hex) in tokens.css`);
  return { light: m[1], dark: m[2] };
}

const names = ['code-bg', 'code-ink', 'muted', 'line', 'code-kw', 'code-str', 'code-fn'];
const tokens = Object.fromEntries(names.map((n) => [n, token(n)]));

function theme(type) {
  const c = Object.fromEntries(names.map((n) => [n, tokens[n][type]]));
  return {
    name: `logbook-${type}`,
    type,
    colors: {
      'editor.background': c['code-bg'],
      'editor.foreground': c['code-ink'],
      'scrollbarSlider.background': c.line,
      'scrollbarSlider.hoverBackground': c.muted,
    },
    tokenColors: [
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.muted } },
      {
        scope: [
          'keyword', 'storage', 'constant.language', 'variable.language', 'support.type.primitive',
          'keyword.operator.word', 'keyword.operator.logical.python', 'keyword.operator.new',
          'keyword.operator.expression', 'entity.name.tag', 'markup.inserted',
        ],
        settings: { foreground: c['code-kw'] },
      },
      // Symbol operators (=, +, ->) stay ink; only word operators (and, not, new) are keywords.
      { scope: ['keyword.operator', 'punctuation'], settings: { foreground: c['code-ink'] } },
      {
        scope: [
          'string', 'punctuation.definition.string', 'constant.numeric', 'constant.character',
          'constant.other.symbol', 'markup.inline.raw', 'markup.deleted',
        ],
        settings: { foreground: c['code-str'] },
      },
      {
        scope: [
          'entity.name.function', 'support.function', 'entity.name.command', 'support.type.property-name',
          'entity.other.attribute-name', 'meta.object-literal.key', 'markup.underline.link',
        ],
        settings: { foreground: c['code-fn'] },
      },
      // Shell: the grammar marks every bare argument as a string, which would paint whole command
      // lines amber. Arguments stay ink; flags take the keyword colour; numbers stay amber.
      { scope: ['string.unquoted.argument.shell'], settings: { foreground: c['code-ink'] } },
      { scope: ['constant.other.option'], settings: { foreground: c['code-kw'] } },
      { scope: ['string.unquoted.argument.shell constant.numeric'], settings: { foreground: c['code-str'] } },
      { scope: ['markup.heading', 'markup.bold'], settings: { fontStyle: 'bold' } },
      { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
    ],
  };
}

export const logbookLight = theme('light');
export const logbookDark = theme('dark');
