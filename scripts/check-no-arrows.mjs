import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import * as lucide from 'lucide-react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
// KeyboardEvent.key strings in framework code represent keys, not rendered graphics.
const glyph =
  /[\u2190-\u21ff\u2794\u2798-\u27af\u27f0-\u27ff\u2900-\u297f\u2b05-\u2b07\u00ab\u00bb\u2039\u203a]/u;
const names =
  /\b(?:Arrow(?:Up|Down|Left|Right|Big|Long)|Chevron(?:s|Down|Up|Left|Right)|CircleArrow|Move(?:Up|Down|Left|Right)|Trending(?:Up|Down)|ExternalLink)[A-Za-z]*\b|lucide-(?:[a-z]+-)*(?:arrow|chevron)[\w-]*/;
const namedEntity = /&(?:[lrud](?:arr|Arr)|(?:ne|nw|se|sw)arr|[lr]aquo|[lr]saquo);/i;
const shape =
  /(?:marker-(?:end|start)\s*(?:=|:)\s*["']?url\(|<(?:path|polyline)\b[^>]*(?:d|points)=["'](?:M\s*)?(?:5[ ,]+12\s*(?:h14|(?:L\s*)?19[ ,]+12)|6[ ,]+9\s*(?:l\s*6[ ,]+6\s*6[ ,]+-6|(?:L\s*)?12[ ,]+15\s*(?:L\s*)?18[ ,]+9))["'])/i;
function signature(svg) {
  const geometry = [...svg.matchAll(/<(path|polyline|polygon|line|circle)\b([^>]+)>/gi)].map(
    ([, tag, raw]) => {
      const attributes = [...raw.matchAll(/\b(d|points|x1|x2|y1|y2|cx|cy|r)=["']([^"']+)["']/g)]
        .map(([, key, value]) => key + '=' + value.trim().replace(/[\s,]+/g, ' '))
        .sort();
      return tag + ':' + attributes.join(';');
    },
  );
  return geometry.sort().join('|');
}
const blockedShapes = new Set(
  Object.entries(lucide)
    .filter(
      ([name, component]) =>
        /^(Arrow|Chevron|CircleArrow|SquareArrow|MoveRight|MoveLeft|TrendingUp|ExternalLink)/.test(
          name,
        ) &&
        typeof component === 'object' &&
        typeof component.render === 'function',
    )
    .map(([, component]) => signature(renderToStaticMarkup(createElement(component))))
    .filter(Boolean),
);
const cssArrow =
  /(?:rotate\(\s*-?(?:45|135|225|315)deg\s*\)[^}]*border-(?:right|left|top|bottom)|border-(?:right|left|top|bottom)[^}]*rotate\(\s*-?(?:45|135|225|315)deg\s*\)|border-(?:left|right|top|bottom)[^}]*transparent[^}]*border-(?:left|right|top|bottom)[^}]*transparent)/i;
export function hasArrow(text, filename = '') {
  const decoded = text.replace(
    /&#(?:x([\da-f]+)|(\d+));|\\u(?:\{([\da-f]+)\}|([\da-f]{4}))/gi,
    (m, x, d, b, u) => {
      const n = d ? Number(d) : parseInt(x || b || u, 16);
      return n <= 0x10ffff ? String.fromCodePoint(n) : m;
    },
  );
  let symbols = decoded;
  if (/\.[cm]?jsx?$/.test(filename))
    symbols = symbols.replace(/(['"`])Arrow(?:Up|Down|Left|Right)\1/g, '');
  const svgMatch = [...decoded.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)].some((m) =>
    blockedShapes.has(signature(m[0])),
  );
  return (
    svgMatch ||
    cssArrow.test(decoded) ||
    glyph.test(decoded) ||
    namedEntity.test(decoded) ||
    names.test(symbols) ||
    shape.test(decoded) ||
    /\b(?:arrow|chevron)(?:[-_.]|$)/i.test(path.basename(filename)) ||
    (/\.css$/.test(filename) &&
      /content\s*:\s*['"]\\(?:219[0-9a-f]|203[9a]|00bb|00ab)\s*['"]/i.test(text))
  );
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const bad = [];
  for (const dir of ['src', 'public', 'dist']) {
    if (!fs.existsSync(dir)) continue;
    for (const rel of fs.readdirSync(dir, { recursive: true })) {
      const file = path.join(dir, rel);
      if (
        /\.(?:[cm]?jsx?|tsx?|css|html?|json|svg|xml|webmanifest)$/i.test(file) &&
        hasArrow(fs.readFileSync(file, 'utf8'), file)
      )
        bad.push(file);
    }
  }
  if (bad.length) throw Error('Arrow artwork detected in ' + bad.join(', '));
  process.stdout.write('Arrow check passed.\n');
}
