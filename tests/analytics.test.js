import assert from 'node:assert/strict';
import test from 'node:test';

import { enableAnalytics, MEASUREMENT_ID, trackConversion } from '../src/lib/analytics.js';

test('GA4 initializes once, sends the initial view and limits enquiry events to names', () => {
  const scripts = [];
  const listeners = [];
  const oldWindow = globalThis.window;
  const oldDocument = globalThis.document;
  globalThis.window = {};
  globalThis.document = {
    createElement: () => ({}),
    head: { appendChild: (script) => scripts.push(script) },
    addEventListener: (type, callback) => listeners.push({ type, callback }),
  };
  try {
    enableAnalytics('GTM-INVALID');
    assert.equal(scripts.length, 0);
    enableAnalytics(MEASUREMENT_ID);
    enableAnalytics(MEASUREMENT_ID);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`);
    const commands = () => window.dataLayer.map((args) => Array.from(args));
    assert.equal(commands()[1][0], 'config');
    assert.equal(commands()[1][2].send_page_view, true);
    trackConversion('contact_form_success', { email: 'private@example.com' });
    assert.deepEqual(commands().at(-1), ['event', 'contact_form_success']);
    const count = window.dataLayer.length;
    trackConversion('unapproved_event');
    assert.equal(window.dataLayer.length, count);
    assert.equal(listeners.length, 1);
    listeners[0].callback({
      target: { closest: () => ({ getAttribute: () => 'tel:+918668178208' }) },
    });
    assert.deepEqual(commands().at(-1), ['event', 'phone_click']);
  } finally {
    globalThis.window = oldWindow;
    globalThis.document = oldDocument;
  }
});
