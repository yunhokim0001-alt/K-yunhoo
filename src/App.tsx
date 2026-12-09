/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { LostItemForm } from './components/LostItemForm';
import { LostItemList } from './components/LostItemList';
import { RetentionCalculator } from './components/RetentionCalculator';
import type { LostItem } from './types/lostItem';
import { getTodayDateString, loadLostItems, saveLostItems } from './utils/storage';

function createItemId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `item_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [items, setItems] = useState<LostItem[]>(() => loadLostItems());
  const itemNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveLostItems(items);
  }, [items]);

  const handleRegister = (data: { name: string; category: string; foundLocation: string }) => {
    const newItem: LostItem = {
      id: createItemId(),
      name: data.name,
      category: data.category,
      foundLocation: data.foundLocation,
      status: '보관중',
      createdAt: getTodayDateString(),
    };
    setItems((prev) => [newItem, ...prev]);
  };

  const handleMarkReturned = (id: string) => {
    const returnedDate = getTodayDateString();
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.status === '보관중'
          ? { ...item, status: '반환완료', returnedAt: returnedDate }
          : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const focusRegistrationInput = () => {
    itemNameInputRef.current?.focus();
    itemNameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            분실물 관리대장
          </a>

          <nav
            aria-label="주요 섹션 이동"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#register-section"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              분실물 등록
            </a>
            <a
              href="#list-section"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              보관 목록
            </a>
            <a
              href="#calculator-section"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              보관 기한 계산
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={focusRegistrationInput}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              새 분실물 등록
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            습득물 등록 및 보관 기한 관리
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            물품명, 분류, 발견 장소를 등록해 보관 현황을 기록하고 습득일 기준 보관 기한 초과 여부를 확인합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-8">
            <LostItemForm inputRef={itemNameInputRef} onRegister={handleRegister} />
            <RetentionCalculator />
          </div>

          <div className="lg:col-span-7">
            <LostItemList
              items={items}
              onMarkReturned={handleMarkReturned}
              onDeleteItem={handleDeleteItem}
              onFocusForm={focusRegistrationInput}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>개인정보(이름·연락처·학번)를 수집하지 않습니다.</span>
          <span>등록된 목록은 현재 브라우저 저장소에 보관됩니다.</span>
        </div>
      </footer>
    </div>
  );
}
