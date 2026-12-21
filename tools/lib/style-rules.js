'use strict';

// Shared exam-style rules for AIF-C01 and CLF-C02 question banks.
// Source of truth: Section 6 of exam-question-style.md and official AWS exam guides.

const LIFECYCLE_REGEX = /\b20\d\d\b|\bformerly\b|\brenamed\b|\bend of support\b|\bmaintenance mode\b|\bshut down\b|\bclosed to new\b|\bsunset\b|\bdulu bernama\b/i;

const FORBIDDEN_OPTION_REGEX = /\b(all|none) of the above\b|\b(semua|tidak ada) (jawaban )?di atas\b/i;
const FORBIDDEN_STEM_EN_REGEX = /\b(NOT|EXCEPT)\b/;
const FORBIDDEN_STEM_ID_REGEX = /\b(BUKAN|KECUALI)\b/;

const NEW_ID_PREFIX_REGEX = /^(ag-|cg-|aq-m|cq-m)/;

// Generic >=6-letter English words that are not distinctive domain terms.
const LEAKAGE_STOPWORDS = new Set([
  'across', 'against', 'already', 'always', 'amazon', 'another', 'approach',
  'around', 'allows', 'application', 'applications', 'because', 'before',
  'between', 'business', 'called', 'company', 'current', 'customer', 'customers',
  'different', 'directly', 'during', 'enables', 'ensure', 'existing', 'following',
  'however', 'instead', 'making', 'models', 'multiple', 'needed', 'organization',
  'organizations', 'others', 'provide', 'provides', 'rather', 'require',
  'requires', 'requirements', 'service', 'services', 'should', 'solution',
  'specific', 'system', 'through', 'wanted', 'whether', 'within', 'without'
]);

