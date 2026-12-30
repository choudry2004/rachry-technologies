import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

import intake from '../api/internship.js';
import { buildPayload, buildRegistration } from '../src/features/internship/application.js';

const input = {
  fullName: 'Test Student',
  email: 'student@example.com',
  whatsapp: '9876543210',
  college: 'Test College',
  course: 'CS',
  year: 'Graduate',
  domain: 'Web Development',
  duration: '1 Month',
  referralCode: 'team-01',
  id: 'aa2c5837-4103-4f72-8210-7b4234a56185',
};

test('Google Form receives the normalized referral code and exact domain', () => {
  assert.equal(buildPayload(input).referralCode, 'TEAM-01');
  assert.equal(
    buildPayload({ ...input, referralCode: '', domain: 'Mobile App Development' }).domain,
    'Mobile App Development',
  );
  assert.equal(buildRegistration({ ...input, referralCode: '=1+2' }), null);
  assert.equal(buildRegistration(input).referralCode, 'TEAM-01');
});
test('API validates and saves a referral once, records direct traffic and refuses ambiguous codes', async (t) => {
  const record = runInNewContext(
    fs.readFileSync('scripts/internship-sheet.gs', 'utf8') + '\nrecordApplication',
  );
  const directory = [['TEAM-01', 'Test Partner', 'Active']];
  const saved = [];
  const rows = {
    getLastRow: () => saved.length + 1,
    appendRow: (r) => saved.push(r),
    getRange: () => ({
      createTextFinder: (id) => ({
        matchEntireCell: () => ({ findNext: () => saved.find((r) => r[1] === id) }),
      }),
    }),
  };
  const book = {
    getSheetByName: (name) =>
      name === 'Applications'
        ? rows
        : {
            getLastRow: () => directory.length + 1,
            getRange: () => ({ getDisplayValues: () => directory }),
          },
  };
  const original = process.env;
  process.env = {
    ...original,
    INTERNSHIP_SHEET_URL: 'https://script.google.com/macros/s/mock/exec',
    INTERNSHIP_SHEET_SECRET: 'test',
  };
  t.after(() => {
    process.env = original;
  });
  t.mock.method(globalThis, 'fetch', async (url, options) => ({
    ok: true,
    json: async () => record(book, JSON.parse(options.body)),
  }));
  const send = async (body) => {
    const res = {
      setHeader() {},
      status(n) {
        this.code = n;
        return this;
      },
      json(value) {
        return { status: this.code, ...value };
      },
    };
    return intake({ method: 'POST', headers: { 'content-type': 'application/json' }, body }, res);
  };
  const a = { ...input, domain: 'Cyber Security', duration: '6 Months', college: '=1+1' };
  assert.equal((await send(a)).receipt, a.id);
  await send(a);
  assert.equal(saved.length, 1);
  assert.deepEqual([...saved[0].slice(2, 5)], ['Enquiry', 'TEAM-01', 'Test Partner']);
  assert.equal(saved[0][8], "'=1+1");
  const b = { ...input, id: input.id.replace('aa', 'bb') };
  directory[0][2] = 'Inactive';
  assert.equal((await send(b)).status, 422);
  directory.push(['TEAM-01', 'Second Partner', 'Active']);
  assert.equal((await send(b)).status, 422);
  assert.equal((await send({ ...b, referralCode: 'UNKNOWN' })).status, 422);
  assert.equal((await send({ ...b, referralCode: '' })).status, 200);
  assert.equal(saved[1][4], 'Direct');
  assert.equal(saved[1][2], 'Application');
  assert.equal((await send({ ...b, domain: 'invalid' })).status, 400);
});
