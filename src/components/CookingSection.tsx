import React, { useState, useEffect, useRef } from 'react';
import { ChefHat, Timer, Play, Pause, RotateCcw, Sparkles, CheckCircle2, Flame, Volume2, ArrowRight } from 'lucide-react';
import { RECIPES_DATA } from '../data/ginkgoData';
import { RecipeItem } from '../types';

export const CookingSection: React.FC = () => {
  const [activeRecipeId, setActiveRecipeId] = useState<string>(RECIPES_DATA[0].id);
  const activeRecipe = RECIPES_DATA.find((r) => r.id === activeRecipeId) || RECIPES_DATA[0];

  // Digital Cooking Timer State
  const [timeLeft, setTimeLeft] = useState<number>(activeRecipe.timerSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerFinished, setTimerFinished] = useState<boolean>(false);

  // Audio Beep helper using Web Audio API
  const playBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      // Audio autoplay block fallback
    }
  };

  // Reset timer whenever recipe tab changes
  useEffect(() => {
    setTimeLeft(activeRecipe.timerSeconds);
    setTimerRunning(false);
    setTimerFinished(false);
  }, [activeRecipeId, activeRecipe.timerSeconds]);

  // Timer Tick
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && timeLeft === 0) {
      setTimerRunning(false);
      setTimerFinished(true);
      playBeep();
      setTimeout(playBeep, 400);
      setTimeout(playBeep, 800);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const handleToggleTimer = () => {
    if (timerFinished) {
      setTimeLeft(activeRecipe.timerSeconds);
      setTimerFinished(false);
      setTimerRunning(true);
    } else {
      setTimerRunning(!timerRunning);
    }
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerFinished(false);
    setTimeLeft(activeRecipe.timerSeconds);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progressPercent = ((activeRecipe.timerSeconds - timeLeft) / activeRecipe.timerSeconds) * 100;

  return (
    <section id="recipes" className="py-24 bg-white border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold mb-2">
              <ChefHat className="w-3.5 h-3.5 text-brand-amber" />
              <span>Ginkgo Culinary Guide</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2 text-balance border-[#000000]">
              초간단 3분 조리법부터
              <br />
              어떻게 먹어도 고소한 제철 은행 요리
            </h2>
          </div>

          {/* Recipe Select Tabs */}
          <div className="flex gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 scrollbar-none">
            {RECIPES_DATA.map((recipe) => (
              <button
                key={recipe.id}
                type="button"
                onClick={() => setActiveRecipeId(recipe.id)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  activeRecipeId === recipe.id
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                }`}
              >
                {recipe.title.split(' ')[0]} {recipe.title.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Content Panel */}
        <div className="bg-[#FAF7F0] rounded-3xl p-6 sm:p-10 border border-brand-green/15 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Image & Digital Timer Module (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-1.5">
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={activeRecipe.imageUrl}
                    alt={activeRecipe.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-brand-darkgreen">
                    {activeRecipe.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-medium text-white flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>조리시간 {activeRecipe.timeMinutes}분</span>
                  </div>
                </div>
                <span className="block text-right text-[10px] text-stone-400">
                  * 이미지 출처: AI 생성 연출 이미지
                </span>
              </div>

              {/* Digital Kitchen Timer Tool */}
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                    <Timer className="w-4 h-4 text-brand-green" />
                    <span>실시간 조리 타이머</span>
                  </span>
                  <span className="text-[11px] text-stone-500 flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5 text-brand-gold" />
                    <span>완료 시 알림음</span>
                  </span>
                </div>

                {/* Digital Clock Display */}
                <div className="bg-stone-900 text-white rounded-xl p-4 text-center relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 bottom-0 bg-brand-green/30 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                  <div className="relative z-10">
                    <span className="text-4xl sm:text-5xl font-mono font-black tracking-widest tabular-nums">
                      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </span>
                    {timerFinished && (
                      <span className="block text-xs text-amber-300 font-bold mt-1 animate-pulse">
                        🔔 조리가 완료되었습니다! 불을 끄고 즐기세요.
                      </span>
                    )}
                  </div>
                </div>

                {/* Timer Controls */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleToggleTimer}
                    className={`py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-white ${
                      timerRunning
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-brand-green hover:bg-brand-darkgreen'
                    }`}
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-4 h-4" />
                        <span>일시정지</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        <span>{timerFinished ? '다시 시작' : '타이머 시작'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetTimer}
                    className="py-2.5 px-4 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center gap-1.5 transition-colors border border-stone-200"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>초기화</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Recipe Instructions (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                  {activeRecipe.category} · 난이도: {activeRecipe.difficulty}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
                  {activeRecipe.title}
                </h3>
                <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                  {activeRecipe.description}
                </p>
              </div>

              {/* Ingredients */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200">
                <span className="text-xs font-bold text-stone-800 block mb-2">
                  준비 재료
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeRecipe.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-stone-50 text-stone-700 px-3 py-1.5 rounded-lg border border-stone-200 font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-stone-800 block">
                  조리 순서
                </span>
                {activeRecipe.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-white/70 p-3.5 rounded-xl border border-stone-200/80"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-green text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {step}
                    </span>
                  </div>
                ))}
              </div>

              {/* Chef Tip */}
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5 leading-relaxed">
                <Sparkles className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold">농부의 맛있는 꿀팁:</strong> {activeRecipe.chefTip}
                </div>
              </div>

              {/* CTA jump to order */}
              <div className="pt-2">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-green hover:text-brand-darkgreen group"
                >
                  <span>이 요리에 필요한 신선 햇은행 주문하러 가기</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
