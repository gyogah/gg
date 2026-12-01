import React from 'react';
import { Phone, Mail, Award, Truck, User } from 'lucide-react';
import { GINKGO_IMAGES } from '../data/ginkgoData';

interface FooterProps {
  onOpenCertModal: () => void;
  onOpenLookup: () => void;
  onOpenB2BModal: () => void;
  onOpenMyPage: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCertModal,
  onOpenLookup,
  onOpenB2BModal,
  onOpenMyPage,
}) => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16 text-xs border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top zone */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-stone-800 pb-8">
          <div className="flex items-center gap-3">
            <div className="h-11 w-[66px] rounded-xl bg-[#FAF7F0] flex items-center justify-center overflow-hidden p-0.5 shrink-0">
              <img
                src={GINKGO_IMAGES.logo}
                alt="보물은행 로고"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-white font-black text-lg block">
                보물은행 (Ginkgo Direct)
              </span>
              <span className="text-[11px] text-stone-400">
                100% 국산 충남 공주 친환경 깐 햇은행 산지직송
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold text-stone-300">
            <button
              type="button"
              onClick={onOpenMyPage}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <User className="w-3.5 h-3.5 text-amber-300" />
              <span>마이페이지 · 멤버십</span>
            </button>
            <button
              type="button"
              onClick={onOpenCertModal}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Award className="w-3.5 h-3.5 text-brand-green" />
              <span>품질 인증서 확인</span>
            </button>
            <button
              type="button"
              onClick={onOpenLookup}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Truck className="w-3.5 h-3.5 text-brand-green" />
              <span>주문/배송 조회</span>
            </button>
            <button
              type="button"
              onClick={onOpenB2BModal}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span>B2B 식당 대량구매 문의</span>
            </button>
            <a href="#reviews" className="hover:text-white transition-colors">
              고객 후기
            </a>
          </div>
        </div>

        {/* Middle zone: Company info & Customer center */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 leading-relaxed">
          <div className="md:col-span-8 space-y-2">
            <span className="text-stone-300 font-bold block mb-1">
              보물은행 농업회사법인 주식회사
            </span>
            <p>
              대표이사: 김보물 · 사업자등록번호: 314-81-00000 · 통신판매업신고: 제2026-충남공주-0123호
            </p>
            <p>
              사업장 소재지: 충청남도 공주시 계룡면 청정길 104 보물은행 과수원
            </p>
            <p>
              국립농산물품질관리원 친환경 무농약 인증 (제 13300-482호) · KAFRI 잔류농약 463종 불검출
            </p>
            <p className="text-stone-500 text-[11px] pt-2">
              © 2026 보물은행 Inc. All rights reserved. 100% 국내산 햇은행 산지직거래 공식 플랫폼.
            </p>
            <p className="text-stone-500 text-[11px] pt-1">
              아이디어 기획 · 컨셉 설계 및 상세 페이지 구성: 기획자
            </p>
            <p className="text-stone-500 text-[11px]">
              Credit: 본 프로토타입 페이지의 기획 보조 및 연출 이미지는 생성형 AI 도구를 활용하여 제작되었습니다.
            </p>
          </div>

          <div className="md:col-span-4 bg-stone-800/60 p-5 rounded-2xl border border-stone-800 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
              고객만족센터
            </span>
            <div className="text-2xl font-black text-white tabular-nums flex items-center gap-2">
              <Phone className="w-5 h-5 text-brand-green" />
              <span>1588-0000</span>
            </div>
            <p className="text-[11px] text-stone-400">
              운영시간: 평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00)<br />
              토/일/공휴일은 온라인 문의 및 주문 접수만 가능합니다.
            </p>
            <div className="pt-1 flex items-center gap-1.5 text-[11px] text-stone-300">
              <Mail className="w-3.5 h-3.5 text-stone-400" />
              <span>contact@bomulginkgo.kr</span>
            </div>
            <p className="pt-2 border-t border-stone-700/70 text-[11px] text-stone-400">
              본 고객센터 메일 주소와 전화번호는 모두 가상입니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
