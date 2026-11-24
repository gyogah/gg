import React, { useState } from 'react';
import { X, Sparkles, Send, HelpCircle, Bot, User, CheckCircle } from 'lucide-react';

interface SmartQnAModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QAHistory {
  question: string;
  answer: string;
}

export const SmartQnAModal: React.FC<SmartQnAModalProps> = ({ isOpen, onClose }) => {
  const [inputQuestion, setInputQuestion] = useState('');
  const [history, setHistory] = useState<QAHistory[]>([
    {
      question: '임산부나 유아도 은행을 먹어도 되나요?',
      answer:
        '만 3세 이하 영유아 및 임산부는 은행 섭취를 삼가시는 것을 권장합니다. 은행에는 신경 전달 물질에 작용하는 메틸피리독신(MPN) 성분이 소량 함유되어 있어, 간 기능과 신진대사가 완성되지 않은 영유아에게는 소량으로도 소화 장애나 경련을 유발할 수 있습니다. 성인은 하루 10~15알, 만 3세~12세 어린이는 3~5알 이내로 반드시 100% 가열 조리 후 섭취해 주세요.',
    },
  ]);

  const presetQuestions = [
    '은행 특유의 냄새가 왜 안 나나요?',
    '볶을 때 소금은 언제 뿌려야 제일 맛있나요?',
    '냉동 은행은 해동 후 조리해야 하나요?',
    '은행이 왜 맑은 옥빛(초록빛)인가요?',
    '강아지나 고양이가 먹어도 되나요?',
  ];

  if (!isOpen) return null;

  const handleAsk = (q: string) => {
    const questionText = q.trim();
    if (!questionText) return;

    let ans =
      '햇은행은 영하 18도 냉동 보관 시 최대 1년간 신선함과 쫀득함이 유지됩니다. 조리 시에는 별도의 해동 없이 냉동 상태 그대로 프라이팬이나 에어프라이어에 3~5분간 가열하시면 속까지 촉촉하게 익습니다.';

    if (questionText.includes('냄새')) {
      ans =
        '보물은행의 햇은행은 독성 냄새와 악취를 유발하는 외종피(바깥 물컹한 과육)와 떫은 속껍질을 100% 특허 미세 탈곡 기술로 분리한 후, 150m 천연 암반수 3회 버블 수류 세척을 거쳤기 때문에 불쾌한 은행 냄새가 전혀 나지 않고 향긋하고 고소한 향만 남습니다.';
    } else if (questionText.includes('소금') || questionText.includes('타이밍')) {
      ans =
        '소금은 불을 끄기 직전 또는 불을 끈 직후에 뿌리시는 것이 가장 좋습니다! 조리 초반에 소금을 넣으면 삼투압으로 인해 은행 내부의 수분이 빠져나가 질겨질 수 있습니다. 중약불에서 은행이 투명한 옥빛으로 쫀득하게 익었을 때 불을 끄고 꽃소금이나 허브솔트를 솔솔 버무려주시면 최고의 식감이 완성됩니다.';
    } else if (questionText.includes('해동')) {
      ans =
        '해동하지 마시고 냉동 상태 그대로 바로 조리하세요! 해동을 거치면 세포벽에서 수분이 빠져나와 쫀득함이 줄어듭니다. 얼어있는 상태 그대로 기름 두른 팬이나 에어프라이어에 넣으시면 급속 가열되면서 겉은 바삭하고 속은 찰떡처럼 쫄깃하게 유지됩니다.';
    } else if (questionText.includes('옥빛') || questionText.includes('초록')) {
      ans =
        '신선한 햇은행은 엽록소(클로로필)와 플라보노이드가 풍부하여 가열 시 영롱하고 투명한 옥빛(에메랄드빛)을 띱니다. 묵은 은행이나 산패된 은행은 누렇게 변색되고 딱딱해지지만, 당일 수확·저온 포장된 보물은행은 갓 딴 햇것의 맑은 초록빛을 그대로 유지합니다.';
    } else if (questionText.includes('강아지') || questionText.includes('고양이') || questionText.includes('반려')) {
      ans =
        '반려견이나 반려묘에게는 절대로 은행을 주시면 안 됩니다! 개와 고양이는 은행의 징코톡신(메틸피리독신) 성분을 분해하는 효소가 부족하여 구토, 설사, 호흡곤란, 중독 증상을 일으킬 수 있으므로 반려동물의 손이 닿지 않는 곳에 보관해 주세요.';
    }

    setHistory((prev) => [...prev, { question: questionText, answer: ans }]);
    setInputQuestion('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-stone-900">
                햇은행 스마트 Q&A 상담소
              </h3>
              <span className="text-xs text-stone-500">
                영양학 & 농학 기반 실시간 조리·보관 궁금증 해결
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

        {/* Quick Chips */}
        <div className="py-3 border-b border-stone-100 shrink-0">
          <span className="text-[11px] font-bold text-stone-500 block mb-1.5">
            자주 묻는 추천 질문:
          </span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {presetQuestions.map((pq, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAsk(pq)}
                className="px-3 py-1 bg-stone-100 hover:bg-amber-100 hover:text-amber-950 text-stone-700 text-[11px] rounded-lg font-medium whitespace-nowrap transition-colors"
              >
                {pq}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex items-start justify-end gap-2">
                <div className="bg-brand-green text-white p-3 rounded-2xl rounded-tr-none text-xs max-w-sm">
                  {item.question}
                </div>
                <div className="w-6 h-6 rounded-full bg-stone-200 flex items-center justify-center text-stone-700 shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-green text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-[#FAF7F0] text-stone-800 p-3.5 rounded-2xl rounded-tl-none border border-brand-green/15 text-xs leading-relaxed max-w-md">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Question Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(inputQuestion);
          }}
          className="pt-3 border-t border-stone-200 flex gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            placeholder="궁금한 내용을 입력해 주세요 (예: 하루 섭취량, 보관법 등)"
            className="flex-1 px-4 py-2.5 bg-stone-50 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
          />
          <button
            type="submit"
            className="px-4 py-2.5 bg-brand-green hover:bg-brand-darkgreen text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>질문</span>
          </button>
        </form>
      </div>
    </div>
  );
};
