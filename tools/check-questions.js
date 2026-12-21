#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { checkStyle } = require('./lib/style-rules');

// IDs rewritten during Phase 2c must include a verified official AWS `source` URL.
const REWRITTEN_SOURCE_IDS = [
  // Domain 1
  'd1-01', 'd1-06', 'd1-10', 'd1-13', 'd1-15', 'd1-16', 'd1-18', 'd1-19', 'd1-20', 'd1-22', 'd1-23', 'aq-01', 'aq-m01',
  // Domain 2
  'd2-02', 'd2-04', 'd2-05', 'd2-09', 'd2-10', 'd2-11', 'd2-12', 'd2-15', 'd2-17', 'd2-19',
  'd2-20', 'd2-21', 'd2-22', 'd2-23', 'd2-24', 'd2-25', 'd2-26', 'd2-27',
  'aq-05', 'aq-06', 'aq-07', 'aq-08', 'aq-09', 'aq-m03', 'aq-m04', 'aq-m05',
  // Domain 3
  'd3-02', 'd3-05', 'd3-06', 'd3-23', 'd3-24', 'd3-07', 'd3-08', 'd3-10', 'd3-11', 'd3-12',
  'd3-13', 'd3-14', 'd3-15', 'd3-16', 'd3-20', 'd3-21', 'd3-25', 'd3-26', 'd3-28', 'd3-29',
  'd3-30', 'd3-31', 'd3-32', 'aq-10', 'aq-12', 'aq-13', 'aq-m06', 'aq-m07', 'aq-m08', 'aq-m09',
  // Domain 4
  'd4-02', 'd4-04', 'd4-07', 'd4-08', 'd4-10', 'd4-11', 'd4-12', 'd4-13', 'd4-14', 'd4-15',
  'd4-16', 'aq-17', 'aq-m10', 'aq-m11',
  // Domain 5
  'd5-02', 'd5-04', 'd5-06', 'd5-14', 'd5-07', 'd5-09', 'd5-10', 'd5-12', 'd5-13', 'd5-15',
  'd5-16', 'aq-18', 'aq-19', 'aq-20', 'aq-m12'
];

// Commented allowlist for documented style-checker false positives only.
const STYLE_ALLOWLIST = {
};

const questionsPath = path.resolve(__dirname, '..', 'questions.js');
const code = fs.readFileSync(questionsPath, 'utf8');

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'questions.js' });

const questions = sandbox.window.QUESTIONS;
if (!Array.isArray(questions)) {
  console.error('FAIL: window.QUESTIONS is not an array');
  process.exit(1);
}

const errors = [];
const DOMAIN_MINS = { 1: 25, 2: 30, 3: 35, 4: 18, 5: 18 };
const ALL_TASKS = [
  '1.1', '1.2', '1.3',
  '2.1', '2.2', '2.3',
  '3.1', '3.2', '3.3', '3.4',
  '4.1', '4.2',
  '5.1', '5.2'
];

const domainCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const taskCounts = Object.fromEntries(ALL_TASKS.map(t => [t, 0]));
const answerCounts = [0, 0, 0, 0];
let singleCount = 0;
let multiCount = 0;
const seenIds = new Set();
const seenEn = new Set();
const seenIdText = new Set();

