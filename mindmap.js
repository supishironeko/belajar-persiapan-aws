/* Complete AIF-C01 Exam Mind Map Data */
window.MINDMAP = {
  root: {
    code: "AIF-C01",
    label: "AWS Certified AI Practitioner"
  },
  flow: [
    { id: "d1", code: "D1", label: "Fondasi AI & ML" },
    { id: "d2", code: "D2", label: "Dasar GenAI" },
    { id: "d3", code: "D3", label: "Aplikasi FM" },
    { id: "d4", code: "D4", label: "Responsible AI" },
    { id: "d5", code: "D5", label: "Keamanan & Tata Kelola" }
  ],
  loopNote: "↺ Hasil monitoring & audit D5 kembali ke re-training D1",
  domains: [
    {
      id: "d1",
      code: "D1",
      label: "Fondasi AI & ML",
      en: "Fundamentals of AI and ML",
      tasks: [
        {
          code: "1.1",
          label: "Konsep & istilah dasar AI",
          leaves: [
            "AI ⊃ ML ⊃ DL ⊃ GenAI ⊃ Agentic",
            "Algorithm vs model, training vs inferencing",
            "Real-time, batch transform, async, serverless",
            "Data: labeled, tabular, time-series, image, text",
            "Supervised, unsupervised, RL",
            "Overfitting vs underfitting"
          ]
        },
        {
          code: "1.2",
          label: "Use case AI yang tepat",
          leaves: [
            "Kapan AI tidak cocok (aturan pasti)",
            "Regression, classification, clustering",
            "Traditional ML vs Foundation Model",
            "Transcribe, Polly, Translate, Comprehend",
            "Lex, Rekognition, Textract, Personalize",
            "Kendra & Fraud Detector (pelanggan lama)"
          ]
        },
        {
          code: "1.3",
          label: "Siklus hidup ML & MLOps",
          leaves: [
            "Data → EDA → Prep → Train → Monitor",
            "Ground Truth (lama), Canvas (Data Wrangler), Autopilot",
            "Feature Store, Pipelines, Model Registry, AWS Lambda",
            "Experiments, Model Dashboard, AWS Transform",
            "Debugger, Model Monitor & Role Manager (pelanggan lama)",
            "Managed API vs self-hosted, JumpStart",
            "Confusion matrix, Accuracy, Precision, Recall, F1, AUC-ROC",
            "Regresi: RMSE & MAE · Bisnis: ROI, cost/user, CSAT"
          ]
        }
      ]
    },
    {
      id: "d2",
      code: "D2",
      label: "Dasar GenAI",
      en: "Fundamentals of GenAI",
      tasks: [
        {
          code: "2.1",
          label: "Konsep dasar GenAI",
          leaves: [
            "Tokens & token-based pricing",
            "Chunking, embeddings, vector similarity",
            "Transformer LLM, multimodal, diffusion",
            "Use case: teks, gambar, video, audio, kode",
            "Context engineering vs prompt",
            "Agentic AI, multi-agent, memory, tools, MCP",
            "FM lifecycle & feedback loop"
          ]
        },
        {
          code: "2.2",
          label: "Kemampuan & batasan GenAI",
          leaves: [
            "Adaptability & content generation",
            "Hallucination & nondeterminism",
            "Low interpretability (black box)",
            "Pilih model: cost, latency, compliance",
            "Metrik: ROI, conversion, ARPU, CLV"
          ]
        },
        {
          code: "2.3",
          label: "Infrastruktur AWS GenAI",
          leaves: [
            "Amazon Bedrock (serverless API)",
            "Amazon SageMaker AI & JumpStart",
            "Amazon Nova, AWS PartyRock, AWS Transform",
            "AWS Quick (Amazon Quick) & Kiro (IDE baru)",
            "Q Business (pelanggan lama) & Q Developer IDE (akhir 30 Apr 2027)",
            "Strands Agents & Bedrock AgentCore",
            "Pricing: On-demand, Batch (diskon), Provisioned Throughput",
            "Cross-Region inference (cek tujuan Region profil)"
          ]
        }
      ]
    },
    {
      id: "d3",
      code: "D3",
      label: "Aplikasi Foundation Model",
      en: "Applications of Foundation Models",
      tasks: [
        {
          code: "3.1",
          label: "Desain aplikasi FM",
          leaves: [
            "Temperature, top-p, top-k, max tokens, stop sequences",
            "Prompt caching (hemat latency/cost)",
            "RAG & Bedrock Knowledge Bases",
            "Vector DB: OpenSearch/Serverless, Aurora & RDS pgvector",
            "Neptune Analytics (GraphRAG), DocumentDB, MemoryDB",
            "Bedrock AgentCore, AWS Lambda, Flows & Data Automation",
            "Bedrock Agents Classic (pelanggan lama sejak 30 Jul 2026)"
          ]
        },
        {
          code: "3.2",
          label: "Teknik prompt engineering",
          leaves: [
            "Instruction, context, negative prompt",
            "Zero-shot, one-shot, few-shot, prompt templates",
            "Chain-of-thought & context engineering",
            "Risiko: injection, hijacking, jailbreak, leaking, poisoning",
            "Bedrock Prompt Management (versioning)"
          ]
        },
        {
          code: "3.3",
          label: "Training & fine-tuning FM",
          leaves: [
            "Tangga biaya: Prompt → RAG → Fine-tune",
            "Fine-tuning & instruction tuning (labeled)",
            "Continued pre-training (unlabeled domain)",
            "Distillation (teacher → student kecil)",
            "RLHF (human preference alignment)",
            "Data curation, representativeness & Provisioned Throughput"
          ]
        },
        {
          code: "3.4",
          label: "Evaluasi performa FM",
          leaves: [
            "ROUGE (ringkasan) & BLEU (terjemahan)",
            "BERTScore (makna), Perplexity & LLM-as-a-judge",
            "Bedrock Model Evaluation",
            "Human-in-the-loop & Amazon A2I (pelanggan lama)",,
            "Evaluasi RAG, agents & workflows",
            "CSAT, conversion, task completion, cost/interaction"
          ]
        }
      ]
    },
    {
      id: "d4",
      code: "D4",
      label: "Responsible AI",
      en: "Guidelines for Responsible AI",
      tasks: [
        {
          code: "4.1",
          label: "AI yang bertanggung jawab",
          leaves: [
            "Fairness, inclusivity, robustness, safety, veracity",
            "Bedrock Guardrails (toxicity, PII, denied topics)",
            "Contextual grounding check (hallucination)",
            "SageMaker Clarify (pelanggan lama) & subgroup analysis",,
            "Sustainability (pilih model terkecil)",
            "Risiko hukum: IP / copyright infringement",
            "Bias vs variance (under/overfitting)"
          ]
        },
        {
          code: "4.2",
          label: "Transparan & explainable",
          leaves: [
            "Interpretability vs Explainability (transparent vs black box)",
            "SageMaker Model Cards & Model Dashboard",
            "SageMaker Clarify (SHAP, pelanggan lama)",,
            "Trade-off interpretability vs performa",
            "Human-centered design & user feedback"
          ]
        }
      ]
    },
    {
      id: "d5",
      code: "D5",
      label: "Keamanan & Tata Kelola",
      en: "Security, Compliance & Governance",
      tasks: [
        {
          code: "5.1",
          label: "Mengamankan sistem AI",
          leaves: [
            "Shared Responsibility Model",
            "IAM least privilege, Role Manager (lama) & AWS KMS",,
            "Amazon Macie (PII di S3)",
            "VPC, AWS PrivateLink / VPC endpoints, Secrets Manager",
            "AgentCore Identity & Policy",
            "OWASP Top 10 for LLMs (injection, leakage, agency)",
            "Data lineage, Glue Catalog, Lake Formation"
          ]
        },
        {
          code: "5.2",
          label: "Governance & compliance",
          leaves: [
            "CloudTrail (API log), Bedrock invocation logs & CloudWatch",
            "AWS Config & Amazon Inspector",
            "AWS Artifact (SOC/ISO) & Audit Manager (pelanggan lama)",
            "AWS Trusted Advisor (6 kategori) & Well-Architected",
            "Data residency, retention & S3 Object Lock (compliance)",
            "GenAI Security Scoping Matrix (5 level)"
          ]
        }
      ]
    }
  ]
};
