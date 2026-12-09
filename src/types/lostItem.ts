export type LostItemStatus = '보관중' | '반환완료';

export interface LostItem {
  id: string;
  name: string;
  category: string;
  foundLocation: string;
  status: LostItemStatus;
  createdAt: string; // YYYY-MM-DD
  returnedAt?: string; // YYYY-MM-DD
}

export type RetentionJudgment = '보관중' | '이관대상';

export interface RetentionCalculationResult {
  foundDate: string;
  baseDate: string;
  retentionDays: number;
  elapsedDays: number;
  remainingDays: number;
  judgment: RetentionJudgment;
}