function isNonEmptyStr(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

questions.forEach((item, idx) => {
  const tag = `[#${idx} id=${item && item.id}]`;

  if (!item || typeof item !== 'object') {
    errors.push(`${tag} Entry is not an object`);
    return;
  }

  if (!isNonEmptyStr(item.id)) {
    errors.push(`${tag} Missing or empty id`);
  } else if (seenIds.has(item.id)) {
    errors.push(`${tag} Duplicate id: ${item.id}`);
  } else {
    seenIds.add(item.id);
  }

  if (!Object.prototype.hasOwnProperty.call(DOMAIN_MINS, item.domain)) {
    errors.push(`${tag} Invalid domain: ${item.domain}`);
  } else {
    domainCounts[item.domain]++;
  }

  if (!ALL_TASKS.includes(item.task)) {
    errors.push(`${tag} Invalid task code: ${item.task}`);
  } else {
    taskCounts[item.task]++;
    const expectedDomain = Number(item.task.split('.')[0]);
    if (expectedDomain !== item.domain) {
      errors.push(`${tag} Task ${item.task} does not match domain ${item.domain}`);
    }
  }

  if (!item.q || !isNonEmptyStr(item.q.en) || !isNonEmptyStr(item.q.id)) {
    errors.push(`${tag} q.en and q.id must both be non-empty strings`);
  } else {
    const normEn = item.q.en.trim().toLowerCase().replace(/\s+/g, ' ');
    const normId = item.q.id.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenEn.has(normEn)) errors.push(`${tag} Duplicate q.en text`);
    if (seenIdText.has(normId)) errors.push(`${tag} Duplicate q.id text`);
    seenEn.add(normEn);
    seenIdText.add(normId);
  }

  const isMulti = Array.isArray(item.answer);
  const expectedOpts = isMulti ? 5 : 4;

  if (!Array.isArray(item.options) || item.options.length !== expectedOpts) {
    errors.push(`${tag} options must have exactly ${expectedOpts} entries`);
  } else {
    item.options.forEach((opt, oi) => {
      if (!opt || !isNonEmptyStr(opt.en) || !isNonEmptyStr(opt.id)) {
        errors.push(`${tag} options[${oi}] must have non-empty en and id`);
      }
    });
  }

  const answerSet = new Set();
  if (isMulti) {
    multiCount++;
    if (!Number.isInteger(item.select) || item.select < 2) {
      errors.push(`${tag} multi-response item must set integer select >= 2`);
    } else if (item.answer.length !== item.select) {
      errors.push(`${tag} answer length (${item.answer.length}) must equal select (${item.select})`);
    }
    item.answer.forEach((a, ai) => {
      if (!Number.isInteger(a) || a < 0 || a >= expectedOpts) {
        errors.push(`${tag} answer[${ai}] must be an integer in 0..${expectedOpts - 1}`);
      } else if (answerSet.has(a)) {
        errors.push(`${tag} duplicate answer index ${a}`);
      } else {
        answerSet.add(a);
      }
    });
    if (item.select === 2 && item.q && typeof item.q.en === 'string' && typeof item.q.id === 'string') {
      if (!/\(Select TWO\.\)\s*$/.test(item.q.en.trim())) {
        errors.push(`${tag} multi-response q.en must end with "(Select TWO.)"`);
      }
      if (!/\(Pilih DUA\.\)\s*$/.test(item.q.id.trim())) {
        errors.push(`${tag} multi-response q.id must end with "(Pilih DUA.)"`);
      }
    }
    if (!isNonEmptyStr(item.source)) {
      errors.push(`${tag} multi-response item must include a source URL`);
    }
  } else {
    singleCount++;
    if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer > 3) {
      errors.push(`${tag} answer must be an integer in 0..3`);
    } else {
      answerCounts[item.answer]++;
      answerSet.add(item.answer);
    }
  }

  if (!item.why || !isNonEmptyStr(item.why.en) || !isNonEmptyStr(item.why.id)) {
    errors.push(`${tag} why.en and why.id must both be non-empty strings`);
  }

  if (!Array.isArray(item.wrong) || item.wrong.length !== expectedOpts) {
    errors.push(`${tag} wrong must have exactly ${expectedOpts} entries`);
  } else {
    item.wrong.forEach((w, wi) => {
      if (!w || typeof w.en !== 'string' || typeof w.id !== 'string') {
        errors.push(`${tag} wrong[${wi}] must have string en and id`);
        return;
      }
      if (answerSet.has(wi)) {
        if (w.en !== '' || w.id !== '') {
          errors.push(`${tag} wrong[${wi}] (answer index) must have empty en and id strings`);
        }
      } else {
        if (!isNonEmptyStr(w.en) || !isNonEmptyStr(w.id)) {
          errors.push(`${tag} wrong[${wi}] (non-answer index) must have non-empty en and id`);
        }
      }
    });
  }

  if (!Array.isArray(item.keywords) || item.keywords.length < 2 || item.keywords.length > 4) {
    errors.push(`${tag} keywords must be an array of 2..4 tuples`);
  } else {
    item.keywords.forEach((kw, ki) => {
      if (!Array.isArray(kw) || kw.length !== 3 || !kw.every(isNonEmptyStr)) {
        errors.push(`${tag} keywords[${ki}] must be [enPhrase, idMeaning, idLink] of non-empty strings`);
      } else if (item.q && typeof item.q.en === 'string') {
        if (!item.q.en.toLowerCase().includes(kw[0].toLowerCase())) {
          errors.push(`${tag} keywords[${ki}][0] ("${kw[0]}") not found in q.en`);
        }
      }
    });
  }

  if (!item.tip || !isNonEmptyStr(item.tip.en) || !isNonEmptyStr(item.tip.id)) {
    errors.push(`${tag} tip.en and tip.id must both be non-empty strings`);
  }

  if (item.source !== undefined) {
    if (!isNonEmptyStr(item.source) || !/^https:\/\/\S+$/i.test(item.source.trim())) {
      errors.push(`${tag} optional source must be a valid https:// URL string`);
    }
  }
});

if (questions.length < 130) {
  errors.push(`Total questions (${questions.length}) is below minimum 130`);
}

for (const [dom, min] of Object.entries(DOMAIN_MINS)) {
  if (domainCounts[dom] < min) {
    errors.push(`Domain ${dom} has ${domainCounts[dom]} questions (minimum ${min})`);
  }
}

for (const task of ALL_TASKS) {
  if (taskCounts[task] < 3) {
    errors.push(`Task ${task} has ${taskCounts[task]} questions (minimum 3)`);
  }
}

const maxAns = Math.max(...answerCounts);
const minAns = Math.min(...answerCounts);
if (maxAns - minAns > 2) {
  errors.push(`Answer index distribution (${answerCounts.join(', ')}) differs by ${maxAns - minAns} (maximum allowed difference is 2)`);
}

console.log(`Total questions: ${questions.length} (single: ${singleCount}, multi: ${multiCount})`);
console.log('By domain:', Object.entries(domainCounts).map(([d, c]) => `D${d}=${c} (min ${DOMAIN_MINS[d]})`).join(', '));
console.log('By task:', ALL_TASKS.map(t => `${t}=${taskCounts[t]}`).join(', '));
console.log('Single-answer index distribution (0..3):', answerCounts.join(', '));

const styleResult = checkStyle(questions, {
  exam: 'aif',
  styleErrors: 'error',
  requiredSourceIds: REWRITTEN_SOURCE_IDS,
  allowlist: STYLE_ALLOWLIST
});

styleResult.infos.forEach(line => console.log(line));
if (styleResult.warnings.length > 0) {
  console.log(`\nStyle warnings (${styleResult.warnings.length}):`);
  styleResult.warnings.forEach(w => console.log(' ' + w));
}

errors.push(...styleResult.errors);

if (errors.length > 0) {
  console.error(`\nFAIL: ${errors.length} error(s) found:`);
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
}

console.log('\nPASS: All question bank checks passed.');
