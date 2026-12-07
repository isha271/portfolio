import { CERTIFICATION, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, RESEARCH_PAPERS } from '../data/portfolioData';

interface KnowledgeEntry {
  keywords: string[];
  weight: number;
  answer: string;
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['best', 'top', 'favorite', 'favourite', 'standout', 'flagship', 'strongest', 'highlight'],
    weight: 2,
    answer:
      'Her flagship systems are AegisTrace (Zero-Trust Enterprise RAG control plane with HMAC-SHA256 PII/PHI vault and SHA-256 hash-chained audit ledger, live at aegistrace-three.vercel.app), DocumentPro (6-agent self-healing RAG hitting 0.924 F1, 1.4% hallucination rate, and 42 ms latency, live at documentpro-eight.vercel.app), and SugarSync (dual-wavelength NIR/PPG glucose hardware + XGBoost reaching R² = 0.868).',
  },
  {
    keywords: ['aegistrace', 'aegis', 'zero-trust', 'pii', 'phi', 'vault', 'audit', 'ledger', 'injection', 'bm25', 'rrf'],
    weight: 3,
    answer:
      'AegisTrace (github.com/isha271/aegistrace · demo: aegistrace-three.vercel.app) is a zero-trust, cryptographically verifiable enterprise RAG control plane. It uses deterministic HMAC-SHA256 PII/PHI tokenization, a multi-signal prompt-injection guard, BM25Okapi + L2 TF-IDF RRF (k=60) retrieval, claim-level [chunk_id] verification, a 3-tier semantic cache router, and a SHA-256 hash-chained audit ledger.',
  },
  {
    keywords: ['documentpro', 'docpro', 'self-healing', 'multi-agent', 'hallucination', 'compliance', 'gdpr', 'hipaa', 'soc2', 'nextjs'],
    weight: 3,
    answer:
      'DocumentPro (github.com/isha271/DocumentPro · demo: documentpro-eight.vercel.app) is a 6-agent self-healing RAG platform (FastAPI + Celery/Redis + WebSockets + Next.js 15). It achieves 0.924 F1 (0.931 Precision, 0.917 Recall), reduces hallucinations to 1.4% (95.8% detection), and delivers 42 ms average retrieval latency across GDPR, SOC 2, HIPAA, SOX, and ISO 27001 checks.',
  },
  {
    keywords: ['hire', 'why', 'fit', 'role', 'strength', 'bring', 'candidate', 'recruit', 'looking', 'open'],
    weight: 2,
    answer: `Isha is seeking full-time Machine Learning, GenAI, and Applied AI Engineer roles. She takes systems from raw acquisition to deployed FastAPI/React interfaces, pairs held-out evaluation discipline (F1, MAE, R², AUC) with XAI (SHAP, LIME, LRP), and earned an "excellent" rating during her DigiHIRE AI QA internship.`,
  },
  {
    keywords: ['sugar', 'sugarsync', 'glucose', 'ppg', 'nir', 'arduino', 'hardware', 'sensor', 'diabetes', 'biomedical'],
    weight: 3,
    answer:
      'SugarSync (github.com/isha271/sugarsync) is a non-invasive glucose monitoring prototype using custom 660nm/940nm NIR-PPG hardware (Arduino Uno + LM358, ~₹985 BOM) and SQI ≥ 0.6 gating across 40 features. XGBoost hit MAE = 9.12 mg/dL (RMSE 11.45 mg/dL, R² = 0.868) and LightGBM reached ROC-AUC = 0.959 (>86% accuracy).',
  },
  {
    keywords: ['finance', 'financial', 'rag', 'finbert', 'faiss', 'moe', 'mixture', 'credit', 'compliance', 'langchain', 'document'],
    weight: 3,
    answer:
      'Financial Document Intelligence (github.com/isha271/investment-disclosure-ai) is an end-to-end RAG pipeline combining ingestion, FAISS retrieval, and Mixture-of-Experts + FinBERT to extract credit and compliance risk signals. It achieved 0.92+ F1 on a held-out set, explains clauses via SHAP and LIME, and reduced analyst review time by ~80%.',
  },
  {
    keywords: ['encrypt', 'cipher', 'invertible', 'normalizing', 'flow', 'flows', 'avalanche', 'adversarial', 'security', 'crypto'],
    weight: 3,
    answer:
      'She built key-conditioned Normalizing Flows in PyTorch for reversible neural encryption, achieving 30% lower compute than deeper flow baselines with a strong avalanche effect tested against gradient-based adversarial attacks. She also built a TenSEAL homomorphic-encrypted self-destructing messenger (github.com/isha271/colour-coded-fhe).',
  },
  {
    keywords: ['homomorphic', 'tenseal', 'messenger', 'self-destruct', 'destruct', 'ttl', 'fhe', 'colour', 'color'],
    weight: 3,
    answer:
      'Her Colour-Coded Self-Destructing Messenger (github.com/isha271/colour-coded-fhe) uses TenSEAL homomorphic encryption so payloads remain encrypted while handled and auto-expire via TTL without decryption at rest, using randomised image shuffling against side-channel leakage. A paper on this work is under review.',
  },
  {
    keywords: ['research', 'paper', 'papers', 'publish', 'publication', 'review', 'authors'],
    weight: 2,
    answer: `She has two papers under review: "${RESEARCH_PAPERS[0].title}" (with Shriyansh Patnaik and Ananya Tripathi) and "${RESEARCH_PAPERS[1].title}" (with Ananya Tripathi and Shriyansh Patnaik).`,
  },
  {
    keywords: ['experience', 'intern', 'internship', 'digihire', 'work', 'qa', 'job', 'celebratinglife'],
    weight: 2,
    answer: `From ${EXPERIENCE.period}, Isha worked as a ${EXPERIENCE.role} at ${EXPERIENCE.company}. She validated the AI interview platform and recommendation engine across 50+ edge cases, cut bug-identification time by 30%, and was certified "excellent" by the Co-Founder & Director.`,
  },
  {
    keywords: ['stack', 'skill', 'skills', 'tech', 'tool', 'tools', 'language', 'languages', 'framework', 'python', 'pytorch', 'react', 'fastapi'],
    weight: 2,
    answer:
      'Core ML & GenAI stack: PyTorch, TensorFlow, XGBoost, LightGBM, Multi-Agent RAG, BM25Okapi + RRF, HMAC-SHA256 Vault, FinBERT, Mixture-of-Experts, FAISS, LangChain, Normalizing Flows, SHAP, LIME, LRP, and TenSEAL. For shipping & engineering: FastAPI, Next.js 15, React, TypeScript, Celery & Redis, WebSockets, Docker, Arduino, Python, Java, C++, and JavaScript.',
  },
  {
    keywords: ['education', 'college', 'vit', 'chennai', 'degree', 'btech', 'graduate', 'graduation', 'university', 'cert', 'certificate', 'udemy'],
    weight: 2,
    answer: `Isha holds a ${EDUCATION.degree} from ${EDUCATION.institution} (${EDUCATION.period}). She also completed Udemy’s 49.5-hour "${CERTIFICATION.title}" (${CERTIFICATION.date}) and holds a verified DigiHIRE internship completion letter.`,
  },
  {
    keywords: ['contact', 'email', 'reach', 'linkedin', 'github', 'resume', 'cv', 'location', 'indore', 'where'],
    weight: 2,
    answer: `You can reach Isha at ${PROFILE.email} (based in ${PROFILE.location}). Her GitHub (github.com/isha271), LinkedIn, and Résumé are all linked in the Contact / Lighthouse section.`,
  },
  {
    keywords: ['hello', 'hi', 'hey', 'who', 'about', 'isha', 'summary', 'intro'],
    weight: 1,
    answer: `Hi! Isha Shrivastava is a 2026 B.Tech CSE (AI & ML) graduate from VIT Chennai based in Indore, India. She builds ML & GenAI systems end to end — from sensor hardware and RAG pipelines to SHAP/LIME explainability and React interfaces.`,
  },
];

export function queryAssistant(question: string): string {
  const normalized = question
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim();

  if (!normalized) {
    return `Ask me about Isha’s projects, research papers, DigiHIRE internship, or tech stack — or email ${PROFILE.email}.`;
  }

  const tokens = normalized.split(/\s+/);
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += entry.weight * (kw.length > 5 ? 1.5 : 1);
      } else if (tokens.some((t) => t.startsWith(kw.slice(0, 4)) && t.length >= 4)) {
        score += entry.weight * 0.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 1) {
    return bestEntry.answer;
  }

  return `That detail isn’t covered in the résumé summary here (${PROJECTS.length} projects, 2 papers under review, DigiHIRE AI QA internship, VIT Chennai 2026). For specifics, please email ${PROFILE.email}.`;
}
