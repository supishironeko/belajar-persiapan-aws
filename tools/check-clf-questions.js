#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { checkStyle } = require('./lib/style-rules');

// IDs rewritten during Phase 2c Stage 2 must include a verified official AWS `source` URL.
const REWRITTEN_SOURCE_IDS = [
  // Domain 1
  'clf-d1-01', 'clf-d1-02', 'clf-d1-03', 'clf-d1-04', 'clf-d1-05', 'clf-d1-06', 'clf-d1-07',
  'clf-d1-08', 'clf-d1-09', 'clf-d1-10', 'clf-d1-11', 'clf-d1-12', 'clf-d1-13', 'clf-d1-14',
  'clf-d1-15', 'clf-d1-16', 'clf-d1-17', 'clf-d1-18', 'clf-d1-19', 'clf-d1-20', 'clf-d1-21',
  'clf-d1-22', 'clf-d1-23', 'clf-d1-24', 'clf-d1-25', 'clf-d1-26',
  'cq-01', 'cq-02', 'cq-03', 'cq-04', 'cq-05', 'cq-m03',
  // Domain 2
  'clf-d2-01', 'clf-d2-02', 'clf-d2-03', 'clf-d2-04', 'clf-d2-05', 'clf-d2-06', 'clf-d2-07',
  'clf-d2-08', 'clf-d2-09', 'clf-d2-10', 'clf-d2-11', 'clf-d2-12', 'clf-d2-13', 'clf-d2-14',
  'clf-d2-15', 'clf-d2-16', 'clf-d2-17', 'clf-d2-18', 'clf-d2-19', 'clf-d2-20', 'clf-d2-21',
  'clf-d2-22', 'clf-d2-23', 'clf-d2-24', 'clf-d2-25', 'clf-d2-26', 'clf-d2-27', 'clf-d2-28',
  'clf-d2-29', 'clf-d2-30', 'clf-d2-31', 'clf-d2-32',
  'cq-06', 'cq-07', 'cq-08', 'cq-09', 'cq-10', 'cq-11', 'cq-m04', 'cq-m05',
  // Domain 3
  'clf-d3-01', 'clf-d3-02', 'clf-d3-03', 'clf-d3-04', 'clf-d3-05', 'clf-d3-06', 'clf-d3-07',
  'clf-d3-08', 'clf-d3-09', 'clf-d3-10', 'clf-d3-11', 'clf-d3-12', 'clf-d3-13', 'clf-d3-14',
  'clf-d3-15', 'clf-d3-16', 'clf-d3-17', 'clf-d3-18', 'clf-d3-19', 'clf-d3-20', 'clf-d3-21',
  'clf-d3-22', 'clf-d3-23', 'clf-d3-24', 'clf-d3-25', 'clf-d3-26', 'clf-d3-27', 'clf-d3-28',
  'clf-d3-29', 'clf-d3-30', 'clf-d3-31', 'clf-d3-32', 'clf-d3-33', 'clf-d3-34', 'clf-d3-35',
  'clf-d3-36',
  'cq-12', 'cq-13', 'cq-14', 'cq-15', 'cq-16', 'cq-17', 'cq-18', 'cq-m10', 'cq-m11',
  // Domain 4
  'clf-d4-01', 'clf-d4-02', 'clf-d4-03', 'clf-d4-04', 'clf-d4-05', 'clf-d4-06', 'clf-d4-07',
  'clf-d4-08', 'clf-d4-09', 'clf-d4-10', 'clf-d4-11', 'clf-d4-12', 'clf-d4-13', 'clf-d4-14',
  'cq-19', 'cq-20', 'cq-m12'
];

// Commented allowlist for documented style-checker false positives only.
const STYLE_ALLOWLIST = {
};

const questionsPath = path.resolve(__dirname, '..', 'tracks', 'clf-c02-questions.js');
const code = fs.readFileSync(questionsPath, 'utf8');

const sandbox = { window: { TRACK_CLF: {} } };
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'tracks/clf-c02-questions.js' });

const questions = sandbox.window.CLF_QUESTIONS || (sandbox.window.TRACK_CLF && sandbox.window.TRACK_CLF.questions);
if (!Array.isArray(questions)) {
  console.error('FAIL: window.CLF_QUESTIONS is not an array');
  process.exit(1);
}

const errors = [];
const DOMAIN_MINS = { 1: 29, 2: 36, 3: 41, 4: 14 };
const ALL_TASKS = [
  '1.1', '1.2', '1.3', '1.4',
  '2.1', '2.2', '2.3', '2.4',
  '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8',
  '4.1', '4.2', '4.3'
];

const domainCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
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
    if (!isNonEmptyStr(item.source) || !/^https:\/\//.test(item.source.trim())) {
      errors.push(`${tag} optional source must be a non-empty https:// URL`);
    }
  }
});

if (questions.length < 125) {
  errors.push(`Total questions (${questions.length}) is below minimum 125`);
}

const maxAns = Math.max(...answerCounts);
const minAns = Math.min(...answerCounts);
if (maxAns - minAns > 2) {
  errors.push(`Answer index distribution is imbalanced (${answerCounts.join(', ')}; max diff ${maxAns - minAns} > 2)`);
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

console.log(`Total CLF-C02 questions: ${questions.length} (single: ${singleCount}, multi: ${multiCount})`);
console.log('By domain:', Object.entries(domainCounts).map(([d, c]) => `D${d}=${c} (min ${DOMAIN_MINS[d]})`).join(', '));
console.log('By task:', ALL_TASKS.map(t => `${t}=${taskCounts[t]}`).join(', '));
console.log('Single-answer index distribution (0..3):', answerCounts.join(', '));

const styleResult = checkStyle(questions, {
  exam: 'clf',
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

console.log('\nPASS: All CLF-C02 question bank checks passed.');
