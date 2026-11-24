import React, { useState } from 'react';
import { Star, ThumbsUp, MessageSquarePlus, Search, ChevronDown, HelpCircle, CheckCircle, Sparkles } from 'lucide-react';
import { REVIEWS_DATA, FAQS_DATA } from '../data/ginkgoData';
import { ReviewItem, FAQItem } from '../types';

interface ReviewAndFAQSectionProps {
  reviews: ReviewItem[];
  onOpenWriteReview: () => void;
  onOpenQnAModal: () => void;
  onVoteHelpful: (reviewId: string) => void;
}

export const ReviewAndFAQSection: React.FC<ReviewAndFAQSectionProps> = ({
  reviews,
  onOpenWriteReview,
  onOpenQnAModal,
  onVoteHelpful,
}) => {
  // Reviews state
  const [reviewFilter, setReviewFilter] = useState<'all' | 'photo' | '5stars'>('all');

  // FAQ state
  const [faqCategory, setFaqCategory] = useState<string>('all');
  const [faqSearch, setFaqSearch] = useState<string>('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(FAQS_DATA[0].id);

  const filteredReviews = reviews.filter((r) => {
    if (reviewFilter === 'photo') return r.hasPhoto;
    if (reviewFilter === '5stars') return r.rating === 5;
    return true;
  });

  const filteredFaqs = FAQS_DATA.filter((f) => {
    const matchesCat = faqCategory === 'all' || f.category === faqCategory;
    const matchesSearch =
      faqSearch === '' ||
      f.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      f.answer.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <section id="reviews" className="py-24 bg-[#FAF7F0] border-b border-brand-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: CUSTOMER REVIEWS (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase">
                  Real Reviews
                </span>
                <h2 className="text-3xl font-extrabold text-stone-900 mt-2">
                  구매 고객 리얼 후기
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenWriteReview}
                className="px-4 py-2.5 bg-brand-green hover:bg-brand-darkgreen text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>후기 작성하기</span>
              </button>
            </div>

            {/* Rating Score Card */}
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <div className="text-4xl font-black text-stone-900 tabular-nums">4.9</div>
                <div className="flex text-amber-400 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-stone-500 mt-1 block">1,480+ 누적 평점</span>
              </div>

              <div className="border-l border-stone-200 pl-6 space-y-1 text-xs text-stone-600 flex-1">
                <div className="flex items-center justify-between">
                  <span>신선도 & 찰기</span>
                  <span className="font-bold text-stone-900">99% 만족</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>껍질 손질 편의성</span>
                  <span className="font-bold text-stone-900">100% 만족</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>우체국 배송 속도</span>
                  <span className="font-bold text-stone-900">98% 만족</span>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2">
              {[
                { id: 'all', label: '전체 후기' },
                { id: 'photo', label: '포토 후기' },
                { id: '5stars', label: '5점 만점' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    reviewFilter === tab.id
                      ? 'bg-stone-900 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Reviews List */}
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-stone-800">{rev.author}</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium">
                        구매자 인증
                      </span>
                    </div>
                    <span className="text-[11px] text-stone-400">{rev.date}</span>
                  </div>

                  <div className="text-[11px] text-stone-500 font-medium">
                    구매옵션: {rev.packageBought}
                  </div>

                  <p className="text-xs text-stone-700 leading-relaxed">{rev.content}</p>

                  {rev.hasPhoto && rev.photoUrl && (
                    <div className="w-24 h-24 rounded-xl overflow-hidden border border-stone-200 mt-2">
                      <img
                        src={rev.photoUrl}
                        alt="고객 포토 후기"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-[11px]">
                    <span className="text-stone-400">산지직송 수령 후기</span>
                    <button
                      type="button"
                      onClick={() => onVoteHelpful(rev.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-600 font-semibold border border-stone-200 transition-colors"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-stone-500" />
                      <span>도움돼요 ({rev.helpfulCount})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: FAQ ACCORDION (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase">
                  FAQ & Guide
                </span>
                <h2 className="text-3xl font-extrabold text-stone-900 mt-2">자주 묻는 질문</h2>
              </div>
              <button
                type="button"
                onClick={onOpenQnAModal}
                className="px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Sparkles className="w-4 h-4 text-brand-amber" />
                <span>스마트 Q&A 상담소</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="궁금한 내용을 검색해보세요 (예: 보관, 권장량, 냄새, 전자레인지)"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-brand-green"
              />
            </div>

            {/* Category filter tabs */}
            <div className="flex gap-1.5 flex-wrap">
              {['all', '보관/유통', '조리/섭취', '품질/인증', '배송/대량구매'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    faqCategory === cat
                      ? 'bg-brand-green text-white shadow-sm'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {cat === 'all' ? '전체' : cat}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = expandedFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full p-4 sm:p-5 text-left font-bold text-xs sm:text-sm text-stone-900 flex justify-between items-center hover:bg-stone-50 transition-colors"
                    >
                      <div className="flex items-center gap-2 pr-4">
                        <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold flex items-center justify-center shrink-0">
                          Q
                        </span>
                        <span>{faq.question}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-brand-green transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 text-xs text-stone-600 leading-relaxed border-t border-stone-100 bg-stone-50/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Support Banner */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-brand-green" />
                <div>
                  <span className="text-xs font-bold text-stone-900 block">
                    추가 문의사항이 있으신가요?
                  </span>
                  <span className="text-[11px] text-stone-500">
                    전화 상담: 1588-0000 (평일 09:00 ~ 18:00)
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenQnAModal}
                className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-lg transition-colors"
              >
                질문하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
