export type TimeOfDay = 'day' | 'sunset' | 'night';

export type DemoKind = 'ppg' | 'rag' | 'avalanche';

export type StopSlug =
  | 'welcome'
  | 'lab'
  | 'citadel'
  | 'foundry'
  | 'library'
  | 'vault'
  | 'studio'
  | 'workshop'
  | 'campus'
  | 'lighthouse';

export interface StatItem {
  value: string;
  label: string;
  numeric?: number;
  decimals?: number;
  suffix?: string;
}

export interface StopMeta {
  index: number;
  slug: StopSlug;
  name: string;
  shortTag: string;
  kicker: string;
  title: string;
}

export interface LightboxAsset {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectInfo {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  badge?: string;
  problem: string;
  built: string;
  result: string;
  bullets: string[];
  metrics?: string[];
  stats?: StatItem[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  demo?: DemoKind;
}

export interface ResearchPaper {
  status: string;
  title: string;
  authors: string;
  summary: string;
  tags: string[];
  metrics: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}