// Official out-of-scope AWS services fetched from AWS Certification Exam Guides:
// - AIF-C01: https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-out-of-scope-services.html
// - CLF-C02: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-out-of-scope-services.html
const AIF_OUT_OF_SCOPE = [
  { name: 'AWS Clean Rooms', re: /\bAWS Clean Rooms\b/i },
  { name: 'Amazon CloudSearch', re: /\bAmazon CloudSearch\b|\bCloudSearch\b/i },
  { name: 'Amazon MSK', re: /\bManaged Streaming for Apache Kafka\b|\bAmazon MSK\b/i },
  { name: 'Amazon AppFlow', re: /\bAmazon AppFlow\b|\bAppFlow\b/i },
  { name: 'Amazon MQ', re: /\bAmazon MQ\b/i },
  { name: 'Amazon SWF', re: /\bSimple Workflow Service\b|\bAmazon SWF\b/i },
  { name: 'Amazon SES', re: /\bSimple Email Service\b|\bAmazon SES\b/i },
  { name: 'AWS Supply Chain', re: /\bAWS Supply Chain\b/i },
  { name: 'AWS Wickr', re: /\bAWS Wickr\b|\bWickr\b/i },
  { name: 'AWS Application Cost Profiler', re: /\bApplication Cost Profiler\b/i },
  { name: 'AWS Billing Conductor', re: /\bBilling Conductor\b/i },
  { name: 'AWS Elastic Beanstalk', re: /\bElastic Beanstalk\b/i },
  { name: 'EC2 Image Builder', re: /\bEC2 Image Builder\b/i },
  { name: 'Amazon Lightsail', re: /\bLightsail\b/i },
  { name: 'Red Hat OpenShift Service on AWS (ROSA)', re: /\bOpenShift Service on AWS\b|\bROSA\b/ },
  { name: 'AWS Managed Services (AMS)', re: /\bAWS Managed Services\b/i },
  { name: 'AWS re:Post Private', re: /\bre:Post Private\b/i },
  { name: 'AWS Support', re: /\bAWS Support\b/i },
  { name: 'Amazon Keyspaces', re: /\bAmazon Keyspaces\b|\bKeyspaces\b/i },
  { name: 'Amazon Timestream', re: /\bAmazon Timestream\b|\bTimestream\b/i },
  { name: 'AWS AppConfig', re: /\bAppConfig\b/i },
  { name: 'AWS Application Composer', re: /\bApplication Composer\b/i },
  { name: 'AWS CloudShell', re: /\bCloudShell\b/i },
  { name: 'AWS Fault Injection Service', re: /\bFault Injection Service\b/i },
  { name: 'AWS X-Ray', re: /\bAWS X-Ray\b|\bX-Ray\b/i },
  { name: 'Amazon AppStream 2.0', re: /\bAppStream\b/i },
  { name: 'Amazon WorkSpaces', re: /\bAmazon WorkSpaces\b|\bWorkSpaces\b/i },
  { name: 'AWS Amplify', re: /\bAWS Amplify\b|\bAmplify\b/i },
  { name: 'AWS Device Farm', re: /\bDevice Farm\b/i },
  { name: 'Amazon Location Service', re: /\bAmazon Location Service\b/i },
  { name: 'AWS IoT Core', re: /\bAWS IoT\b|\bFreeRTOS\b/i },
  { name: 'AWS HealthImaging', re: /\bHealthImaging\b/i },
  { name: 'AWS HealthOmics', re: /\bHealthOmics\b/i },
  { name: 'AWS Control Tower', re: /\bControl Tower\b/i },
  { name: 'AWS Health Dashboard', re: /\bAWS Health Dashboard\b/i },
  { name: 'AWS Launch Wizard', re: /\bLaunch Wizard\b/i },
  { name: 'AWS License Manager', re: /\bLicense Manager\b/i },
  { name: 'Amazon Managed Grafana', re: /\bManaged Grafana\b/i },
  { name: 'Amazon Managed Service for Prometheus', re: /\bManaged Service for Prometheus\b/i },
  { name: 'AWS Resilience Hub', re: /\bResilience Hub\b/i },
  { name: 'AWS Resource Explorer', re: /\bResource Explorer\b/i },
  { name: 'AWS Resource Groups', re: /\bResource Groups\b/i },
  { name: 'AWS Systems Manager Incident Manager', re: /\bIncident Manager\b/i },
  { name: 'AWS Service Catalog', re: /\bService Catalog\b/i },
  { name: 'Service Quotas', re: /\bService Quotas\b/i },
  { name: 'AWS Telco Network Builder', re: /\bTelco Network Builder\b/i },
  { name: 'AWS User Notifications', re: /\bAWS User Notifications\b/i },
  { name: 'AWS Elemental Media Services', re: /\bAWS Elemental\b|\bMediaConnect\b|\bMediaConvert\b|\bMediaLive\b|\bMediaPackage\b|\bMediaTailor\b/i },
  { name: 'Amazon Interactive Video Service (IVS)', re: /\bInteractive Video Service\b|\bAmazon IVS\b/i },
  { name: 'AWS Application Discovery Service', re: /\bApplication Discovery Service\b/i },
  { name: 'AWS Application Migration Service', re: /\bApplication Migration Service\b/i },
  { name: 'AWS Database Migration Service (DMS)', re: /\bDatabase Migration Service\b|\bAWS DMS\b/i },
  { name: 'AWS DataSync', re: /\bDataSync\b/i },
  { name: 'AWS Mainframe Modernization', re: /\bMainframe Modernization\b/i },
  { name: 'AWS Migration Hub', re: /\bMigration Hub\b/i },
  { name: 'AWS Transfer Family', re: /\bTransfer Family\b/i },
  { name: 'AWS Cloud Map', re: /\bCloud Map\b/i },
  { name: 'AWS Direct Connect', re: /\bDirect Connect\b/i },
  { name: 'AWS Global Accelerator', re: /\bGlobal Accelerator\b/i },
  { name: 'Amazon Route 53', re: /\bRoute 53\b/i },
  { name: 'Amazon VPC IPAM', re: /\bVPC IP Address Manager\b|\bVPC IPAM\b/i },
  { name: 'AWS Certificate Manager (ACM)', re: /\bCertificate Manager\b|\bACM\b/ },
  { name: 'AWS CloudHSM', re: /\bCloudHSM\b/i },
  { name: 'Amazon Cognito', re: /\bCognito\b/i },
  { name: 'Amazon Detective', re: /\bAmazon Detective\b/i },
  { name: 'AWS Directory Service', re: /\bDirectory Service\b/i },
  { name: 'AWS Firewall Manager', re: /\bFirewall Manager\b/i },
  { name: 'Amazon GuardDuty', re: /\bGuardDuty\b/i },
  { name: 'AWS Payment Cryptography', re: /\bPayment Cryptography\b/i },
  { name: 'AWS Private Certificate Authority', re: /\bPrivate Certificate Authority\b|\bPrivate CA\b/i },
  { name: 'AWS Resource Access Manager (RAM)', re: /\bResource Access Manager\b|\bAWS RAM\b/i },
  { name: 'AWS Security Hub', re: /\bSecurity Hub\b/i },
  { name: 'Amazon Security Lake', re: /\bSecurity Lake\b/i },
  { name: 'AWS Shield', re: /\bAWS Shield\b/i },
  { name: 'AWS Signer', re: /\bAWS Signer\b/i },
  { name: 'Amazon Verified Permissions', re: /\bVerified Permissions\b/i },
  { name: 'AWS WAF', re: /\bAWS WAF\b|\bWAF\b/ },
  { name: 'AWS Backup', re: /\bAWS Backup\b/i },
  { name: 'AWS Elastic Disaster Recovery', re: /\bElastic Disaster Recovery\b/i }
];

