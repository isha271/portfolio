import type { ProjectInfo, ResearchPaper, StatItem, StopMeta } from '../types/portfolio';

export const PROFILE = {
  name: 'Isha Shrivastava',
  shortLogo: 'Isha',
  role: 'ML and GenAI engineer',
  tagline: 'B.Tech CSE (AI & ML), VIT Chennai 2026',
  location: 'Indore, India',
  coordinates: '22.7196° N · 75.8577° E',
  email: 'ishrivastava271@gmail.com',
  linkedin: 'https://www.linkedin.com/in/isha-shrivastava-0628b1355',
  github: 'https://github.com/isha271',
  resume: './resume/Isha_Shrivastava_Resume.pdf',
  udemyVerify: 'https://ude.my/UC-6a6ccf36-f274-4c70-ba8f-0334953c6abd',
  availability: 'Available for full-time ML & Applied AI roles',
  images: {
    me: './images/me.jpg',
    letter: './images/letter.jpg',
    udemy: './images/udemy.jpg',
  },
} as const;

export const STOPS: StopMeta[] = [
  {
    index: 0,
    slug: 'welcome',
    name: 'Welcome',
    shortTag: 'Overview & Impact',
    kicker: 'At a glance',
    title: 'Hi, I’m Isha.',
  },
  {
    index: 1,
    slug: 'lab',
    name: 'Lab',
    shortTag: 'SugarSync · NIR-PPG',
    kicker: 'The Lab',
    title: 'SugarSync: non-invasive glucose monitoring',
  },
  {
    index: 2,
    slug: 'library',
    name: 'Library',
    shortTag: 'FinBERT + MoE RAG',
    kicker: 'The Library',
    title: 'Financial Document Intelligence',
  },
  {
    index: 3,
    slug: 'vault',
    name: 'Vault',
    shortTag: 'Neural Crypto & FHE',
    kicker: 'The Vault',
    title: 'Cryptography with neural networks',
  },
  {
    index: 4,
    slug: 'studio',
    name: 'Studio',
    shortTag: 'Design Philosophy',
    kicker: 'The Studio',
    title: 'Design is my hobby',
  },
  {
    index: 5,
    slug: 'workshop',
    name: 'Workshop',
    shortTag: 'ML & GenAI Stack',
    kicker: 'The Workshop',
    title: 'Toolbox',
  },
  {
    index: 6,
    slug: 'campus',
    name: 'Campus',
    shortTag: 'DigiHIRE & VIT',
    kicker: 'The Campus',
    title: 'Experience and education',
  },
  {
    index: 7,
    slug: 'lighthouse',
    name: 'Lighthouse',
    shortTag: 'Hire & Connect',
    kicker: 'The Lighthouse',
    title: 'Get in touch',
  },
];

export const HERO_STATS: StatItem[] = [
  { value: '0.92+', label: 'F1, financial risk classification', numeric: 0.92, decimals: 2, suffix: '+' },
  { value: '0.868', label: 'R² glucose estimation', numeric: 0.868, decimals: 3, suffix: '' },
  { value: '9.1', label: 'MAE ≈ mg/dL, glucose', numeric: 9.1, decimals: 1, suffix: '' },
  { value: '30%', label: 'lower compute vs deeper flow baselines', numeric: 30, decimals: 0, suffix: '%' },
  { value: '2', label: 'papers under review', numeric: 2, decimals: 0, suffix: '' },
];

export const WELCOME_PILLARS = [
  {
    title: 'Ownership.',
    detail: 'I take a problem from raw data acquisition to a deployed, explained model.',
  },
  {
    title: 'Evaluation discipline.',
    detail: 'Held-out sets, baselines and clear metrics: F1, MAE, R², AUC.',
  },
  {
    title: 'Explainability.',
    detail: 'SHAP, LIME and LRP, so decisions can be inspected and not just trusted.',
  },
  {
    title: 'Shipping.',
    detail: 'FastAPI services and React interfaces people can use.',
  },
];

