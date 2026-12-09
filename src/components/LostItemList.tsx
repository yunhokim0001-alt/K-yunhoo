import { Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LostItem, LostItemStatus } from '../types/lostItem';

interface LostItemListProps {
  items: LostItem[];
  onMarkReturned: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onFocusForm: () => void;
}

type StatusFilter = '전체' | LostItemStatus;

const FILTER_OPTIONS: StatusFilter[] = ['전체', '보관중', '반환완료'];

export function LostItemList({
  items,
  onMarkReturned,
  onDeleteItem,
  onFocusForm,
}: LostItemListProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    let keeping = 0;
    let returned = 0;
    for (const item of items) {
      if (item.status === '보관중') keeping += 1;
      else returned += 1;
    }
    return {
      total: items.length,
      keeping,
      returned,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== '전체' && item.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.foundLocation.toLowerCase().includes(q)
      );
    });
  }, [items, statusFilter, searchQuery]);

  return (
    <section
      id="list-section"
      aria-labelledby="list-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-5">
        <div>
          <h2 id="list-heading" className="text-lg font-semibold text-slate-900">
            분실물 목록
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            등록된 분실물 현황을 확인하고 반환 처리를 진행할 수 있습니다.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
          <span>전체 {counts.total}건</span>
          <span aria-hidden="true">·</span>
          <span className="text-blue-700 font-medium">보관중 {counts.keeping}건</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-medium">반환완료 {counts.returned}건</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div
          role="group"
          aria-label="상태 필터"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = statusFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setStatusFilter(option)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="물품명, 분류, 발견 장소 검색"
            aria-label="분실물 목록 검색"
            className="w-full h-9 pl-9 pr-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
          />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="py-14 text-center">
          <p className="text-sm font-medium text-slate-900">등록된 분실물이 없습니다.</p>
          <p className="mt-1 text-sm text-slate-500">
            왼쪽 입력란에서 물품명, 분류, 발견 장소를 입력해 첫 분실물을 등록해 보세요.
          </p>
          <button
            type="button"
            onClick={onFocusForm}
            className="mt-4 inline-flex items-center justify-center h-9 px-4 text-sm font-medium text-blue-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            분실물 등록하러 가기
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm font-medium text-slate-900">조건에 맞는 분실물이 없습니다.</p>
          <p className="mt-1 text-sm text-slate-500">
            검색어나 상태 필터를 변경해 다시 확인해 주세요.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th scope="col" className="py-3 pr-4 whitespace-nowrap">
                  물품명
                </th>
                <th scope="col" className="py-3 px-3 whitespace-nowrap">
                  분류
                </th>
                <th scope="col" className="py-3 px-3 whitespace-nowrap">
                  발견 장소
                </th>
                <th scope="col" className="py-3 px-3 whitespace-nowrap">
                  등록일
                </th>
                <th scope="col" className="py-3 px-3 whitespace-nowrap">
                  상태
                </th>
                <th scope="col" className="py-3 pl-3 text-right whitespace-nowrap">
                  처리
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredItems.map((item) => {
                const isKeeping = item.status === '보관중';
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3.5 pr-4 font-medium text-slate-900 min-w-36">
                      {item.name}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600 whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600 min-w-32">
                      {item.foundLocation}
                    </td>
                    <td className="py-3.5 px-3 text-slate-500 font-mono text-xs tabular-nums whitespace-nowrap">
                      {item.createdAt}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          isKeeping ? 'text-blue-700' : 'text-emerald-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 pl-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        {isKeeping ? (
                          <button
                            type="button"
                            onClick={() => onMarkReturned(item.id)}
                            className="h-8 px-3 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            반환완료
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400 tabular-nums">
                            {item.returnedAt ? `${item.returnedAt} 처리` : '처리됨'}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteItem(item.id)}
                          aria-label={`${item.name} 목록에서 삭제`}
                          title="삭제"
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
