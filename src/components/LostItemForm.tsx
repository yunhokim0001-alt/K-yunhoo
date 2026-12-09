import React, { useState } from 'react';

interface LostItemFormProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onRegister: (data: { name: string; category: string; foundLocation: string }) => void;
}

const CATEGORY_PRESETS = [
  '전자기기',
  '지갑·카드',
  '열쇠·출입증',
  '의류·잡화',
  '도서·문구',
  '기타',
];

export function LostItemForm({ inputRef, onRegister }: LostItemFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [foundLocation, setFoundLocation] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedLocation = foundLocation.trim();

    if (!trimmedName || !trimmedCategory || !trimmedLocation) {
      setErrorMessage('물품명, 분류, 발견 장소를 모두 입력해 주세요.');
      return;
    }

    onRegister({
      name: trimmedName,
      category: trimmedCategory,
      foundLocation: trimmedLocation,
    });

    setName('');
    setCategory('');
    setFoundLocation('');
    setErrorMessage('');
  };

  return (
    <section
      id="register-section"
      aria-labelledby="register-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="mb-5">
        <h2 id="register-heading" className="text-lg font-semibold text-slate-900">
          분실물 등록
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          습득한 물품의 기본 정보만 등록합니다. 등록 시 초기 상태는 보관중으로 시작합니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="item-name" className="block text-sm font-medium text-slate-800 mb-1.5">
            물품명
          </label>
          <input
            ref={inputRef}
            id="item-name"
            name="itemName"
            type="text"
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 검정색 무선 이어폰 케이스"
            className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
            required
          />
        </div>

        <div>
          <label htmlFor="item-category" className="block text-sm font-medium text-slate-800 mb-1.5">
            분류
          </label>
          <input
            id="item-category"
            name="itemCategory"
            type="text"
            list="lost-item-categories"
            maxLength={40}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 전자기기, 지갑·카드, 의류·잡화"
            className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
            required
          />
          <datalist id="lost-item-categories">
            {CATEGORY_PRESETS.map((preset) => (
              <option key={preset} value={preset} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="item-location" className="block text-sm font-medium text-slate-800 mb-1.5">
            발견 장소
          </label>
          <input
            id="item-location"
            name="itemLocation"
            type="text"
            maxLength={80}
            value={foundLocation}
            onChange={(e) => {
              setFoundLocation(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="예: 본관 2층 열람실 창가 좌석"
            className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors"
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
            className="w-full h-10 px-4 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 active:bg-blue-900 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            등록하기
          </button>
        </div>
      </form>
    </section>
  );
}
