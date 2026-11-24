import React from 'react';
import { ShieldCheck, Leaf, Snowflake, CheckCircle, Clock, Droplets, PackageCheck, Award } from 'lucide-react';
import { GINKGO_IMAGES } from '../data/ginkgoData';

interface StoryAndProcessSectionProps {
  onOpenCertModal: () => void;
}

export const StoryAndProcessSection: React.FC<StoryAndProcessSectionProps> = ({
  onOpenCertModal,
}) => {
  return (
    <>
      {/* BRAND STORY & USP SECTION */}
      <section id="story" className="py-24 bg-white relative border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2 text-balance break-keep">
              기존 은행의 번거로움은 모두 덜어내고,<br />
              <span className="text-brand-green">보물은행</span>만의 신선한 알맹이만 담았습니다
            </h2>
            <p className="text-stone-600 mt-4 text-sm sm:text-base leading-relaxed break-keep">
              망치로 두드리고 손질하느라 손에 냄새 배는 수고는 이제 그만.
              <br />
              봉지만 열어 프라이팬이나 에어프라이어에 3분만 돌리면 고소한 제철 햇은행 요리가 완성됩니다.
            </p>
          </div>

          {/* 3 Core Value Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {/* Card 1 */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 lg:p-8 border border-brand-green/15 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green mb-6 shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-base lg:text-xl font-bold text-stone-900 mb-3 whitespace-nowrap">
                100% 완전 껍질 탈곡
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-5 flex-1 break-keep">
                도구나 망치 없이 바로 요리하세요. 독성 냄새를 유발하는 겉껍질은 물론 떫은맛을 내는 속껍질까지 완벽하게 분리하여 배송합니다.
              </p>
              <div className="bg-white/90 p-3.5 rounded-xl text-xs text-brand-darkgreen font-semibold flex items-center gap-2 border border-brand-green/15 mt-auto min-h-[56px] xl:min-h-[46px]">
                <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                <span>손질 시간 0분 · 음식물 쓰레기 0g</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 lg:p-8 border border-brand-green/15 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center text-brand-gold mb-6 shrink-0">
                <Leaf className="w-7 h-7" />
              </div>
              <h3 className="text-base lg:text-xl font-bold text-stone-900 mb-3 whitespace-nowrap">
                무농약 친환경 수확
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-5 flex-1">
                충남 공주 계룡산 자락의 청정 자연에서 인공 농약 없이 햇살과 청정 바람으로 길러낸 건강하고 깨끗한 100% 국산 친환경 원물입니다.
              </p>
              <div className="bg-white/90 p-3.5 rounded-xl text-xs text-brand-darkgreen font-semibold flex items-center gap-2 border border-brand-gold/20 mt-auto min-h-[56px] xl:min-h-[46px]">
                <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                <span>국립농산물품질관리원 무농약 인증 100%</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FAF7F0] rounded-3xl p-6 lg:p-8 border border-brand-green/15 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="w-14 h-14 bg-amber-600/10 rounded-2xl flex items-center justify-center text-brand-amber mb-6 shrink-0">
                <Snowflake className="w-7 h-7" />
              </div>
              <h3 className="text-base lg:text-xl font-bold text-stone-900 mb-3 whitespace-nowrap">
                당일 탈피 저온 포장
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed mb-5 flex-1 break-keep">
                수확 당일 탈곡 후 즉시 5℃ 이하 저온 신선 지퍼 소포장 체계로 수분을 꽉 잡아 갓 수확했을 때의 탱글탱글하고 쫀득한 찰기를 유지합니다.
              </p>
              <div className="bg-white/90 p-3.5 rounded-xl text-xs text-brand-darkgreen font-semibold flex items-center gap-2 border border-brand-amber/20 mt-auto min-h-[56px] xl:min-h-[46px]">
                <CheckCircle className="w-4 h-4 text-brand-amber shrink-0" />
                <span>신선 콜드체인 우체국 당일 특송</span>
              </div>
            </div>
          </div>

          {/* Farm Spotlight Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <img
              src={GINKGO_IMAGES.farm}
              alt="충남 공주 친환경 은행나무 과수원"
              className="w-full h-80 sm:h-96 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/60 to-transparent flex items-center p-8 sm:p-12">
              <div className="max-w-xl text-white space-y-4">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                  Our Orchard
                </span>
                <h3 className="text-2xl sm:text-3xl font-black leading-snug break-keep">
                  충남 공주 계룡산 자락에서<br />
                  30년간 대를 이어 가꿔온 친환경 과수원
                </h3>
                <p className="text-sm text-stone-200 leading-relaxed">
                  비옥한 황토와 일교차가 큰 분지 기후는 은행 알맹이를 더욱 단단하고 달착지근하게 만듭니다.
                  <br />
                  자연 암반수로 씻어내어 맑고 깨끗한 옥빛 황금 햇은행을 정직하게 전해드립니다.
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <button
                    onClick={onOpenCertModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-stone-900 hover:bg-amber-100 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <Award className="w-4 h-4 text-brand-green" />
                    <span>친환경 무농약 인증서 확인</span>
                  </button>
                  <span className="text-xs text-stone-300">
                    인증번호: 제 13300-482호
                  </span>
                </div>
              </div>
            </div>
            <span className="absolute bottom-3 right-4 text-[10px] text-white/75">
              AI 생성 이미지
            </span>
          </div>
        </div>
      </section>

      {/* 4-STEP QUALITY PROCESS SECTION */}
      <section id="process" className="py-24 bg-[#FAF7F0] border-b border-brand-green/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase">
              Clean Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2 text-balance">
              수확부터 식탁까지,<br />
              한 알도 소홀함 없는 4단계 안심 위생 공정
            </h2>
            <p className="text-stone-600 mt-3 text-sm">
              엄격한 위생 시설에서 청정 암반수와 특허 미세 탈곡으로 정성껏 손질합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white p-7 rounded-3xl border border-stone-200 shadow-sm relative hover:-translate-y-1 transition-all">
              <span className="absolute top-5 right-5 text-4xl font-black text-stone-200/80">01</span>
              <div className="w-12 h-12 bg-brand-green text-white rounded-2xl flex items-center justify-center font-bold mb-5 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg text-stone-900 mb-2">당일 수확 및 규격 선별</h4>
              <p className="text-xs text-stone-600 leading-relaxed break-keep">
                가장 알이 굵고 알맞게 익은 최상급 햇은행만을 아침 일찍 과수원에서 1차 선별 수확합니다.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-7 rounded-3xl border border-stone-200 shadow-sm relative hover:-translate-y-1 transition-all">
              <span className="absolute top-5 right-5 text-4xl font-black text-stone-200/80">02</span>
              <div className="w-12 h-12 bg-brand-green text-white rounded-2xl flex items-center justify-center font-bold mb-5 shadow-sm">
                <PackageCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg text-stone-900 mb-2 break-keep">
                무상해 특허
                <br />
                미세 탈곡
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed break-keep">
                알맹이 파손 없이 딱딱한 외피와 얇은 속껍질을 정밀하게 분리하여 매끈한 속살만 남깁니다.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-7 rounded-3xl border border-stone-200 shadow-sm relative hover:-translate-y-1 transition-all">
              <span className="absolute top-5 right-5 text-4xl font-black text-stone-200/80">03</span>
              <div className="w-12 h-12 bg-brand-green text-white rounded-2xl flex items-center justify-center font-bold mb-5 shadow-sm">
                <Droplets className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg text-stone-900 mb-2 break-keep">
                3회 암반수
                <br />
                버블 세척
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed break-keep">
                지하 150m 청정 암반수의 미세 버블 수류로 잔여 과육과 특유의 냄새를 완전히 세척합니다.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-7 rounded-3xl border border-stone-200 shadow-sm relative hover:-translate-y-1 transition-all">
              <span className="absolute top-5 right-5 text-4xl font-black text-stone-200/80">04</span>
              <div className="w-12 h-12 bg-brand-green text-white rounded-2xl flex items-center justify-center font-bold mb-5 shadow-sm">
                <Snowflake className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg text-stone-900 mb-2">진공 소포장 & 콜드체인</h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                신선도를 지키는 250g 지퍼백 소포장 후 아이스팩과 함께 전용 보냉 박스로 당일 출고합니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
