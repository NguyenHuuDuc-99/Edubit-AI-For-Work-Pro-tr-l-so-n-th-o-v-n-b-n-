export enum ToneType {
  AUTO = 'AUTO',
  FORMAL = 'FORMAL',
  DIPLOMATIC = 'DIPLOMATIC',
  EMPATHETIC = 'EMPATHETIC'
}

export enum DocType {
  AUTO = 'AUTO',
  EMAIL = 'EMAIL',
  OFFICIAL_LETTER = 'OFFICIAL_LETTER',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  REPORT = 'REPORT'
}

export interface DraftingRequest {
  content: string;
  tone: ToneType;
  type: DocType;
  language: 'vi' | 'en';
}

export interface DraftingResponse {
  analysis: string; // The "PHÂN TÍCH NHANH" part
  draft: string;    // The "BẢN THẢO" part
  raw: string;      // Full raw response
}
