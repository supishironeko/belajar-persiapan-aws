#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const { checkStyle, summarizeBank } = require('./lib/style-rules');

// Structural minimums stay valid as banks grow. DVA tasks still follow the legacy bank until remapping.
const PRESETS = {
  aif: {
    label: 'AIF-C01',
    file: 'questions.js',
    global: 'QUESTIONS',
    minTotal: 130,
    minTask: 3,
    maxAnswerDiff: 2,
    domainMins: { 1: 25, 2: 30, 3: 35, 4: 18, 5: 18 },
    tasks: [
      '1.1', '1.2', '1.3',
      '2.1', '2.2', '2.3',
      '3.1', '3.2', '3.3', '3.4',
      '4.1', '4.2',
      '5.1', '5.2'
    ]
  },
  clf: {
    label: 'CLF-C02',
    file: 'tracks/clf-c02-questions.js',
    global: 'CLF_QUESTIONS',
    minTotal: 125,
    minTask: 3,
    maxAnswerDiff: 2,
    domainMins: { 1: 29, 2: 36, 3: 41, 4: 14 },
    tasks: [
      '1.1', '1.2', '1.3', '1.4',
      '2.1', '2.2', '2.3', '2.4',
      '3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8',
      '4.1', '4.2', '4.3'
    ]
  },
  soa: {
    label: 'SOA-C03',
    file: 'tracks/soa-c03-questions.js',
    global: 'SOA_QUESTIONS',
    minTotal: 120,
    minTask: 4,
    maxAnswerDiff: 2,
    domainMins: { 1: 26, 2: 26, 3: 26, 4: 20, 5: 22 },
    tasks: [
      '1.1', '1.2', '1.3',
      '2.1', '2.2', '2.3',
      '3.1', '3.2',
      '4.1', '4.2',
      '5.1', '5.2', '5.3'
    ]
  },
  saa: {
    label: 'SAA-C03',
    file: 'tracks/saa-c03-questions.js',
    global: 'SAA_QUESTIONS',
    minTotal: 130,
    minTask: 5,
    maxAnswerDiff: 2,
    domainMins: { 1: 39, 2: 34, 3: 31, 4: 26 },
    tasks: [
      '1.1', '1.2', '1.3',
      '2.1', '2.2',
      '3.1', '3.2', '3.3', '3.4', '3.5',
      '4.1', '4.2', '4.3', '4.4'
    ]
  },
  dea: {
    label: 'DEA-C01',
    file: 'tracks/dea-c01-questions.js',
    global: 'DEA_QUESTIONS',
    minTotal: 130,
    minTask: 4,
    maxAnswerDiff: 2,
    domainMins: { 1: 44, 2: 34, 3: 29, 4: 23 },
    tasks: [
      '1.1', '1.2', '1.3', '1.4',
      '2.1', '2.2', '2.3', '2.4',
      '3.1', '3.2', '3.3', '3.4',
      '4.1', '4.2', '4.3', '4.4', '4.5'
    ]
  },
  dva: {
    label: 'DVA-C03',
    file: 'tracks/dva-c03-questions.js',
    global: 'DVA_QUESTIONS',
    minTotal: 130,
    minTask: 5,
    maxAnswerDiff: 2,
    domainMins: { 1: 42, 2: 34, 3: 31, 4: 23 },
    tasks: [
      '1.1', '1.2', '1.3',
      '2.1', '2.2', '2.3',
      '3.1', '3.2', '3.3', '3.4',
      '4.1', '4.2', '4.3'
    ]
  },
  aib: {
    label: 'AIB-C01',
    file: 'tracks/aib-c01-questions.js',
    global: 'AIB_QUESTIONS',
    minTotal: 120,
    minTask: 5,
    maxAnswerDiff: 2,
    domainMins: { 1: 29, 2: 34, 3: 29, 4: 29 },
    tasks: [
      '1.1', '1.2', '1.3',
      '2.1', '2.2', '2.3',
      '3.1', '3.2', '3.3',
      '4.1', '4.2', '4.3', '4.4'
    ]
  },
  ans: {
    label: 'ANS-C01',
    file: 'tracks/ans-c01-questions.js',
    global: 'ANS_QUESTIONS',
    minTotal: 130,
    minTask: 5,
    maxAnswerDiff: 2,
    domainMins: { 1: 39, 2: 34, 3: 26, 4: 31 },
    tasks: [
      '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
      '2.1', '2.2', '2.3', '2.4',
      '3.1', '3.2', '3.3',
      '4.1', '4.2', '4.3'
    ]
  }
};

