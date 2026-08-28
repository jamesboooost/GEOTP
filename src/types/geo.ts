export type AiProviderId = "deepseek" | "doubao";

export type EvidenceSource = "official_api" | "experimental_web";

export type MonitorStatus = "active" | "paused" | "pending";

export interface Workspace {
  id: string;
  name: string;
  clientCount: number;
  monthlyBudgetCny: number;
  budgetUsedCny: number;
}

export interface Brand {
  id: string;
  clientId: string;
  name: string;
  domain: string;
  industry: string;
  description: string;
  status: MonitorStatus;
  promptCount: number;
  competitorCount: number;
  updatedAt: string;
}

export interface PromptItem {
  id: string;
  text: string;
  tags: string[];
  brandId: string;
  status: MonitorStatus;
  createdAt: string;
  latestMentionRate: number;
}

export interface VisibilityMetric {
  key: "mentionRate" | "firstPositionRate" | "officialCitationRate" | "positiveSentimentRate" | "platformCoverageRate";
  label: string;
  value: number;
  previousValue: number;
  weight: number;
  sampleSize: number;
  explanation: string;
}

export interface VisibilitySnapshot {
  brandId: string;
  provider: AiProviderId | "all";
  score: number;
  recordedAt: string;
  metrics: VisibilityMetric[];
}

export interface AnswerEvidence {
  id: string;
  runId: string;
  promptId: string;
  promptText: string;
  provider: AiProviderId;
  model: string;
  source: EvidenceSource;
  answer: string;
  citations: Citation[];
  brandMentioned: boolean;
  firstPositionMentioned: boolean;
  sentiment: "positive" | "neutral" | "negative";
  capturedAt: string;
}

export interface Citation {
  url: string;
  domain: string;
  title: string;
  isOfficial: boolean;
}

export interface CompetitorMetric {
  brand: string;
  mentionRate: number;
  citationRate: number;
  positiveRate: number;
  shareOfVoice: number;
}

export interface ContentBrief {
  id: string;
  title: string;
  targetPromptIds: string[];
  style: "general" | "professional" | "marketing" | "qa" | "case-study" | "guide";
  evidenceIds: string[];
  status: "draft" | "generated" | "published" | "monitoring";
}

export interface ProviderConfig {
  id: AiProviderId;
  name: string;
  enabled: boolean;
  defaultModel: string;
  credentialStatus: "configured" | "missing";
  dailyLimit: number;
  usedToday: number;
  sourceMode: EvidenceSource;
}

export interface AuditIssue {
  id: string;
  severity: "high" | "medium" | "low";
  category: "content" | "schema" | "authority" | "crawlability";
  title: string;
  detail: string;
  recommendation: string;
}
