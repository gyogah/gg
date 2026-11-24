import React, { useState } from 'react';
import { X, Star, Upload, Check } from 'lucide-react';
import { ReviewItem } from '../types';
import { GINKGO_IMAGES } from '../data/ginkgoData';

interface ReviewWriteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: ReviewItem) => void;
}

export const ReviewWriteModal: React.FC<ReviewWriteModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview,
}) => {
  const [rating, setRating] = useState(5);
  const [author, setAuthor] = useState('');
  const [packageBought, setPackageBought] = useState('100% 국산 깐 햇은행 1kg');
  const [content, setContent] = useState('');
  const [includePhoto, setIncludePhoto] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: author.length > 2 ? `${author[0]}*${author.slice(-1)}` : `${author[0]}*`,
      rating,
      date: new Date().toLocaleDateString('ko-KR').slice(0, -1),
      packageBought,
      content,
      helpfulCount: 0,
      hasPhoto: includePhoto,
      photoUrl: includePhoto ? GINKGO_IMAGES.skewers : undefined,
    };

    onSubmitReview(newReview);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div>
            <h3 className="text-lg font-black text-stone-900">구매 후기 작성</h3>
            <span className="text-xs text-stone-500">솔직한 구매 경험을 공유해 주세요</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pt-5 space-y-5">
          {/* Star Rating */}
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-stone-700 block">상품 만족도 평가</span>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-2xl transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                작성자 성함 *
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="예: 김민지"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                구매한 상품 옵션
              </label>
              <select
                value={packageBought}
                onChange={(e) => setPackageBought(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green bg-white"
              >
                <option value="100% 국산 깐 햇은행 500g">100% 국산 깐 햇은행 500g</option>
                <option value="100% 국산 깐 햇은행 1kg">100% 국산 깐 햇은행 1kg</option>
                <option value="공주 계룡산 특대과 왕은행 선물세트 1.2kg">공주 계룡산 특대과 왕은행 선물세트 1.2kg</option>
                <option value="햇은행 1kg + 3종 수제 시즈닝 솔트 세트">햇은행 1kg + 3종 수제 시즈닝 솔트 세트</option>
                <option value="[B2B 업소용] 깐 햇은행 5kg 대용량 벌크">[B2B 업소용] 깐 햇은행 5kg 대용량 벌크</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                후기 내용 *
              </label>
              <textarea
                required
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="신선도, 맛, 껍질 탈곡 상태, 배송 등에 대한 솔직한 후기를 작성해 주세요."
                className="w-full p-3.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green resize-none"
              />
            </div>

            {/* Photo Attachment Simulator */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200">
              <label className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePhoto}
                  onChange={(e) => setIncludePhoto(e.target.checked)}
                  className="rounded border-stone-300 text-brand-green focus:ring-brand-green"
                />
                <span className="flex items-center gap-1.5 font-medium">
                  <Upload className="w-3.5 h-3.5 text-brand-green" />
                  <span>요리/상품 사진 함께 등록 (포토 후기)</span>
                </span>
              </label>
              <span className="text-[11px] text-brand-darkgreen font-semibold">
                +1,000P 적립
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-brand-green hover:bg-brand-darkgreen text-white font-bold rounded-xl text-sm transition-colors shadow-md"
          >
            후기 등록 완료
          </button>
        </form>
      </div>
    </div>
  );
};