const CLF_OUT_OF_SCOPE = [
  { name: 'Amazon AppFlow', re: /\bAmazon AppFlow\b|\bAppFlow\b/i },
  { name: 'AWS Clean Rooms', re: /\bAWS Clean Rooms\b/i },
  { name: 'AWS Data Exchange', re: /\bAWS Data Exchange\b/i },
  { name: 'Amazon DataZone', re: /\bDataZone\b/i },
  { name: 'Amazon MSK', re: /\bManaged Streaming for Apache Kafka\b|\bAmazon MSK\b/i },
  { name: 'AWS AppFabric', re: /\bAppFabric\b/i },
  { name: 'Amazon Simple Workflow Service', re: /\bSimple Workflow Service\b|\bAmazon SWF\b/i },
  { name: 'AWS Copilot', re: /\bAWS Copilot\b/i },
  { name: 'AWS Wavelength', re: /\bWavelength\b/i },
  { name: 'AWS Application Cost Profiler', re: /\bApplication Cost Profiler\b/i },
  { name: 'Amazon DevPay', re: /\bDevPay\b/i },
  { name: 'AWS Activate', re: /\bAWS Activate\b/i },
  { name: 'AWS IQ', re: /\bAWS IQ\b/i },
  { name: 'AWS Managed Services (AMS)', re: /\bAmazon Managed Services\b|\bAWS Managed Services\b/i },
  { name: 'AWS Billing Conductor', re: /\bBilling Conductor\b/i },
  { name: 'Amazon Keyspaces', re: /\bKeyspaces\b/i },
  { name: 'Amazon MemoryDB', re: /\bMemoryDB\b/i },
  { name: 'AWS AppConfig', re: /\bAppConfig\b/i },
  { name: 'AWS Application Composer', re: /\bApplication Composer\b/i },
  { name: 'AWS CodeArtifact', re: /\bCodeArtifact\b/i },
  { name: 'AWS CodeDeploy', re: /\bCodeDeploy\b/i },
  { name: 'Amazon CodeGuru', re: /\bCodeGuru\b/i },
  { name: 'AWS CloudShell', re: /\bCloudShell\b/i },
  { name: 'AWS Device Farm', re: /\bDevice Farm\b/i },
  { name: 'Amazon GameLift', re: /\bGameLift\b/i },
  { name: 'AWS IoT Device Defender', re: /\bIoT Device Defender\b/i },
  { name: 'AWS IoT Greengrass', re: /\bIoT Greengrass\b|\bGreengrass\b/i },
  { name: 'Amazon Fraud Detector', re: /\bFraud Detector\b/i },
  { name: 'Amazon Personalize', re: /\bAmazon Personalize\b/i },
  { name: 'AWS Chatbot', re: /\bAWS Chatbot\b/i },
  { name: 'Amazon Data Lifecycle Manager', re: /\bData Lifecycle Manager\b/i },
  { name: 'AWS Launch Wizard', re: /\bLaunch Wizard\b/i },
  { name: 'AWS Elemental Media Services', re: /\bAWS Elemental\b|\bMediaConnect\b|\bMediaConvert\b|\bMediaLive\b|\bMediaPackage\b|\bMediaTailor\b/i },
  { name: 'Amazon Interactive Video Service (IVS)', re: /\bInteractive Video Service\b|\bAmazon IVS\b/i },
  { name: 'AWS Migration Hub Refactor Spaces', re: /\bRefactor Spaces\b/i },
  { name: 'AWS Transfer Family', re: /\bTransfer Family\b/i },
  { name: 'AWS Cloud Map', re: /\bCloud Map\b/i },
  { name: 'AWS Network Access Analyzer', re: /\bNetwork Access Analyzer\b/i },
  { name: 'AWS Ground Station', re: /\bGround Station\b/i },
  { name: 'Amazon VPC Lattice', re: /\bVPC Lattice\b/i },
  { name: 'Amazon Cloud Directory', re: /\bCloud Directory\b/i },
  { name: 'AWS Network Firewall', re: /\bNetwork Firewall\b/i },
  { name: 'Amazon FSx for Lustre', re: /\bFSx for Lustre\b/i }
];