function printUsage() {
  console.log(
    'Usage:\n' +
    '  node tools/check-track-questions.js --track <aif|clf|soa|saa|dea|dva|aib|ans> [--style]\n' +
    '  node tools/check-track-questions.js <aif|clf|soa|saa|dea|dva|aib|ans> [--style]\n' +
    '  node tools/check-track-questions.js --file <path> --global <windowVar> \\\n' +
    '    --min-total <n> --min-domain <1:26,2:26,...> --tasks <1.1,1.2,...> [--min-task <n>] [--max-answer-diff <n>]'
  );
}

function parseDomainMins(str) {
  const out = {};
  str.split(',').forEach(pair => {
    const [d, m] = pair.split(':').map(s => s.trim());
    if (d && m !== undefined) {
      out[Number(d)] = Number(m);
    }
  });
  return out;
}

function parseArgs(argv) {
  let cfg = {
    label: '',
    file: '',
    global: '',
    minTotal: 100,
    minTask: 3,
    maxAnswerDiff: 2,
    domainMins: null,
    tasks: null,
    checkLetterRefs: true
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      printUsage();
      process.exit(0);
    } else if (arg === '--style') {
      cfg.style = true;
    } else if (arg === '--track' && argv[i + 1]) {
      const key = argv[++i].toLowerCase();
      if (!PRESETS[key]) {
        console.error(`FAIL: Unknown track preset "${key}". Available: ${Object.keys(PRESETS).join(', ')}`);
        process.exit(1);
      }
      cfg = Object.assign({}, cfg, PRESETS[key], { exam: key });
    } else if (!arg.startsWith('-') && PRESETS[arg.toLowerCase()]) {
      cfg = Object.assign({}, cfg, PRESETS[arg.toLowerCase()], { exam: arg.toLowerCase() });
    } else if (arg === '--file' && argv[i + 1]) {
      cfg.file = argv[++i];
    } else if (arg === '--global' && argv[i + 1]) {
      cfg.global = argv[++i];
    } else if (arg === '--label' && argv[i + 1]) {
      cfg.label = argv[++i];
    } else if (arg === '--min-total' && argv[i + 1]) {
      cfg.minTotal = Number(argv[++i]);
    } else if (arg === '--min-task' && argv[i + 1]) {
      cfg.minTask = Number(argv[++i]);
    } else if (arg === '--max-answer-diff' && argv[i + 1]) {
      cfg.maxAnswerDiff = Number(argv[++i]);
    } else if (arg === '--min-domain' && argv[i + 1]) {
      cfg.domainMins = parseDomainMins(argv[++i]);
    } else if (arg === '--tasks' && argv[i + 1]) {
      cfg.tasks = argv[++i].split(',').map(s => s.trim()).filter(Boolean);
    } else if (arg === '--allow-letter-refs') {
      cfg.checkLetterRefs = false;
    } else {
      console.error(`FAIL: Unknown or incomplete argument "${arg}"`);
      printUsage();
      process.exit(1);
    }
  }

  if (cfg.style && !cfg.exam) {
    console.error('FAIL: --style requires an exam preset (--track <key>).');
    process.exit(1);
  }
  if (!cfg.file || !cfg.global || !cfg.domainMins || !cfg.tasks) {
    console.error('FAIL: Missing required configuration (--track or --file, --global, --min-domain, --tasks).');
    printUsage();
    process.exit(1);
  }
  if (!cfg.label) {
    cfg.label = path.basename(cfg.file);
  }
  return cfg;
}

const cfg = parseArgs(process.argv.slice(2));
const questionsPath = path.resolve(__dirname, '..', cfg.file);
if (!fs.existsSync(questionsPath)) {
  console.error(`FAIL: File not found: ${questionsPath}`);
  process.exit(1);
}

const code = fs.readFileSync(questionsPath, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: cfg.file });

const questions = sandbox.window[cfg.global];
if (!Array.isArray(questions)) {
  console.error(`FAIL: window.${cfg.global} is not an array`);
  process.exit(1);
}

const errors = [];
const domainCounts = {};
Object.keys(cfg.domainMins).forEach(d => {
  domainCounts[d] = 0;
});
const taskCounts = Object.fromEntries(cfg.tasks.map(t => [t, 0]));
const answerCounts = [0, 0, 0, 0];
let singleCount = 0;
let multiCount = 0;
const seenIds = new Set();
const seenEn = new Set();
const seenIdText = new Set();

