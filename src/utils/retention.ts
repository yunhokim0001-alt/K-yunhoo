import type { RetentionCalculationResult } from '../types/lostItem';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function parseDateAsUtcMs(dateString: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utcMs;
}

export interface RetentionValidationError {
  error: string;
}

export function calculateRetentionStatus(
  foundDate: string,
  baseDate: string,
  retentionDaysInput: string
): RetentionCalculationResult | RetentionValidationError {
  const foundMs = parseDateAsUtcMs(foundDate);
  if (foundMs === null) {
    return { error: '습득일을 올바른 날짜 형식으로 입력해 주세요.' };
  }

  const baseMs = parseDateAsUtcMs(baseDate);
  if (baseMs === null) {
    return { error: '기준일을 올바른 날짜 형식으로 입력해 주세요.' };
  }

  const retentionDays = Number(retentionDaysInput);
  if (!Number.isInteger(retentionDays) || retentionDays < 1) {
    return { error: '보관 기한(일)은 1 이상의 정수로 입력해 주세요.' };
  }

  const elapsedDays = Math.round((baseMs - foundMs) / MS_PER_DAY);
  if (elapsedDays < 0) {
    return { error: '기준일은 습득일과 같거나 이후 날짜여야 합니다.' };
  }

  if (elapsedDays >= retentionDays) {
    return {
      foundDate,
      baseDate,
      retentionDays,
      elapsedDays,
      remainingDays: 0,
      judgment: '이관대상',
    };
  }

  return {
    foundDate,
    baseDate,
    retentionDays,
    elapsedDays,
    remainingDays: retentionDays - elapsedDays,
    judgment: '보관중',
  };
}
