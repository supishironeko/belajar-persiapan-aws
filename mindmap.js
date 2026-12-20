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
            "Training vs inferencing",
            "Real-time, batch, async, serverless",
            "Data: labeled, tabular, time-series",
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
            "Lex, Rekognition, Textract, Kendra",
            "Personalize & Fraud Detector"
          ]
        },
        {
          code: "1.3",
          label: "Siklus hidup ML & MLOps",
          leaves: [
            "Data → EDA → Prep → Train → Monitor",
            "Managed API vs self-hosted",
            "MLOps: repeatable & drift monitoring",
            "SageMaker AI, Model Monitor, Glue",
            "Accuracy, Precision, Recall, F1, AUC",
            "ROI & cost per user"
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
            "Context engineering vs prompt",
            "Agentic AI, tools, memory, MCP",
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
            "SageMaker AI & JumpStart",
            "Amazon Nova, Q Business, Q Developer",
            "Amazon Quick & Kiro",
            "Strands Agents & Bedrock AgentCore",
            "On-demand vs Provisioned Throughput"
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
            "Temperature, top-p, max tokens",
            "Prompt caching (hemat latency/cost)",
            "RAG & Bedrock Knowledge Bases",
            "Vector DB: OpenSearch, Aurora pgvector",
            "Neptune (GraphRAG) & RDS PostgreSQL",
            "Bedrock Agents (multi-step + API)"
          ]
        },
        {
          code: "3.2",
          label: "Teknik prompt engineering",
          leaves: [
            "Instruction, context, negative prompt",
            "Zero-shot, one-shot, few-shot",
            "Chain-of-thought (step by step)",
            "Risiko: injection, jailbreak, poisoning",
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
            "Data curation & representativeness"
          ]
        },
        {
          code: "3.4",
          label: "Evaluasi performa FM",
          leaves: [
            "ROUGE (ringkasan) & BLEU (terjemahan)",
            "BERTScore (makna) & LLM-as-a-judge",
            "Bedrock Model Evaluation",
            "Human-in-the-loop & Amazon A2I",
            "Evaluasi RAG, agents & workflows",
            "CSAT, task completion, cost/interaction"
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
            "Fairness, inclusivity, robustness, veracity",
            "Bedrock Guardrails (PII, denied topics)",
            "Contextual grounding check",
            "SageMaker Clarify (deteksi bias)",
            "Sustainability (pilih model terkecil)",
            "Risiko hukum: IP infringement",
            "Bias vs variance (under/overfitting)"
          ]
        },
        {
          code: "4.2",
          label: "Transparan & explainable",
          leaves: [
            "Transparent model vs black box",
            "SageMaker Model Cards (dokumentasi)",
            "SageMaker Clarify (SHAP features)",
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
            "IAM least privilege & AWS KMS",
            "Amazon Macie (PII di S3)",
            "VPC, AWS PrivateLink, Secrets Manager",
            "AgentCore Identity & Policy",
            "Data lineage, Glue Catalog, Lake Formation"
          ]
        },
        {
          code: "5.2",
          label: "Governance & compliance",
          leaves: [
            "CloudTrail (API log) & CloudWatch",
            "AWS Config & Amazon Inspector",
            "AWS Artifact (SOC/ISO) & Audit Manager",
            "AWS Trusted Advisor & Well-Architected",
            "Data residency, retention & lifecycle",
            "GenAI Security Scoping Matrix (5 level)"
          ]
        }
      ]
    }
  ]
};