const EXAM_CONFIGS = {
  aif: {
    domainWeights: { 1: 20, 2: 24, 3: 28, 4: 14, 5: 14 },
    outOfScope: AIF_OUT_OF_SCOPE
  },
  clf: {
    domainWeights: { 1: 24, 2: 30, 3: 34, 4: 12 },
    outOfScope: CLF_OUT_OF_SCOPE
  }
};

function countWords(text) {
  if (typeof text !== 'string') return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function distinctiveWords(text) {
  if (typeof text !== 'string') return new Set();
  const matches = text.toLowerCase().match(/[a-z]{6,}/g) || [];
  return new Set(matches.filter(w => !LEAKAGE_STOPWORDS.has(w)));
}

function isAbbreviationParenthetical(optionText, matchIndex, inner) {
  const trimmed = inner.trim();
  if (!trimmed) return false;

  // Case 1: Full phrase followed by abbreviation, e.g. "AWS Key Management Service (AWS KMS)",
  // "Retrieval-Augmented Generation (RAG)", "Area Under the ROC Curve (AUC-ROC)".
  if (/^(?:(?:AWS|Amazon)\s+)?[A-Z0-9][A-Z0-9a-z-]{1,10}$/.test(trimmed)) {
    const abbrToken = trimmed.replace(/^(?:AWS|Amazon)\s+/, '');
    const upperCount = (abbrToken.match(/[A-Z]/g) || []).length;
    if (upperCount >= 2) return true;
  }

  // Case 2: Abbreviation immediately before parens, e.g. "RAG (Retrieval-Augmented Generation)".
  const before = optionText.slice(0, matchIndex).trim();
  const prevWordMatch = before.match(/([A-Za-z0-9-]+)$/);
  if (prevWordMatch) {
    const prevWord = prevWordMatch[1];
    const upperLetters = (prevWord.match(/[A-Z]/g) || []).length;
    if (upperLetters >= 2 && prevWord.length <= 8) {
      const innerWords = trimmed.split(/[\s-]+/).filter(Boolean);
      if (innerWords.length >= 2 && innerWords.length <= prevWord.length + 2) {
        const initials = innerWords.map(w => w[0].toUpperCase()).join('');
        const target = prevWord.replace(/[^A-Za-z]/g, '').toUpperCase();
        // Check if most letters of the abbreviation appear in order in the expansion initials.
        let ti = 0;
        for (let i = 0; i < initials.length && ti < target.length; i++) {
          if (initials[i] === target[ti]) ti++;
        }
        if (ti >= Math.max(2, target.length - 1)) return true;
      }
    }
  }

  return false;
}

function isNonEmptyStr(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function checkStyle(questions, options = {}) {
  const examKey = options.exam || 'aif';
  const cfg = EXAM_CONFIGS[examKey];
  if (!cfg) {
    throw new Error(`Unknown exam config: ${examKey}`);
  }

  const styleErrorLevel = options.styleErrors === 'warn' ? 'WARN' : 'ERROR';
  const requiredSourceIds = new Set(options.requiredSourceIds || []);
  const allowlist = options.allowlist || {};

  const errors = [];
  const warnings = [];
  const infos = [];

  function isAllowlisted(rule, id) {
    return Boolean(allowlist[rule] && Object.prototype.hasOwnProperty.call(allowlist[rule], id));
  }

  function pushFinding(level, rule, id, msg) {
    if (isAllowlisted(rule, id)) return;
    const prefix = id ? `[${id}] ` : '';
    const line = `[${level}] ${prefix}(${rule}) ${msg}`;
    if (level === 'ERROR') {
      errors.push(line);
    } else {
      warnings.push(line);
    }
  }

  function pushStyleError(rule, id, msg) {
    pushFinding(styleErrorLevel, rule, id, msg);
  }

  function pushWarn(rule, id, msg) {
    pushFinding('WARN', rule, id, msg);
  }

  const domainCounts = {};
  for (const dom of Object.keys(cfg.domainWeights)) {
    domainCounts[dom] = 0;
  }

  const singleAnswerCounts = [0, 0, 0, 0];
  let singleTotal = 0;
  let longestCorrectCount = 0;
  let leakageCount = 0;
  let totalStemWords = 0;

  questions.forEach((item) => {
    if (!item || typeof item !== 'object') return;
    const id = item.id || '(no-id)';

    if (Object.prototype.hasOwnProperty.call(domainCounts, item.domain)) {
      domainCounts[item.domain]++;
    }

    const qEn = item.q && typeof item.q.en === 'string' ? item.q.en : '';
    const qId = item.q && typeof item.q.id === 'string' ? item.q.id : '';
    const opts = Array.isArray(item.options) ? item.options : [];
    const isMulti = Array.isArray(item.answer) || item.select !== undefined;

    // 1. Lifecycle regex in q.en / q.id / options (ERROR)
    const lifecycleHits = [];
    const mEn = qEn.match(LIFECYCLE_REGEX);
    if (mEn) lifecycleHits.push(`q.en ("${mEn[0]}")`);
    const mId = qId.match(LIFECYCLE_REGEX);
    if (mId) lifecycleHits.push(`q.id ("${mId[0]}")`);
    opts.forEach((opt, oi) => {
      if (!opt) return;
      const omEn = typeof opt.en === 'string' && opt.en.match(LIFECYCLE_REGEX);
      if (omEn) lifecycleHits.push(`options[${oi}].en ("${omEn[0]}")`);
      const omId = typeof opt.id === 'string' && opt.id.match(LIFECYCLE_REGEX);
      if (omId) lifecycleHits.push(`options[${oi}].id ("${omId[0]}")`);
    });
    if (lifecycleHits.length > 0) {
      pushStyleError('lifecycle', id, `Lifecycle or date text in ${lifecycleHits.join(', ')}`);
    }

    // 2. Stem > 50 words (en) (WARN)
    const stemWords = countWords(qEn);
    totalStemWords += stemWords;
    if (stemWords > 50) {
      pushWarn('stem-length', id, `Stem has ${stemWords} words (max 50)`);
    }

    // 3. Any option > 15 words (en) (WARN)
    opts.forEach((opt, oi) => {
      if (!opt || typeof opt.en !== 'string') return;
      const wCount = countWords(opt.en);
      if (wCount > 15) {
        pushWarn('option-length', id, `options[${oi}].en has ${wCount} words (max 15)`);
      }
    });

    // 6. "all/none of the above" / NOT / EXCEPT in stem (ERROR)
    if (FORBIDDEN_STEM_EN_REGEX.test(qEn)) {
      pushStyleError('forbidden-stem', id, 'Stem q.en contains all-caps NOT or EXCEPT');
    }
    if (FORBIDDEN_STEM_ID_REGEX.test(qId)) {
      pushStyleError('forbidden-stem', id, 'Stem q.id contains all-caps BUKAN or KECUALI');
    }
    opts.forEach((opt, oi) => {
      if (!opt) return;
      if (typeof opt.en === 'string' && FORBIDDEN_OPTION_REGEX.test(opt.en)) {
        pushStyleError('forbidden-option', id, `options[${oi}].en uses all/none of the above`);
      }
      if (typeof opt.id === 'string' && FORBIDDEN_OPTION_REGEX.test(opt.id)) {
        pushStyleError('forbidden-option', id, `options[${oi}].id uses all/none of the above`);
      }
    });

    // 7. Parenthetical in an option that is not an abbreviation expansion (WARN)
    opts.forEach((opt, oi) => {
      if (!opt || typeof opt.en !== 'string') return;
      const re = /\(([^)]+)\)/g;
      let match;
      while ((match = re.exec(opt.en)) !== null) {
        if (!isAbbreviationParenthetical(opt.en, match.index, match[1])) {
          pushWarn('option-parenthetical', id, `options[${oi}].en has non-abbreviation parenthetical "(${match[1]})"`);
        }
      }
    });

    // Determine answer index set
    const answerIndices = isMulti
      ? (Array.isArray(item.answer) ? item.answer.filter(Number.isInteger) : [])
      : (Number.isInteger(item.answer) ? [item.answer] : []);
    const answerSet = new Set(answerIndices);

    // 4. Correct option length > 1.3x longest distractor (single) / avg > 1.3x avg (MR) (WARN)
    if (!isMulti && answerIndices.length === 1 && opts.length >= 2) {
      singleTotal++;
      const ansIdx = answerIndices[0];
      if (ansIdx >= 0 && ansIdx <= 3) singleAnswerCounts[ansIdx]++;
      if (opts[ansIdx] && typeof opts[ansIdx].en === 'string') {
        const cLen = opts[ansIdx].en.trim().length;
        const dLens = opts
          .filter((_, oi) => oi !== ansIdx)
          .map(o => (o && typeof o.en === 'string' ? o.en.trim().length : 0));
        const maxDLen = Math.max(...dLens);
        if (cLen > maxDLen) longestCorrectCount++;
        if (maxDLen > 0 && cLen > 1.3 * maxDLen) {
          pushWarn(
            'correct-length-ratio',
            id,
            `Correct option (${cLen} chars) is ${(cLen / maxDLen).toFixed(2)}x longest distractor (${maxDLen} chars; limit 1.30x)`
          );
        }
      }
    } else if (isMulti && answerIndices.length > 0 && opts.length > answerIndices.length) {
      const cLens = answerIndices
        .map(ai => (opts[ai] && typeof opts[ai].en === 'string' ? opts[ai].en.trim().length : 0));
      const dLens = opts
        .filter((_, oi) => !answerSet.has(oi))
        .map(o => (o && typeof o.en === 'string' ? o.en.trim().length : 0));
      const avgC = cLens.reduce((a, b) => a + b, 0) / cLens.length;
      const avgD = dLens.reduce((a, b) => a + b, 0) / dLens.length;
      if (avgD > 0 && avgC > 1.3 * avgD) {
        pushWarn(
          'correct-length-ratio',
          id,
          `MR avg correct length (${avgC.toFixed(1)} chars) is ${(avgC / avgD).toFixed(2)}x avg distractor (${avgD.toFixed(1)} chars; limit 1.30x)`
        );
      }
    }

    // 5. Keyword leakage (distinctive >=6-letter word of correct option in stem and in no distractor) (WARN)
    if (answerIndices.length > 0 && opts.length > answerIndices.length) {
      const stemWordsSet = distinctiveWords(qEn);
      const correctWordsSet = new Set();
      answerIndices.forEach(ai => {
        if (opts[ai] && typeof opts[ai].en === 'string') {
          for (const w of distinctiveWords(opts[ai].en)) correctWordsSet.add(w);
        }
      });
      const distractorWordsSet = new Set();
      opts.forEach((opt, oi) => {
        if (!answerSet.has(oi) && opt && typeof opt.en === 'string') {
          for (const w of distinctiveWords(opt.en)) distractorWordsSet.add(w);
        }
      });
      const leaked = [...correctWordsSet].filter(w => stemWordsSet.has(w) && !distractorWordsSet.has(w));
      if (leaked.length > 0) {
        if (!isAllowlisted('keyword-leakage', id)) {
          leakageCount++;
        }
        pushWarn('keyword-leakage', id, `Stem echoes distinctive word(s) only in correct option: ${leaked.join(', ')}`);
      }
    }

    // 8. Correct answer names a service on that exam's official out-of-scope list (ERROR)
    answerIndices.forEach(ai => {
      const opt = opts[ai];
      if (!opt) return;
      const combined = `${opt.en || ''} ${opt.id || ''}`;
      for (const svc of cfg.outOfScope) {
        if (svc.re.test(combined)) {
          pushStyleError('out-of-scope-answer', id, `Correct option [${ai}] names out-of-scope service: ${svc.name}`);
        }
      }
    });

    // 9. New or rewritten id without source (ERROR)
    if (NEW_ID_PREFIX_REGEX.test(id) || requiredSourceIds.has(id)) {
      if (!isNonEmptyStr(item.source) || !/^https:\/\/\S+$/i.test(item.source.trim())) {
        pushStyleError('missing-source', id, 'New or rewritten item must include a valid https:// source URL');
      }
    }

    // 10. MR shape (ERROR)
    if (isMulti) {
      if (!Array.isArray(item.answer) || !Number.isInteger(item.select) || item.select < 2 || item.answer.length !== item.select) {
        pushStyleError('mr-shape', id, 'MR item must have answer array matching integer select >= 2');
      }
      if (opts.length < 5) {
        pushStyleError('mr-shape', id, `MR item must have at least 5 options (found ${opts.length})`);
      }
      if (Array.isArray(item.wrong) && item.wrong.length === opts.length) {
        item.wrong.forEach((w, wi) => {
          const isEmpty = w && w.en === '' && w.id === '';
          if (answerSet.has(wi) && !isEmpty) {
            pushStyleError('mr-shape', id, `MR wrong[${wi}] (answer index) must be empty`);
          } else if (!answerSet.has(wi) && (!w || !isNonEmptyStr(w.en) || !isNonEmptyStr(w.id))) {
            pushStyleError('mr-shape', id, `MR wrong[${wi}] (distractor index) must be non-empty`);
          }
        });
      }
      if (item.select === 2) {
        if (!/\(Select TWO\.\)\s*$/.test(qEn.trim())) {
          pushStyleError('mr-shape', id, 'MR q.en must end with "(Select TWO.)"');
        }
        if (!/\(Pilih DUA\.\)\s*$/.test(qId.trim())) {
          pushStyleError('mr-shape', id, 'MR q.id must end with "(Pilih DUA.)"');
        }
      }
    }
  });

  // 11. Domain share vs guide weight off by > 3 pts (WARN)
  const totalQuestions = questions.length;
  if (totalQuestions > 0) {
    for (const [dom, targetPct] of Object.entries(cfg.domainWeights)) {
      const actualPct = (domainCounts[dom] / totalQuestions) * 100;
      const diff = actualPct - targetPct;
      if (Math.abs(diff) > 3) {
        pushWarn(
          'domain-weight',
          null,
          `Domain ${dom} share is ${actualPct.toFixed(1)}% vs guide weight ${targetPct}% (diff ${diff >= 0 ? '+' : ''}${diff.toFixed(1)} pts > 3)`
        );
      }
    }
  }

  // 12. Answer-position imbalance > 3 per letter (single-answer) (WARN)
  if (singleTotal > 0) {
    const maxA = Math.max(...singleAnswerCounts);
    const minA = Math.min(...singleAnswerCounts);
    if (maxA - minA > 3) {
      pushWarn(
        'answer-balance',
        null,
        `Single-answer position counts (${singleAnswerCounts.join(', ')}) differ by ${maxA - minA} (> 3)`
      );
    }
  }

  // 13. INFO summary
  const longestPct = singleTotal > 0 ? (longestCorrectCount / singleTotal) * 100 : 0;
  const leakagePct = totalQuestions > 0 ? (leakageCount / totalQuestions) * 100 : 0;
  const avgStemWords = totalQuestions > 0 ? totalStemWords / totalQuestions : 0;

  infos.push(
    `[INFO] Style summary (${examKey.toUpperCase()}): ` +
    `longest-correct=${longestPct.toFixed(1)}% (${longestCorrectCount}/${singleTotal} single), ` +
    `leakage=${leakagePct.toFixed(1)}% (${leakageCount}/${totalQuestions}), ` +
    `avg-stem-words=${avgStemWords.toFixed(1)}, ` +
    `style-errors=${errors.length}, style-warnings=${warnings.length}`
  );

  return {
    errors,
    warnings,
    infos,
    stats: {
      totalQuestions,
      singleTotal,
      longestCorrectCount,
      longestPct,
      leakageCount,
      leakagePct,
      avgStemWords,
      domainCounts,
      singleAnswerCounts
    }
  };
}

module.exports = {
  EXAM_CONFIGS,
  LIFECYCLE_REGEX,
  checkStyle
};
