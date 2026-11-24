import React, { useState } from 'react';
import { X, Building2, CheckCircle2, Phone, FileSpreadsheet, Package } from 'lucide-react';

interface B2BInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const B2BInquiryModal: React.FC<B2BInquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [bizName, setBizName] = useState('');
  const [repName, setRepName] = useState('');
  const [phone, setPhone] = useState('');
  const [bizNumber, setBizNumber] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState<'5kg' | '10kg' | '20kg' | '50kg+'>('10kg');
  const [requestSample, setRequestSample] = useState(true);
  const [memo, setMemo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getPricePerKg = () => {
    if (monthlyVolume === '5kg') return 22000;
    if (monthlyVolume === '10kg') return 21000;
    if (monthlyVolume === '20kg') return 19500;
    return 18500;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-brand-green" />
            <div>
              <h3 className="text-lg font-black text-stone-900">
                B2B 사업자 대량구매 & 샘플 신청
              </h3>
              <span className="text-xs text-stone-500">
                이자카야, 일식당, 한정식, 프랜차이즈 도매 직납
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

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-2xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-stone-900">
              상담 및 무료 샘플 접수 완료!
            </h4>
            <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
              입력해주신 연락처로 <strong>보물은행 B2B 도매 공급 단가표</strong>와 함께 <strong>테스트용 깐 햇은행 무료 샘플(300g)</strong>을 우체국 택배로 발송해 드립니다.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-brand-green text-white text-xs font-bold rounded-xl"
            >
              닫기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-5">
            {/* Wholesale Pricing Tier Preview */}
            <div className="bg-[#FAF7F0] p-4 rounded-2xl border border-brand-green/20 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-stone-900">선택 월 공급 예정량:</span>
                <span className="font-black text-brand-amber text-sm tabular-nums">
                  kg당 {getPricePerKg().toLocaleString()}원 (정상가 대비 최대 47% 할인)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
                {(['5kg', '10kg', '20kg', '50kg+'] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setMonthlyVolume(v)}
                    className={`py-2 rounded-xl font-bold border transition-all ${
                      monthlyVolume === v
                        ? 'bg-brand-green text-white border-brand-green shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  상호명 (매장명) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 슌 이자카야 강남점"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-brand-green"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  대표자 성함 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-brand-green"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  연락처 (휴대폰) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="010-0000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-brand-green"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  사업자등록번호 (선택)
                </label>
                <input
                  type="text"
                  placeholder="000-00-00000"
                  value={bizNumber}
                  onChange={(e) => setBizNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-brand-green"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                추가 문의 및 배송 요청 (용도, 규격 등)
              </label>
              <textarea
                rows={2}
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="예: 꼬치구이용 굵은 알 위주 납품 희망, 월 2회 분할 배송 문의 등"
                className="w-full p-3 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green resize-none"
              />
            </div>

            {/* Free Sample Check */}
            <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200/80 flex items-center justify-between text-xs text-amber-900">
              <label className="flex items-center gap-2 cursor-pointer font-bold">
                <input
                  type="checkbox"
                  checked={requestSample}
                  onChange={(e) => setRequestSample(e.target.checked)}
                  className="rounded border-stone-300 text-brand-green focus:ring-brand-green"
                />
                <span>매장 테스트용 깐 햇은행 무료 샘플(300g) 동봉 신청</span>
              </label>
              <span className="font-semibold text-brand-amber">무료 발송</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-brand-green hover:bg-brand-darkgreen text-white font-bold rounded-xl text-sm transition-colors shadow-md"
            >
              대량납품 상담 & 샘플 신청하기
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
