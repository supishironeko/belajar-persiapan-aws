#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const saved = new Map();
const window = {
  localStorage: {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value)
  }
};
for (const file of ['tracks/registry.js', 'study-storage.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), { window }, { filename: file });
}

// Legacy quizzes saved per-domain scores and language, never per-question answers.
const legacy = {
  aif: 'aif_c01', clf: 'clf_c02', saa: 'saa_c03', dva: 'dva_c02',
  soa: 'soa_c03', dea: 'dea_c01', aib: 'aib_c01', ans: 'ans_c01'
};
const storage = window.StudyStorage;
for (const [key, prefix] of Object.entries(legacy)) {
  const track = window.TRACK_REGISTRY.get(key);
  const { sim, code, studyKey } = track;
  assert.equal(Object.values(sim.quotas).reduce((a, b) => a + b), sim.scored);
  assert.equal(sim.scored + sim.unscored, sim.total);
  const scores = JSON.stringify({ 1: { correct: 4, total: 5, pct: 80 } });
  saved.set(prefix + '_scores', scores);
  saved.set(prefix + '_lang', 'id');
  const active = { itemIds: ['q1'], answers: [0], startedAt: Date.now() };
  saved.set(studyKey, JSON.stringify({ simulasi: { active } }));
  const restored = storage.load(studyKey, code).simulasi.active;
  assert.equal(restored.deadline, active.startedAt + sim.minutes * 60000);
  active.deadline = active.startedAt + 600000;
  saved.set(studyKey, JSON.stringify({ simulasi: { active } }));
  storage.recordAttempt(studyKey, code, 'q2', '1.1', true, false, 'quiz');
  const bundle = storage.exportBundle(track, code);
  assert.equal(bundle.study.simulasi.active.deadline, active.deadline);
  assert.equal(bundle.study.simulasi.active.answers[0], 0);
  assert.equal(bundle.study.attempts.q2.count, 1);
  assert.equal(JSON.stringify(bundle.scores), scores);
  assert.equal(bundle.lang, 'id');
  assert.equal(saved.get(prefix + '_scores'), scores);
}
console.log('PASS: Study storage and simulation settings for all eight tracks.');
