import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Trees, Sparkles, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { GINKGO_IMAGES } from '../data/ginkgoData';

interface HeroSectionProps {
  harvestCount: number;
  onHarvestNut: (count: number) => void;
  onOpenCertModal: () => void;
  couponUnlocked: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  harvestCount,
  onHarvestNut,
  onOpenCertModal,
  couponUnlocked,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    class Particle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      gravity: number;
      bounce: number;
      rotation: number;
      vRot: number;
      isNut: boolean;
      color: string;
      opacity: number;
      isFading: boolean;
      isDead: boolean;

      constructor(x?: number, y?: number, isNut = true) {
        this.x = x ?? Math.random() * width;
        this.y = y ?? -20;
        this.size = isNut ? Math.random() * 7 + 9 : Math.random() * 9 + 11;
        this.vx = (Math.random() - 0.5) * 3;
        this.vy = Math.random() * 3 + 2.5;
        this.gravity = 0.16;
        this.bounce = 0.35;
        this.rotation = Math.random() * Math.PI * 2;
        this.vRot = (Math.random() - 0.5) * 0.05;
        this.isNut = isNut;
        this.color = isNut ? '#E5A93C' : '#4A5D2A';
        this.opacity = 1.0;
        this.isFading = false;
        this.isDead = false;
      }

      update() {
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.vRot;

        const floorY = height - 30;
        if (this.y + this.size >= floorY) {
          this.y = floorY - this.size;
          this.vy = -this.vy * this.bounce;
          this.vx *= 0.75;
          if (Math.abs(this.vy) < 0.6) {
            this.isFading = true;
          }
        }

        if (this.isFading) {
          this.opacity -= 0.015;
          if (this.opacity <= 0) {
            this.opacity = 0;
            this.isDead = true;
          }
        }
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.opacity <= 0) return;
        c.save();
        c.globalAlpha = this.opacity;
        c.translate(this.x, this.y);
        c.rotate(this.rotation);

