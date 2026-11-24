import React, { useState, useMemo } from 'react';
import { Calculator, Users, ShieldAlert, Sparkles, Plus, Check } from 'lucide-react';
import { PRODUCT_PACKAGES } from '../data/ginkgoData';
import { ProductPackage } from '../types';

interface IntakeCalculatorSectionProps {
  onAddToCart: (pkg: ProductPackage, quantity: number) => void;
}

export const IntakeCalculatorSection: React.FC<IntakeCalculatorSectionProps> = ({
  onAddToCart,
}) => {
  const [adultCount, setAdultCount] = useState(2);
  const [childCount, setChildCount] = useState(1);
  const [frequency, setFrequency] = useState<'daily' | 'thrice' | 'weekend'>('thrice');
  const [goal, setGoal] = useState<'bronchial' | 'snack' | 'family' | 'brain'>('bronchial');
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Daily dosage calculation
  const calculations = useMemo(() => {
    const adultDose = adultCount * 12; // 12 nuts per adult
    const childDose = childCount * 4;  // 4 nuts per child
    const singleSessionTotal = adultDose + childDose;

    let weeklyDays = 7;
    if (frequency === 'thrice') weeklyDays = 3.5;
    if (frequency === 'weekend') weeklyDays = 2;

    const weeklyTotal = Math.round(singleSessionTotal * weeklyDays);
    const monthlyTotal = Math.round((weeklyTotal / 7) * 30);

    // 1kg has ~420 nuts
    const daysFor500g = Math.max(1, Math.round(210 / (monthlyTotal / 30)));
    const daysFor1kg = Math.max(1, Math.round(420 / (monthlyTotal / 30)));

    let recommendedPackage = PRODUCT_PACKAGES[1]; // default 1kg
    if (monthlyTotal < 250) {
      recommendedPackage = PRODUCT_PACKAGES[0]; // 500g
    } else if (adultCount >= 4 || monthlyTotal > 700) {
      recommendedPackage = PRODUCT_PACKAGES[1]; // 1kg
    }

    return {
      singleSessionTotal,
      weeklyTotal,
      monthlyTotal,
      daysFor500g,
      daysFor1kg,
      recommendedPackage,
    };
  }, [adultCount, childCount, frequency]);

  const handleAddRecommended = () => {
    onAddToCart(calculations.recommendedPackage, 1);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <section id="calculator" className="py-24 bg-white border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-green/10 text-brand-darkgreen rounded-full text-xs font-bold mb-2">
            <Calculator className="w-3.5 h-3.5 text-brand-green" />
            <span>스마트 영양 & 용량 가이드</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2 text-balance">
            우리 가족 맞춤 하루 섭취량 & 구매 용량 계산기
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base leading-relaxed">
            은행의 유익한 영양 성분은 지키고 안전하게 즐기실 수 있도록, 가족 구성원과 섭취 빈도에 맞춘 최적의 권장량과 소비 일수를 계산해 드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FAF7F0] p-6 sm:p-8 rounded-3xl border border-brand-green/15 space-y-6">
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-green" />
              <span>가족 구성원 및 섭취 환경 선택</span>
            </h3>

            {/* Adult Counter */}
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-stone-200">
              <div>
                <span className="text-sm font-bold text-stone-900 block">성인 (만 13세 이상)</span>
                <span className="text-xs text-stone-500">1인당 1일 권장 10~15알</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAdultCount(Math.max(1, adultCount - 1))}
                  className="w-9 h-9 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold text-base text-stone-900 tabular-nums">
                  {adultCount}명
                </span>
                <button
                  type="button"
                  onClick={() => setAdultCount(Math.min(8, adultCount + 1))}
                  className="w-9 h-9 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Child Counter */}
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-stone-200">
              <div>
                <span className="text-sm font-bold text-stone-900 block">어린이 (만 3~12세)</span>
                <span className="text-xs text-stone-500">1인당 1일 권장 3~5알 (만 3세 미만 제외)</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setChildCount(Math.max(0, childCount - 1))}
                  className="w-9 h-9 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold text-base text-stone-900 tabular-nums">
                  {childCount}명
                </span>
                <button
                  type="button"
                  onClick={() => setChildCount(Math.min(5, childCount + 1))}
                  className="w-9 h-9 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Frequency Selector */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                섭취 주기
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setFrequency('daily')}
                  className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                    frequency === 'daily'
                      ? 'bg-brand-green text-white border-brand-green shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  매일 섭취 (주 7일)
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('thrice')}
                  className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                    frequency === 'thrice'
                      ? 'bg-brand-green text-white border-brand-green shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  주 3~4회 간헐식
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('weekend')}
                  className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                    frequency === 'weekend'
                      ? 'bg-brand-green text-white border-brand-green shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  주말 / 가끔 안주
                </button>
              </div>
            </div>

            {/* Primary Goal Selector */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                주요 섭취 목적
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: 'bronchial', label: '기관지·기침 관리' },
                  { key: 'snack', label: '홈술 맥주 안주' },
                  { key: 'family', label: '영양 솥밥 가족식' },
                  { key: 'brain', label: '수험생 집중·혈행' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setGoal(item.key as any)}
                    className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      goal === item.key
                        ? 'bg-amber-100 text-brand-darkgreen border-brand-gold font-bold'
                        : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Health Notice */}
            <div className="bg-amber-50/80 p-3.5 rounded-xl border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
              <span>
                <strong>안전 조리 수칙:</strong> 은행은 생으로 드시면 안 되며 반드시 볶거나 익혀 드셔야 안전합니다. 
                가열 조리 시 메틸피리독신 활성이 억제되어 안전하고 담백하게 영양을 흡수하실 수 있습니다.
              </span>
            </div>
          </div>

          {/* Results Display (5 cols) */}
          <div className="lg:col-span-5 bg-stone-900 text-white p-7 sm:p-8 rounded-3xl shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                Analysis Summary
              </span>
              <span className="text-xs text-stone-400">
                가족 합계 기준
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs text-stone-400 block">1회 권장 섭취 알수</span>
                <div className="text-3xl font-black text-white tabular-nums flex items-baseline gap-1 mt-1">
                  <span>{calculations.singleSessionTotal}</span>
                  <span className="text-base font-normal text-stone-400">알 / 회</span>
                </div>
                <div className="text-xs text-stone-400 mt-1">
                  (성인 {adultCount * 12}알 + 어린이 {childCount * 4}알)
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-stone-800/80 p-3.5 rounded-2xl border border-stone-700/60">
                  <span className="text-[11px] text-stone-400 block">500g 기준 예상 기간</span>
                  <span className="text-xl font-bold text-amber-300 tabular-nums">
                    약 {calculations.daysFor500g}일치
                  </span>
                </div>
                <div className="bg-stone-800/80 p-3.5 rounded-2xl border border-stone-700/60">
                  <span className="text-[11px] text-stone-400 block">1kg 기준 예상 기간</span>
                  <span className="text-xl font-bold text-amber-300 tabular-nums">
                    약 {calculations.daysFor1kg}일치
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs text-stone-400 block mb-2">우리 가족 추천 패키지</span>
                <div className="bg-stone-800 p-4 rounded-2xl border border-brand-green/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-brand-gold block">
                      {calculations.recommendedPackage.badge}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {calculations.recommendedPackage.name}
                    </span>
                    <span className="text-xs text-stone-300 block mt-0.5">
                      {calculations.recommendedPackage.price.toLocaleString()}원 (무료배송)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddRecommended}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shrink-0 ${
                      addedSuccess
                        ? 'bg-emerald-600 text-white'
                        : 'bg-brand-gold hover:bg-amber-600 text-stone-950 font-black'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>담김 완료!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>바로 담기</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="text-[11px] text-stone-400 leading-relaxed border-t border-stone-800 pt-3">
                * 250g씩 소분 지퍼백 포장되어 있어 필요한 분량만큼 꺼내고 남은 양은 냉동실(-18℃)에 바로 보관하시면 1년간 신선함이 유지됩니다.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