export const PROJECTS: ProjectInfo[] = [
  {
    id: 'financial-doc-intel',
    category: 'RAG · Explainable AI',
    title: 'Financial Document Intelligence',
    subtitle: 'MoE + FinBERT RAG, LangChain, FAISS, React',
    problem:
      'Credit and compliance risk hides in long financial disclosures, and reading them takes analysts a lot of time.',
    built:
      'An end-to-end RAG pipeline: ingestion, FAISS retrieval, and a mixture of experts with FinBERT that produces multi-dimensional credit and compliance risk signals. SHAP and LIME give clause-level explanations, and a React dashboard puts it in analysts’ hands.',
    result:
      '0.92+ F1 on a held-out set, ahead of every baseline NLP model. Retrieval grounds outputs in the source text to limit hallucination, and analyst review time dropped by about 80%.',
    bullets: [
      'End-to-end pipeline (ingestion, FAISS retrieval, mixture-of-experts + FinBERT) turning financial disclosures into credit and compliance risk signals.',
      '0.92+ F1 (risk classification) on a held-out set, outperforming all baseline NLP models; FAISS retrieval grounds each risk signal in source text.',
      'SHAP and LIME clause-level explanations; React dashboard cut analyst review time by about 80%.',
    ],
    stats: [
      { value: '0.92+', label: 'F1, held-out set' },
      { value: '~80%', label: 'less review time' },
    ],
    tags: ['LangChain', 'FinBERT', 'FAISS', 'Mixture of experts', 'SHAP', 'LIME', 'React'],
    githubUrl: 'https://github.com/isha271/investment-disclosure-ai',
    demo: 'rag',
  },
  {
    id: 'sugarsync',
    category: 'Hardware + ML',
    title: 'SugarSync: Non-Invasive Glucose Monitoring',
    subtitle: 'Arduino, XGBoost, LightGBM, SHAP',
    badge: 'Paper under review',
    problem:
      'Glucose is usually measured with a finger prick. Optical, non-invasive sensing avoids that, but the signals are noisy and easy to corrupt.',
    built:
      'Dual-wavelength near-infrared photoplethysmography (660nm Red + 940nm NIR) sensing hardware (Arduino Uno 10-bit ADC + LM358 dual op-amp front end), 0.5–5 Hz zero-phase Butterworth filtering, Signal Quality Index (SQI ≥ 0.6) gating, 40 features across 4 domains, and XGBoost + LightGBM models.',
    result:
      'XGBoost achieved MAE = 9.12 mg/dL (RMSE 11.45 mg/dL, R² = 0.868); LightGBM reached MAE = 9.87 mg/dL (RMSE 12.21 mg/dL) and ROC-AUC = 0.959 (>86% accuracy) across low/normal/high glucose classes. SHAP, LIME and LRP verify hemodynamic relevance.',
    bullets: [
      'Designed dual-wavelength (660 nm Red + 940 nm NIR) PPG hardware (Arduino Uno + LM358 front end, ~₹985 BOM) for real-time 115200-baud acquisition.',
      'Signal pipeline: mean detrending, 4th-order Butterworth bandpass (0.5–5 Hz), SQI ≥ 0.6 gating, and 40 features over 3s overlapping windows (1,100 → 2,484 samples, 70/15/15 subject-disjoint split).',
      'XGBoost MAE = 9.12 mg/dL, RMSE = 11.45 mg/dL, R² = 0.868; LightGBM classification ROC-AUC = 0.959 (>86% accuracy); SHAP, LIME & LRP explainability.',
      'Research prototype, not a medical device.',
    ],
    stats: [
      { value: '0.868', label: 'R² (XGBoost)' },
      { value: '9.12', label: 'MAE, mg/dL' },
      { value: '0.959', label: 'ROC-AUC (LGBM)' },
      { value: '40', label: 'PPG features' },
    ],
    tags: ['Arduino', 'XGBoost', 'LightGBM', 'SHAP', 'LIME', 'LRP'],
    githubUrl: 'https://github.com/isha271/sugarsync',
    demo: 'ppg',
  },
  {
    id: 'invertible-nn-encryption',
    category: 'Deep learning · Security',
    title: 'Encryption via Invertible Neural Networks',
    subtitle: 'PyTorch, Normalizing Flows',
    problem:
      'Can a neural network act as a reversible, key-conditioned cipher without heavy compute?',
    built:
      'Key-conditioned normalizing flows that are invertible by design, with a controlled-randomness mechanism for a strong avalanche effect, evaluated against gradient-based adversarial attacks.',
    result: '30% lower compute than deeper baselines.',
    bullets: [
      'Reversible, key-conditioned normalizing-flow encryption with 30% lower compute than deeper baselines.',
      'Controlled randomness gives a strong avalanche effect; evaluated against gradient-based adversarial attacks.',
      'Research prototype exploring neural ciphers; not a replacement for standard cryptography such as AES.',
    ],
    tags: ['PyTorch', 'Normalizing flows'],
    demo: 'avalanche',
  },
  {
    id: 'homomorphic-messenger',
    category: 'Homomorphic encryption',
    title: 'Colour-Coded Self-Destructing Messenger',
    subtitle: 'TenSEAL, Python',
    badge: 'Paper under review',
    problem:
      'Can a private message stay encrypted while it is handled, and then disappear?',
    built:
      'An ephemeral messenger on TenSEAL homomorphic encryption with time-to-live (TTL) auto-destruction, no decryption at rest, and randomised image shuffling against side-channel leakage.',
    result: 'A working messenger where messages expire on their own.',
    bullets: [
      'Ephemeral messenger on TenSEAL with time-to-live (TTL) auto-destruction and no decryption at rest.',
      'Mitigated side-channel leakage with randomised image shuffling.',
    ],
    tags: ['TenSEAL', 'Homomorphic encryption', 'Python'],
    githubUrl: 'https://github.com/isha271/colour-coded-fhe',
  },
];