        if (this.isNut) {
          c.beginPath();
          c.ellipse(0, 0, this.size, this.size * 0.72, 0, 0, Math.PI * 2);
          c.fillStyle = this.color;
          c.fill();
          c.strokeStyle = '#B66020';
          c.lineWidth = 1.5;
          c.stroke();

          // Highlight
          c.beginPath();
          c.arc(-this.size * 0.3, -this.size * 0.2, 2.5, 0, Math.PI * 2);
          c.fillStyle = 'rgba(255, 255, 255, 0.75)';
          c.fill();
        } else {
          // Leaf fan shape
          c.beginPath();
          c.moveTo(0, 0);
          c.arc(0, -this.size, this.size, -Math.PI * 0.7, -Math.PI * 0.3);
          c.closePath();
          c.fillStyle = this.color;
          c.fill();
        }
        c.restore();
      }
    }

    const particles: Particle[] = [];

    // Scroll listener for falling leaves/nuts
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - lastScrollY) > 20) {
        for (let i = 0; i < 2; i++) {
          particles.push(new Particle(Math.random() * width, Math.random() * 60, Math.random() > 0.35));
        }
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll);

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);
        if (p.isDead) {
          particles.splice(i, 1);
        }
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();

    // Attach tree shaking function to window for custom button trigger
    (window as any).__spawnGinkgoParticles = (amount = 25) => {
      for (let i = 0; i < amount; i++) {
        setTimeout(() => {
          particles.push(
            new Particle(
              Math.random() * width * 0.8 + width * 0.1,
              Math.random() * 60,
              Math.random() > 0.3
            )
          );
        }, i * 35);
      }
    };

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
      delete (window as any).__spawnGinkgoParticles;
    };
  }, []);

  const handleTreeShake = () => {
    setIsShaking(true);
    if ((window as any).__spawnGinkgoParticles) {
      (window as any).__spawnGinkgoParticles(24);
    }
    onHarvestNut(harvestCount + 6);
    setTimeout(() => setIsShaking(false), 800);
  };

  return (
    <section className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-amber-50/70 via-brand-cream to-brand-cream border-b border-brand-green/10">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-darkgreen font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full border border-brand-green/20">
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
              <span>2026년 충남 공주 햇은행 산지직송 당일 발송</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-900 leading-[1.15] tracking-tight text-balance">
              자연이 빚은 쫀득함<br />
              <span className="text-brand-green underline decoration-brand-gold/60 underline-offset-8">
                100%국산
              </span>{' '}
              프리미엄<br />
              햇은행
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 break-keep">
              손에 냄새 배고 번거로운 껍질 까기 없이
              <br />
              <strong className="text-stone-900 font-bold">
                완전 탈곡 및 3단계 암반수 세척
              </strong>
              을 거친 갓 털어낸 햇은행,
              <br className="xl:hidden" />{' '}
              저온 신선 지퍼백 포장으로
              <br className="hidden xl:inline" />{' '}
              식탁까지 전해드립니다.
            </p>

            {/* Interactive Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto bg-brand-amber hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-2xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center text-base sm:text-lg flex items-center justify-center gap-2"
              >
                <span>할인 혜택 받고 구매하기</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <button
                type="button"
                onClick={handleTreeShake}
                className={`w-full sm:w-auto border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white font-bold px-6 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm ${
                  isShaking ? 'animate-bounce' : ''
                }`}
              >
                <Trees className="w-5 h-5 text-brand-gold" />
                <span>은행나무 털기 체험 (클릭!)</span>
              </button>
            </div>

            {/* Harvest Gamification Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 text-xs text-stone-500 w-full lg:max-w-[555px] mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 rounded-lg border border-stone-200">
                <Sparkles className="w-4 h-4 text-brand-gold" />
                <span>
                  수확한 은행: <strong className="text-brand-amber font-bold">{harvestCount}알</strong>
                </span>
              </div>
              {couponUnlocked ? (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  첫 구매 2,000원 수확 감사 쿠폰이 발급되었습니다!
                </span>
              ) : (
                <span>은행나무를 털어 5알 이상 수확하면 2,000원 할인 쿠폰이 증정됩니다!</span>
              )}
            </div>

            {/* Trust Metrics */}
            <div className="pt-6 border-t border-stone-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-black text-brand-green tabular-nums">100%</div>
                <div className="text-xs text-stone-500 mt-0.5">충남 공주 무농약산</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-black text-brand-green tabular-nums">0g</div>
                <div className="text-xs text-stone-500 mt-0.5">껍질 쓰레기 0% 탈피</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-black text-brand-green tabular-nums">4.9 / 5.0</div>
                <div className="text-xs text-stone-500 mt-0.5">구매고객 실평점 (1,480건)</div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Certification Button */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-3xl p-4 bg-gradient-to-br from-amber-100/90 via-amber-200/50 to-stone-200/60 shadow-2xl border-4 border-white flex flex-col items-center justify-center overflow-hidden">
              <img
                src={GINKGO_IMAGES.hero}
                alt="노릇노릇 촉촉한 햇은행 구이"
                className="w-full h-full object-cover rounded-2xl shadow-inner transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-md border border-brand-gold/30 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-darkgreen block">
                    당일 탈곡 옥빛 햇은행
                  </span>
                  <span className="text-[11px] text-stone-500">
                    촉촉하고 쫀득한 가을의 보물
                  </span>
                </div>
                <button
                  onClick={onOpenCertModal}
                  className="px-3 py-1.5 bg-brand-green hover:bg-brand-darkgreen text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-sm transition-colors"
                >
                  <Award className="w-3.5 h-3.5 text-amber-200" />
                  <span>시험성적서</span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center gap-1 text-xs text-stone-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-green" />
                <span>국립농산물품질관리원 친환경 무농약 인증 (제13300-482호)</span>
              </div>
              <span className="text-[10px] text-stone-400">
                * 이미지 출처: AI 이미지 생성 도구로 제작된 연출 이미지
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
