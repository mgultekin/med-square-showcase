export interface MedicalModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  tags: string[];
  githubUrl: string;
  imageUrl: string;
  capabilities: ('vision' | 'text' | 'analysis')[];
  releaseDate: string;
  supportsFewShot?: boolean;
}

export interface Feedback {
  rating?: 'up' | 'down';
  comment?: string;
  isShared?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  images?: string[]; // base64 strings
  feedback?: Feedback;
  modelId?: string; // To track which model generated this message in comparison mode
  usage?: {
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
  };
}

export interface FewShotExample {
  id: string;
  image?: string; // base64
  input: string;
  output: string;
}

export interface ModelConfig {
  endpointType: 'simulated' | 'custom';
  customUrl?: string;
  systemPrompt: string;
  temperature: number;
}

export interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  analysisCount: number;
}

export interface AnalysisSession {
  id: string;
  projectId: string;
  modelId: string;
  modelName: string;
  title: string;
  timestamp: Date;
  previewText: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  text: string;
  description: string;
}

// ============================================
// Provider and API Key Types
// ============================================

export type ProviderName = 'openai' | 'google' | 'anthropic' | 'huggingface';

export interface ApiKeyConfig {
  provider: ProviderName;
  key: string;
  addedAt: Date;
  lastUsed?: Date;
}

export interface UsageStats {
  periodStart: Date;
  inputTokens: number;
  outputTokens: number;
  estimatedCost: number;
  breakdown: Partial<Record<ProviderName, number>>;
}

export interface UserSettings {
  defaultProvider: ProviderName;
  defaultModel: string;
  theme: 'light' | 'dark' | 'system';
  showCostEstimates: boolean;
  saveHistory: boolean;
}

export type ModelAvailabilityStatus = 'available' | 'setup-required' | 'coming-soon';

export interface ModelAvailability {
  status: ModelAvailabilityStatus;
  reason?: string;
  requiresKey?: ProviderName;
}