export const SUGARSYNC_BENCHMARKS = [
  { model: 'XGBoost', task: 'Regression', mae: '9.12 mg/dL', rmse: '11.45 mg/dL', r2: '0.868', auc: '—' },
  { model: 'LightGBM', task: 'Regression', mae: '9.87 mg/dL', rmse: '12.21 mg/dL', r2: '—', auc: '—' },
  { model: 'LightGBM', task: 'Classification (Low/Norm/High)', mae: '—', rmse: '—', r2: '>86% Acc', auc: '0.959' },
];

export const SUGARSYNC_FEATURES = [
  { domain: 'Time Domain', count: 12, examples: 'Mean, std, variance, skewness, kurtosis, Q25, Q50, Q75, IQR' },
  { domain: 'Morphological', count: 10, examples: 'AC/DC ratio, ACPP, systolic peak, diastolic valley, pulse width, rise/fall time' },
  { domain: 'Frequency Domain', count: 8, examples: 'LF power (0.04–0.15 Hz), HF power (0.15–0.4 Hz), LF/HF ratio, spectral centroid' },
  { domain: 'HRV & Quality', count: 10, examples: 'HR (bpm), RMSSD, SDNN, PPI mean/std, pNN50, SQI (≥ 0.6 gate)' },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    status: 'Under review',
    title: 'SugarSync: Non-Invasive Glucose Monitoring via NIR-PPG and ML',
    authors: 'Isha Shrivastava, Shriyansh Patnaik, Ananya Tripathi',
    summary:
      'Gradient-boosted estimation from custom dual-wavelength PPG hardware with triple explainability: SHAP (global), LIME (local), LRP (signal domain).',
    tags: ['Biomedical ML', 'XAI', 'Signal processing'],
    metrics: ['MAE ≈ 9.1 mg/dL', 'R² 0.868', 'AUC > 0.95'],
  },
  {
    status: 'Under review',
    title: 'Colour-Coded Self-Destructing Messages Using Homomorphic Encryption',
    authors: 'Ananya Tripathi, Isha Shrivastava, Shriyansh Patnaik',
    summary:
      'Ephemeral messaging where payloads stay encrypted while handled and expire on a timer.',
    tags: ['FHE', 'Security'],
    metrics: ['Homomorphic encryption', 'TTL expiry'],
  },
];

