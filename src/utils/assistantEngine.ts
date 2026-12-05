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
      'Her flagship projects are Financial Document Intelligence (MoE + FinBERT RAG with FAISS, hitting 0.92+ F1 and cutting analyst review time by ~80%) and SugarSync (custom dual-wavelength NIR/PPG Arduino hardware + XGBoost/LightGBM reaching R² = 0.868 and MAE ≈ 9.1 mg/dL). Both emphasize end-to-end ownership and SHAP/LIME explainability.',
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
      'Core ML & GenAI stack: PyTorch, TensorFlow, XGBoost, LightGBM, FinBERT, Mixture-of-Experts, FAISS, LangChain, LlamaIndex, Normalizing Flows, SHAP, LIME, LRP, and TenSEAL. For shipping & engineering: FastAPI, React, Docker, Git, Weights & Biases, Arduino, Python, Java, C++, and JavaScript.',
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
