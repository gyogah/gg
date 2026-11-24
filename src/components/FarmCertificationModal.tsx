import React, { useState } from 'react';
import { X, Award, ShieldCheck, CheckCircle2, FileText } from 'lucide-react';

interface FarmCertificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FarmCertificationModal: React.FC<FarmCertificationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'pesticide' | 'residue' | 'water'>('pesticide');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-brand-green" />
            <div>
              <h3 className="text-lg font-black text-stone-900">
                품질 인증 및 공인 시험성적서
              </h3>
              <span className="text-xs text-stone-500">
                100% 충남 공주산 친환경 햇은행 품질 검증 내역
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Selector Tabs */}
        <div className="flex gap-2 border-b border-stone-200 pb-2 overflow-x-auto">
          {[
            { id: 'pesticide', label: '친환경 무농약 인증서' },
            { id: 'residue', label: '잔류농약 463종 불검출' },
            { id: 'water', label: '암반수 수질적합 성적서' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Certificate Display Card */}
        <div className="bg-[#FAF7F0] p-6 rounded-2xl border-2 border-dashed border-brand-green/30 space-y-4">
          {activeTab === 'pesticide' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-brand-green/20 pb-3">
                <span className="text-xs font-mono font-bold text-brand-darkgreen">
                  제 13300-482호
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-green text-white">
                  적합 (인증 유효)
                </span>
              </div>
              <div className="text-center py-2 space-y-1">
                <span className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                  국립농산물품질관리원 공인
                </span>
                <h4 className="text-xl font-black text-stone-900">
                  친환경 무농약농산물 인증서
                </h4>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2 text-stone-700">
                <div className="flex justify-between">
                  <span className="text-stone-500">인증 품목</span>
                  <span className="font-bold text-stone-900">은행 (Ginkgo Biloba)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">생산자 / 생산단체</span>
                  <span className="font-bold text-stone-900">보물은행 농업회사법인</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">생산지 소재지</span>
                  <span className="font-bold text-stone-900">충청남도 공주시 계룡면 청정길 104</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">재배 면적</span>
                  <span className="font-bold text-stone-900">24,500 ㎡ (약 7,400평)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">인증 유효기간</span>
                  <span className="font-bold text-brand-green">2026.09.01 ~ 2028.08.31</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'residue' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-brand-green/20 pb-3">
                <span className="text-xs font-mono font-bold text-brand-darkgreen">
                  KAFRI-2026-N4920
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-amber text-white">
                  463종 전항목 불검출
                </span>
              </div>
              <div className="text-center py-2 space-y-1">
                <span className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                  한국농업기술진흥원 시험분석원
                </span>
                <h4 className="text-xl font-black text-stone-900">
                  잔류농약 다성분 시험분석 성적서
                </h4>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2 text-stone-700">
                <div className="flex justify-between">
                  <span className="text-stone-500">검사 대상</span>
                  <span className="font-bold text-stone-900">2026년 공주산 깐 햇은행 원물</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">분석 시험법</span>
                  <span className="font-bold text-stone-900">식품공전 농약 잔류 다성분 분석법 (LC-MS/MS, GC-MS/MS)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">검사 항목 수</span>
                  <span className="font-bold text-stone-900">총 463개 농약 화학성분</span>
                </div>
                <div className="flex justify-between border-t border-stone-100 pt-2 font-bold text-brand-darkgreen">
                  <span>종합 검사 판정</span>
                  <span className="text-emerald-700 text-sm">전 항목 불검출 (ND: Not Detected)</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'water' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-brand-green/20 pb-3">
                <span className="text-xs font-mono font-bold text-brand-darkgreen">
                  GW-WATER-26801
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-green text-white">
                  먹는물 수질 적합
                </span>
              </div>
              <div className="text-center py-2 space-y-1">
                <span className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                  공주시 보건환경연구원
                </span>
                <h4 className="text-xl font-black text-stone-900">
                  지하 150m 청정 암반수 수질검사서
                </h4>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2 text-stone-700">
                <div className="flex justify-between">
                  <span className="text-stone-500">수원지 구분</span>
                  <span className="font-bold text-stone-900">계룡산 화강암층 천연 암반관정 (심도 150m)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">용도</span>
                  <span className="font-bold text-stone-900">햇은행 3단계 버블 수류 세척용수</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">대장균군 및 중금속 (납, 비소 등)</span>
                  <span className="font-bold text-emerald-700">전 항목 불검출 (기준치 이하 적합)</span>
                </div>
                <div className="flex justify-between border-t border-stone-100 pt-2 font-bold text-brand-darkgreen">
                  <span>수질 적합 여부</span>
                  <span className="text-emerald-700 text-sm">먹는물 음용 수질 기준 100% 적합</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
