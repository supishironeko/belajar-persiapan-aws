#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

const windowObj = {
  localStorage: new Map(),
  sessionStorage: new Map()
};
const ctx = vm.createContext({
  window: windowObj,
  console,
  URL,
  encodeURIComponent
});

// Load registry, beda-tipis, CLF track, and chatbot module
for (const file of ['tracks/registry.js', 'study-beda-tipis.js', 'tracks/clf-c02.js', 'study-chatbot.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx, { filename: file });
}

// Extract inline TRACK_AIF block from index.html
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const aifMatch = indexHtml.match(/<script>\s*\{\s*const D=\[[\s\S]*?window\.TRACK_AIF=\{[\s\S]*?\};\s*\}\s*<\/script>/);
assert.ok(aifMatch, 'Could not locate inline TRACK_AIF script in index.html');
const aifScript = aifMatch[0].replace(/^<script>|<\/script>$/g, '');
vm.runInContext(aifScript, ctx, { filename: 'index.html#TRACK_AIF' });

const reg = windowObj.TRACK_REGISTRY;
const bot = windowObj.StudyChatbot;
const bt = windowObj.STUDY_BEDA_TIPIS;

// 1. Verify Practitioner-only gating
for (const tr of reg.getAll()) {
  const expected = tr.key === 'aif' || tr.key === 'clf';
  assert.equal(reg.isChatbotEnabled(tr.key), expected, `Registry chatbot flag mismatch for ${tr.key}`);
  assert.equal(bot.isPractitionerTrack(tr), expected, `Chatbot practitioner check mismatch for ${tr.key}`);
}
assert.equal(bot.GUEST_DAILY_LIMIT, 5);
assert.equal(bot.GUEST_TOP_K, 3);
assert.equal(bot.USER_TOP_K, 5);

// 2. Verify AIF-C01 Knowledge Base & RAG Retrieval
const aifKb = bot.buildKnowledgeBase(reg.get('aif'), windowObj.TRACK_AIF, bt.aif);
assert.ok(aifKb.chunks.length >= 100, `Expected >=100 AIF RAG chunks, got ${aifKb.chunks.length}`);
assert.ok(!aifKb.chunks.some(c => /<[a-z]+[^>]*>/i.test(c.text)), 'AIF chunk text must not contain raw HTML tags');

const rAifRag = bot.retrieve(aifKb, 'Apa beda RAG, fine-tuning, dan continued pre-training di Bedrock?', { topK: 5 });
assert.equal(rAifRag.length, 5);
assert.ok(
  rAifRag.some(c => /3\.3|A28|fine-tuning|Knowledge Bases/i.test(c.title + ' ' + c.text)),
  'AIF RAG query should retrieve fine-tuning / RAG material'
);

const rAifGuard = bot.retrieve(aifKb, 'Kapan pakai Bedrock Guardrails vs IAM?', { topK: 5 });
assert.ok(
  rAifGuard.some(c => /Guardrails/i.test(c.title)),
  'Guardrails query should retrieve Bedrock Guardrails'
);

const rAifLifecycle = bot.retrieve(aifKb, 'Layanan AI apa yang sudah tutup untuk pelanggan baru atau dihentikan?', { topK: 5 });
assert.ok(
  rAifLifecycle.some(c => /STATUS SIKLUS HIDUP/i.test(c.text)),
  'Lifecycle query should retrieve services with lifecycle status warnings'
);

// Scope filter check (Bab 4 only)
const rAifBab4 = bot.retrieve(aifKb, 'bias fairness explainability', { topK: 5, scope: 'bab-4' });
assert.ok(rAifBab4.length > 0 && rAifBab4.every(c => c.bab === 4), 'bab-4 scope filter must only return Bab 4 chunks');

// Guest topK check
const rAifGuest = bot.retrieve(aifKb, 'Apa beda BLEU ROUGE BERTScore?', { topK: bot.GUEST_TOP_K });
assert.equal(rAifGuest.length, 3);
assert.ok(rAifGuest.some(c => /BERTScore|BLEU|ROUGE/i.test(c.text)));

// 3. Verify CLF-C02 Knowledge Base & RAG Retrieval
const clfKb = bot.buildKnowledgeBase(reg.get('clf'), windowObj.TRACK_CLF, bt.clf);
assert.ok(clfKb.chunks.length >= 100, `Expected >=100 CLF RAG chunks, got ${clfKb.chunks.length}`);

const rClfSrm = bot.retrieve(clfKb, 'Jelaskan Shared Responsibility Model AWS', { topK: 5 });
assert.ok(rClfSrm.some(c => /Shared Responsibility|tanggung jawab/i.test(c.title + ' ' + c.text)));

const rClfPricing = bot.retrieve(clfKb, 'beda Savings Plans vs Reserved Instances', { topK: 5 });
assert.ok(rClfPricing.some(c => /Savings Plans|Reserved/i.test(c.title + ' ' + c.text)));

const rClf7r = bot.retrieve(clfKb, 'Apa saja 7 Rs strategi migrasi?', { topK: 5 });
assert.ok(rClf7r.some(c => /7 Rs|Rehost|Refactor|migrasi/i.test(c.title + ' ' + c.text)));

// 4. Verify Grounded Prompt & Safe Markdown (Zero XSS)
const prompt = bot.buildSystemPrompt(aifKb, 'tanya', rAifRag, { loggedIn: true, name: 'Daffa' });
assert.ok(prompt.includes('AIF-C01') && prompt.includes('[1]') && prompt.includes('Daffa'));

const xssMd = bot.renderMarkdown('Halo **AWS** [1] `<script>alert(1)</script>` <img src=x onerror=alert(1)>');
assert.ok(!xssMd.includes('<script>') && !xssMd.includes('<img'), 'Markdown renderer must escape raw HTML');
assert.ok(xssMd.includes('<strong>AWS</strong>') && xssMd.includes('chat-cite-ref'));

// 5. Verify Custom endpoint normalization & response parser (JSON, SSE, NDJSON, Ollama, HTML diagnosis)
assert.equal(bot.resolveCustomEndpoint('http://localhost:11434').url, 'http://localhost:11434/v1/chat/completions');
assert.equal(bot.resolveCustomEndpoint('https://api.deepseek.com').url, 'https://api.deepseek.com/v1/chat/completions');
assert.equal(bot.resolveCustomEndpoint('https://api.deepseek.com/v1').url, 'https://api.deepseek.com/v1/chat/completions');
assert.equal(bot.resolveCustomEndpoint('https://api.deepseek.com/v1/').url, 'https://api.deepseek.com/v1/chat/completions');
assert.equal(bot.resolveCustomEndpoint('https://generativelanguage.googleapis.com/v1beta/openai').url, 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions');
assert.equal(bot.resolveCustomEndpoint('http://localhost:11434/api/chat').kind, 'ollama-chat');
assert.equal(bot.resolveCustomEndpoint('http://localhost:11434/api/generate').kind, 'ollama-generate');
assert.equal(bot.resolveCustomEndpoint('https://api.openai.com/v1/responses').kind, 'openai-responses');

const sseSample = 'data: {"choices":[{"delta":{"content":"Halo "}}]}\n\ndata: {"choices":[{"delta":{"content":"AWS"}}]}\n\ndata: [DONE]\n';
const sseParsed = bot.parseAiResponseText(sseSample, 'Custom', 'https://proxy/v1/chat/completions', 'text/event-stream');
assert.equal(sseParsed.ok, true);
assert.equal(sseParsed.text, 'Halo AWS');

const ndSample = '{"message":{"content":"OK"}}\n{"message":{"content":"!"}}';
const ndParsed = bot.parseAiResponseText(ndSample, 'Custom', 'http://localhost:11434/api/chat', 'application/x-ndjson');
assert.equal(ndParsed.ok, true);
assert.equal(ndParsed.text, 'OK!');

const htmlSample = '<!DOCTYPE html><html><body>404 page</body></html>';
const htmlParsed = bot.parseAiResponseText(htmlSample, 'Custom', 'https://example.com/v1/chat/completions', 'text/html');
assert.equal(htmlParsed.ok, false);
assert.ok(/HTML/i.test(htmlParsed.error) && htmlParsed.error.includes('https://example.com/v1/chat/completions'));

// 6. Verify no hardcoded API keys in study-chatbot.js
const src = fs.readFileSync(path.join(root, 'study-chatbot.js'), 'utf8');
assert.ok(!/AIza[0-9A-Za-z_-]{20,}/.test(src), 'No hardcoded Gemini API keys');
assert.ok(!/sk-[A-Za-z0-9_-]{20,}/.test(src), 'No hardcoded OpenAI/Anthropic/OpenRouter keys');
assert.ok(!/gsk_[A-Za-z0-9_-]{20,}/.test(src), 'No hardcoded Groq keys');

console.log(`PASS: Chatbot RAG checks (AIF=${aifKb.chunks.length} chunks, CLF=${clfKb.chunks.length} chunks, Practitioner-only gating, XSS safety, zero hardcoded keys).`);
