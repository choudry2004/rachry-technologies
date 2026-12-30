import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { Circle } from 'lucide-react';
import { createElement as h } from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import { createServer } from 'vite';

import { classes } from '../src/lib/classes.js';
let vite, ui, FormField;
before(async () => {
  vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
  ui = await vite.ssrLoadModule('/src/components/ui/index.js');
  ({ FormField } = await vite.ssrLoadModule('/src/components/forms/FormField.jsx'));
});
after(async () => {
  await vite?.close();
});
test('Button defaults to a non-submit button and preserves link attributes', () => {
  assert.match(render(h(ui.Button, null, 'Enquire')), /type="button"/);
  const a = render(h(ui.Button, { as: 'a', href: '/contact' }, 'Contact'));
  assert.match(a, /href="\/contact"/);
  assert.match(a, /aria-hidden="true"/);
  assert.doesNotMatch(a, /type="button"/);
});
test('Icon is decorative by default and can expose a single meaningful name', () => {
  assert.match(render(h(ui.Icon, { symbol: Circle })), /aria-hidden="true"/);
  assert.match(
    render(h(ui.Icon, { symbol: Circle, label: 'Selected', size: 'feature' })),
    /aria-label="Selected"/,
  );
});
test('FormField associates its label and error with the supplied identifier', () => {
  const m = render(
    h(
      FormField,
      { name: 'name', label: 'Name', error: 'Required' },
      h(ui.Input, { id: 'name', 'aria-describedby': 'name-error' }),
    ),
  );
  assert.match(m, /for="name"/);
  assert.match(m, /id="name-error"/);
  assert.match(m, /aria-describedby="name-error"/);
});
test('Counter exposes its value once and hides animated digits', () => {
  const m = render(h(ui.Counter, { value: 12 }));
  assert.match(m, /class="sr-only">12</);
  assert.equal((m.match(/aria-hidden="true"/g) || []).length, 2);
});
test('class composition keeps order and skips absent classes', () =>
  assert.equal(classes('tile', false, null, 'selected'), 'tile selected'));

test('each internship field has a visible label', async () => {
  const { internshipFields } = await vite.ssrLoadModule('/src/data/form-fields.js');
  for (const field of internshipFields) assert.ok(field.label?.trim(), field.name);
});
