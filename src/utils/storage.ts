import type { LostItem } from '../types/lostItem';

const STORAGE_KEY = 'lost_and_found_items_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadLostItems(): LostItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is LostItem => {
      if (typeof item !== 'object' || item === null) return false;
      const candidate = item as Record<string, unknown>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.name === 'string' &&
        typeof candidate.category === 'string' &&
        typeof candidate.foundLocation === 'string' &&
        (candidate.status === '보관중' || candidate.status === '반환완료') &&
        typeof candidate.createdAt === 'string'
      );
    });
  } catch {
    return [];
  }
}

export function saveLostItems(items: LostItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota or storage restriction errors silently in restricted modes
  }
}
