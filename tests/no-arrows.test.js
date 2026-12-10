import assert from 'node:assert/strict';
import { test } from 'node:test';

import { hasArrow } from '../scripts/check-no-arrows.mjs';
test('guard rejects arrow glyphs, escaped entities, imports, styles and SVG geometry', () => {
  for (const [src, file] of [
    ['→', 'view.html'],
    ['&#x2197;', 'view.html'],
    ['&rsaquo;', 'view.html'],
    ["import { ChevronDown } from 'lucide-react'", 'view.jsx'],
    ['.back::before{border-right:2px solid;transform:rotate(45deg)}', 'skin.css'],
    ['<svg><path d="m15 18-6-6 6-6"/></svg>', 'graphic.svg'],
    ['<path d="M5 12h14"/>', 'shape.svg'],
    ['.next:after{content:"\\2192"}', 'skin.css'],
    ['<svg><path marker-end="url(#end)"/></svg>', 'shape.svg'],
  ])
    assert.ok(hasArrow(src, file), src);
});
test('guard permits native keyboard events and the plus/minus disclosure', () => {
  assert.equal(hasArrow("if(event.key === 'ArrowLeft') previous()", 'Tabs.jsx'), false);
  assert.equal(hasArrow('content:"+"', 'styles.css'), false);
});
