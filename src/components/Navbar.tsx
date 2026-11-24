import React, { useState, useEffect } from 'react';
import { ShoppingBag, Truck, User, Menu, X } from 'lucide-react';
import { CartItem, UserAccount } from '../types';
import { GINKGO_IMAGES, getTierBySpent } from '../data/ginkgoData';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenLookup: () => void;
  onOpenMyPage: () => void;
  user: UserAccount;
}

const MOBILE_NAV_LINKS = [
  { href: '#story', label: '스토리' },
  { href: '#process', label: '위생공정' },
  { href: '#products', label: '상품' },
  { href: '#recipes', label: '레시피' },
  { href: '#calculator', label: '섭취량' },
  { href: '#reviews', label: '후기·FAQ' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  onOpenCart,
  onOpenLookup,
  onOpenMyPage,
  user,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const currentTier = getTierBySpent(user.totalSpent);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMobileAction = (action: () => void) => {
    setIsMobileMenuOpen(false);
    action();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F0]/90 backdrop-blur-md border-b border-brand-green/15 transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Treasure Chest Logo & Wordmark */}
        <a href="#" className="flex items-center gap-2 group whitespace-nowrap shrink-0">
          <div className="h-10 w-[60px] sm:h-11 sm:w-[66px] rounded-lg flex items-center justify-center overflow-hidden shrink-0">
            <img
              src={GINKGO_IMAGES.logo}
              alt="보물은행 로고 - 은행이 가득 담긴 보물상자"
              className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-black tracking-tight text-brand-darkgreen leading-tight">
              보물은행
            </span>
            <span className="hidden sm:block text-[10px] text-brand-lightgreen font-medium tracking-wider">
              충남 공주 100% 국산 햇은행
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-stone-700">
          <a href="#story" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            스토리
          </a>
          <a href="#process" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            위생공정
          </a>
          <a href="#products" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            상품
          </a>
          <a href="#recipes" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            레시피
          </a>
          <a href="#calculator" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            섭취량
          </a>
          <a href="#reviews" className="hover:text-brand-green transition-colors whitespace-nowrap shrink-0">
            후기·FAQ
          </a>
        </nav>

        {/* Zone 3: Desktop Actions + Mobile Hamburger Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenMyPage}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-800 bg-amber-100/80 hover:bg-amber-200/80 border border-amber-300/70 rounded-xl transition-all whitespace-nowrap shrink-0"
            title="마이페이지 (포인트, 등급 혜택, 주문/환불)"
          >
            <User className="w-4 h-4 text-brand-darkgreen shrink-0" />
            {user.isLoggedIn ? (
              <span>
                마이페이지 · {currentTier.name}
              </span>
            ) : (
              <span>로그인 · 마이페이지</span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLookup}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 hover:text-brand-green hover:bg-stone-100/70 rounded-xl transition-all whitespace-nowrap shrink-0"
            title="주문 번호 또는 휴대폰 번호로 배송 조회"
          >
            <Truck className="w-4 h-4 text-brand-green shrink-0" />
            <span>배송조회</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="hidden md:flex relative items-center gap-1.5 px-4 py-2.5 bg-brand-green hover:bg-brand-darkgreen text-white text-sm font-semibold rounded-2xl shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>장바구니</span>
            {totalItemCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-brand-amber text-white text-[11px] font-bold flex items-center justify-center -mr-0.5">
                {totalItemCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden relative inline-flex items-center justify-center p-2.5 rounded-xl bg-white/90 hover:bg-stone-100 border border-brand-green/20 text-stone-800 shadow-sm transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-brand-darkgreen" />
            ) : (
              <Menu className="w-5 h-5 text-brand-darkgreen" />
            )}
            {!isMobileMenuOpen && totalItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-brand-amber text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {totalItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-20 bg-stone-900/25 backdrop-blur-[1px] z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="md:hidden relative z-50 bg-[#FAF7F0] border-t border-brand-green/10 border-b border-brand-green/20 shadow-xl px-4 py-4 space-y-4">
            {/* Primary Mobile Actions */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleMobileAction(onOpenCart)}
                className="w-full flex items-center justify-between px-4 py-3 bg-brand-green hover:bg-brand-darkgreen text-white text-sm font-bold rounded-2xl shadow-sm transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>장바구니</span>
                </span>
                {totalItemCount > 0 ? (
                  <span className="px-2 py-0.5 rounded-full bg-brand-amber text-white text-xs font-bold">
                    {totalItemCount}개
                  </span>
                ) : (
                  <span className="text-xs text-white/80 font-medium">보기</span>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenLookup)}
                  className="flex items-center justify-center gap-1.5 px-3 py-3 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold rounded-xl border border-stone-200 transition-colors"
                >
                  <Truck className="w-4 h-4 text-brand-green shrink-0" />
                  <span>택배현황 · 배송조회</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenMyPage)}
                  className="flex items-center justify-center gap-1.5 px-3 py-3 bg-amber-100/80 hover:bg-amber-200/80 text-stone-800 text-xs font-semibold rounded-xl border border-amber-300/70 transition-colors"
                >
                  <User className="w-4 h-4 text-brand-darkgreen shrink-0" />
                  <span>
                    {user.isLoggedIn ? `마이페이지 (${currentTier.name})` : '로그인 · 마이페이지'}
                  </span>
                </button>
              </div>
            </div>

            {/* Section Navigation Links */}
            <div className="pt-2 border-t border-brand-green/10">
              <p className="text-[11px] font-semibold text-stone-500 mb-2 px-1">바로가기</p>
              <div className="grid grid-cols-3 gap-2">
                {MOBILE_NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-center py-2 px-2 rounded-xl bg-white/80 hover:bg-brand-green/10 text-xs font-medium text-stone-700 hover:text-brand-darkgreen border border-stone-200/70 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
