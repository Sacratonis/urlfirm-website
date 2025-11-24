export interface ShortLink {
  id: string;
  originalUrl: string;
  shortCode: string;
  createdAt: number;
  clicks: number;
  tags: string[];
  aiTitle?: string;
  isAiGenerated?: boolean;
}

export interface AiAnalysisResult {
  suggestedAlias: string;
  tags: string[];
  title: string;
}

export enum SortOption {
  NEWEST = 'NEWEST',
  OLDEST = 'OLDEST',
  MOST_CLICKS = 'MOST_CLICKS'
}