export const EXPERIENCE = {
  period: 'Jun 9 – Jul 7, 2025 · 4-week remote internship',
  role: 'Machine Learning Intern (AI QA & evaluation), DigiHIRE',
  company: 'Talent Marketplace, a unit of Celebratinglife InfoTech Pvt. Ltd., Bengaluru',
  bullets: [
    'Tested the company’s AI-based interview platform and website: functional tests, critical bug and interface-glitch reports before launch.',
    'Validated the platform and its recommendation engine across 50+ edge-case scenarios, documenting failure patterns.',
    'Designed and executed test cases for AI interview scenarios, improving the AI’s decision-making accuracy and response structure.',
    'Simulated real-time interview environments with the dev team to prove robustness under diverse conditions.',
    'Streamlined the testing process, cutting bug-identification time by 30%.',
  ],
  tags: ['QA', 'Recommendation engines', 'Test design', 'UX feedback'],
  endorsement: 'The Co-Founder & Director certified her overall work as excellent.',
};

export const EDUCATION = {
  institution: 'VIT Chennai',
  degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
  period: '2022 – 2026',
};

export const CERTIFICATION = {
  provider: 'Udemy',
  date: 'Jul 2, 2026',
  duration: '49.5 hours',
  title: 'Machine Learning A-Z: ML, DL, AI with AWS, Python & R',
  instructors: 'Kirill Eremenko, Hadelin de Ponteves, SuperDataScience Team, Ligency',
  verifyUrl: 'https://ude.my/UC-6a6ccf36-f274-4c70-ba8f-0334953c6abd',
};

export const WORKSHOP_SKILL_GROUPS = [
  {
    title: 'Models and learning',
    items: [
      'PyTorch',
      'TensorFlow',
      'XGBoost',
      'LightGBM',
      'NLP',
      'Computer vision',
      'Reinforcement learning',
      'Normalizing flows',
      'Signal processing',
    ],
  },
  {
    title: 'GenAI',
    items: [
      'RAG',
      'LangChain',
      'LlamaIndex',
      'FAISS',
      'FinBERT',
      'Mixture of experts',
      'Agentic pipelines',
      'Prompt engineering',
    ],
  },
  {
    title: 'Explainability and shipping',
    items: ['SHAP', 'LIME', 'LRP', 'FastAPI', 'React', 'Docker', 'Git', 'Weights & Biases', 'Arduino'],
  },
  {
    title: 'Languages',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML/CSS'],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Models and learning',
    plainTitle: 'Used in my projects',
    items: [
      'PyTorch',
      'XGBoost',
      'LightGBM',
      'FinBERT',
      'Mixture of Experts',
      'FAISS',
      'LangChain',
      'Normalizing Flows',
      'Signal Processing',
      'SHAP',
      'LIME',
      'LRP',
      'FastAPI',
      'React',
      'Arduino',
      'TenSEAL',
      'Python',
    ],
  },
  {
    title: 'GenAI & Engineering',
    plainTitle: 'Familiar with',
    items: [
      'TensorFlow',
      'NLP',
      'Computer Vision',
      'Reinforcement Learning',
      'LlamaIndex',
      'Prompt Engineering',
      'Agentic Pipelines',
      'Docker',
      'Git',
      'Weights & Biases',
      'Java',
      'C++',
      'JavaScript',
      'HTML/CSS',
    ],
  },
  {
    title: 'Evaluation',
    plainTitle: 'Evaluation',
    items: ['MAE', 'R²', 'AUC', 'F1', 'Experimental Design'],
  },
];

export const ROLE_TITLES = [
  'Machine Learning Engineer',
  'GenAI & RAG Builder',
  'Explainable-AI Researcher',
  'Hardware × ML Tinkerer',
];
