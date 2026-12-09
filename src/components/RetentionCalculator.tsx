import React, { useState } from 'react';
import type { RetentionCalculationResult } from '../types/lostItem';
import { calculateRetentionStatus } from '../utils/retention';
import { getTodayDateString } from '../utils/storage';

export function RetentionCalculator() {
  const today = getTodayDateString();
  const [foundDate, setFoundDate] = useState(today);
  const [baseDate, setBaseDate] = useState(today);
  const [retentionDays, setRetentionDays] = useState('14');
  const [result, setResult] = useState<RetentionCalculationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCalculate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const outcome = calculateRetentionStatus(foundDate, baseDate, retentionDays);
    if ('error' in outcome) {
      setErrorMessage(outcome.error);
      setResult(null);
      return;
    }
    setErrorMessage('');
    setResult(outcome);
  };

  return (
    <section
      id="calculator-section"
      aria-labelledby="calculator-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="mb-5">
        <h2 id="calculator-heading" className="text-lg font-semibold text-slate-900">
          보관 기한 계산기
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          습득일과 기준일 차이를 계산해 보관 상태를 판정합니다. 보관 기한은 연습용 가정 기준입니다.
        </p>
      </div>

      <form onSubmit={handleCalculate} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="found-date" className="block text-sm font-medium text-slate-800 mb-1.5">
              습득일
            </label>
            <input
              id="found-date"
              name="foundDate"
              type="date"
              value={foundDate}
              onChange={(e) => {
                setFoundDate(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="base-date" className="block text-sm font-medium text-slate-800 mb-1.5">
              기준일
            </label>
            <input
              id="base-date"
              name="baseDate"
              type="date"
              value={baseDate}
              onChange={(e) => {
                setBaseDate(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="retention-days" className="block text-sm font-medium text-slate-800 mb-1.5">
            보관 기한(일)
          </label>
          <input
            id="retention-days"
            name="retentionDays"
            type="number"
            min={1}
            step={1}
            value={retentionDays}
            onChange={(e) => {
              setRetentionDays(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 14"
            className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
            required
          />
        </div>

        {errorMessage && (
          <p role="alert" className="text-sm text-red-600 font-medium">
            {errorMessage}
          </p>
        )}

        <div className="pt-1">
          <button
            type="submit"
            className="w-full h-10 px-4 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 active:bg-slate-950 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            계산하기
          </button>
        </div>
      </form>

      {result && (
        <div
          aria-live="polite"
          className="mt-6 pt-5 border-t border-slate-200 space-y-3"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm text-slate-600">판정 결과</span>
            <span
              className={`text-base font-bold tabular-nums ${
                result.judgment === '이관대상' ? 'text-red-600' : 'text-emerald-700'
              }`}
            >
              {result.judgment === '이관대상'
                ? '이관대상'
                : `보관중 · 남은 일수 ${result.remainingDays}일`}
            </span>
          </div>

          <dl className="grid grid-cols-3 gap-4 pt-2 text-sm tabular-nums">
            <div>
              <dt className="text-xs text-slate-500">경과일</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                {result.elapsedDays}일
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">보관 기한</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                {result.retentionDays}일
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">남은 일수</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900">
                {result.judgment === '이관대상' ? '0일 (기한 도래)' : `${result.remainingDays}일`}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  );
}
