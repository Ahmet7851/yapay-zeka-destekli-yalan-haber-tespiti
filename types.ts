export type AnalysisType = 'fact_check' | 'bias' | 'propaganda';

export interface Source {
  uri: string;
  title: string;
}

export interface Claim {
  claim: string;
  status: 'Doğrulandı' | 'Yanlışlandı' | 'Doğrulanamadı';
  evidence: Source[];
}

export interface FactCheckAnalysisResult {
  overall_assessment: 'Yüksek Olasılıkla Gerçek' | 'Yüksek Olasılıkla Yanlış Bilgi' | 'Karışık/Belirsiz' | 'Görüş/Analiz';
  summary: string;
  claims: Claim[];
  visual_analysis?: string;
}

export interface StandardAnalysisResult {
    overall_assessment: string;
    summary: string;
}

export type AnalysisResult = FactCheckAnalysisResult | StandardAnalysisResult;


export interface AnalysisInput {
    type: 'text' | 'url' | 'image';
    value: string;
    analysisType: AnalysisType;
    checkForAuthenticity?: boolean;
    image?: {
        data: string;
        mimeType: string;
        fileName?: string;
    };
}

export interface AnalysisRecord {
    id: string;
    timestamp: string;
    input: AnalysisInput;
    result: AnalysisResult;
    feedback?: 'correct' | 'incorrect';
}

// FIX: Define and export the TrendTopic interface to resolve import errors.
export interface TrendTopic {
  id: number;
  title: string;
  summary: string;
  lastUpdated: string;
  totalAnalyzed: number;
  distribution: {
    yalan: number;
    gercek: number;
    belirsiz: number;
  };
}