const LETTER_REF_RE = /\b(?:option|options|choice|choices|answer|opsi|pilihan|jawaban)\s+[A-E]\b|\([A-E]\)/i;

function isNonEmptyStr(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function checkNoLetterRef(tag, field, text) {
  if (!cfg.checkLetterRefs || typeof text !== 'string') return;
  const match = text.match(LETTER_REF_RE);
  if (match) {
    errors.push(`${tag} ${field} must not refer to options by letter (matched "${match[0]}")`);
  }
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

  if (!Object.prototype.hasOwnProperty.call(cfg.domainMins, item.domain)) {
    errors.push(`${tag} Invalid domain: ${item.domain}`);
  } else {
    domainCounts[item.domain]++;
  }

  if (!cfg.tasks.includes(item.task)) {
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
  if (item.select !== undefined && !isMulti) {
    errors.push(tag + ' select requires an answer array');
  }

  if (!Array.isArray(item.options) || item.options.length !== expectedOpts) {
    errors.push(`${tag} options must have exactly ${expectedOpts} entries`);
  } else {
    const optEnSet = new Set();
    item.options.forEach((opt, oi) => {
      if (!opt || !isNonEmptyStr(opt.en) || !isNonEmptyStr(opt.id)) {
        errors.push(`${tag} options[${oi}] must have non-empty en and id`);
      } else {
        const normOpt = opt.en.trim().toLowerCase();
        if (optEnSet.has(normOpt)) {
          errors.push(`${tag} Duplicate option text in options[${oi}]`);
        }
        optEnSet.add(normOpt);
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
  } else {
    checkNoLetterRef(tag, 'why.en', item.why.en);
    checkNoLetterRef(tag, 'why.id', item.why.id);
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
        } else {
          checkNoLetterRef(tag, `wrong[${wi}].en`, w.en);
          checkNoLetterRef(tag, `wrong[${wi}].id`, w.id);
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
  } else {
    checkNoLetterRef(tag, 'tip.en', item.tip.en);
    checkNoLetterRef(tag, 'tip.id', item.tip.id);
  }

  if (item.source !== undefined) {
    if (!isNonEmptyStr(item.source) || !/^https:\/\/\S+$/i.test(item.source.trim())) {
      errors.push(`${tag} optional source must be a valid https:// URL string`);
    }
  }
});

if (questions.length < cfg.minTotal) {
  errors.push(`Total questions (${questions.length}) is below minimum ${cfg.minTotal}`);
}

for (const [dom, min] of Object.entries(cfg.domainMins)) {
  if (domainCounts[dom] < min) {
    errors.push(`Domain ${dom} has ${domainCounts[dom]} questions (minimum ${min})`);
  }
}

for (const task of cfg.tasks) {
  if (taskCounts[task] < cfg.minTask) {
    errors.push(`Task ${task} has ${taskCounts[task]} questions (minimum ${cfg.minTask})`);
  }
}

const maxAns = Math.max(...answerCounts);
const minAns = Math.min(...answerCounts);
if (maxAns - minAns > cfg.maxAnswerDiff) {
  errors.push(`Answer index distribution (${answerCounts.join(', ')}) differs by ${maxAns - minAns} (maximum allowed difference is ${cfg.maxAnswerDiff})`);
}

console.log(`Total ${cfg.label} questions: ${questions.length} (single: ${singleCount}, multi: ${multiCount})`);
console.log('By domain:', Object.entries(domainCounts).map(([d, c]) => `D${d}=${c} (min ${cfg.domainMins[d]})`).join(', '));
console.log('By task:', cfg.tasks.map(t => `${t}=${taskCounts[t]}`).join(', '));
console.log('Single-answer index distribution (0..3):', answerCounts.join(', '));

if (cfg.style) {
  const style = checkStyle(questions, { exam: cfg.exam });
  style.infos.forEach(line => console.log(line));
  style.warnings.forEach(line => console.warn(line));
  errors.push(...style.errors);
} else {
  console.log(summarizeBank(questions).summary);
}

if (errors.length > 0) {
  console.error(`\nFAIL: ${errors.length} error(s) found:`);
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
}

console.log(`\nPASS: All ${cfg.label} question bank checks passed.`);
