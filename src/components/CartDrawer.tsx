import React, { useState } from 'react';
import { X, Trash2, ArrowRight, Tag, ShieldCheck, Truck, Sparkles, Crown, Coins } from 'lucide-react';
import { CartItem, UserAccount } from '../types';
import { getTierBySpent } from '../data/ginkgoData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onProceedCheckout: () => void;
  couponUnlocked: boolean;
  user: UserAccount;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
  couponUnlocked,
  user,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedManualCoupon, setAppliedManualCoupon] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<string>('');

  if (!isOpen) return null;

  const currentTier = getTierBySpent(user.totalSpent);

  // Calculate pricing
  const subtotal = cartItems.reduce((sum, item) => {
    const addonsCost = item.selectedAddons.reduce((s, a) => s + a.price, 0);
    return sum + (item.packageItem.price + addonsCost) * item.quantity;
  }, 0);

  const tierDiscount = user.isLoggedIn && currentTier.discountRate > 0
    ? Math.floor((subtotal * currentTier.discountRate) / 100)
    : 0;
  const discountFromHarvest = couponUnlocked ? 2000 : 0;
  const totalDiscount = discountFromHarvest + appliedManualCoupon + tierDiscount;
  const shippingFee = 0; // All orders have free fresh cold-chain shipping!
  const finalTotal = Math.max(0, subtotal - totalDiscount + shippingFee);
  const expectedPoints = Math.floor(finalTotal / 100);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'GINKGO2026' || couponCode.trim() === '햇은행') {
      setAppliedManualCoupon(3000);
      setCouponMessage('🎉 3,000원 특별 할인 쿠폰이 적용되었습니다!');
    } else {
      setCouponMessage('⚠️ 유효하지 않은 쿠폰 코드입니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-[#FAF7F0]">
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-stone-900">장바구니</span>
              <span className="text-xs bg-brand-green text-white font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}개
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Delivery perk banner */}
          <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200/60 flex items-center gap-2 text-xs text-amber-900 font-semibold">
            <Truck className="w-4 h-4 text-brand-green shrink-0" />
            <span>오늘 주문 시 충남 공주 산지직송 무료배송 출발!</span>
          </div>

          {/* Items List */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto">
                  <Tag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-stone-800">장바구니가 비어 있습니다</h4>
                <p className="text-xs text-stone-500">
                  신선한 100% 국산 햇은행 패키지를 담아보세요.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-4 py-2 bg-brand-green text-white text-xs font-bold rounded-xl"
                >
                  상품 보러가기
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const addonsPrice = item.selectedAddons.reduce((s, a) => s + a.price, 0);
                const itemTotal = (item.packageItem.price + addonsPrice) * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border border-stone-200 bg-[#FAF7F0]/40 space-y-3"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.packageItem.imageUrl}
                        alt={item.packageItem.name}
                        className="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-stone-900 truncate">
                          {item.packageItem.name}
                        </h4>
                        <span className="text-[11px] text-stone-500 block">
                          {item.packageItem.weightText}
                        </span>
                        <span className="text-xs font-black text-brand-darkgreen block mt-1 tabular-nums">
                          {itemTotal.toLocaleString()}원
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-red-500 p-1"
                        title="삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Selected Addons */}
                    {item.selectedAddons.length > 0 && (
                      <div className="bg-white p-2.5 rounded-xl border border-stone-200 text-[11px] space-y-1">
                        <span className="text-stone-400 font-semibold block">선택 추가 옵션:</span>
                        {item.selectedAddons.map((addon) => (
                          <div key={addon.id} className="flex justify-between text-stone-700">
                            <span>+ {addon.name}</span>
                            <span className="font-semibold tabular-nums">
                              +{addon.price.toLocaleString()}원
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quantity Stepper */}
                    <div className="flex items-center justify-between border-t border-stone-200 pt-2">
                      <span className="text-xs text-stone-500">수량 변경:</span>
                      <div className="flex items-center bg-white border border-stone-300 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 text-xs font-bold text-stone-700 hover:bg-stone-100"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-stone-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 text-xs font-bold text-stone-700 hover:bg-stone-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Coupon Box */}
            {cartItems.length > 0 && (
              <div className="pt-2">
                <div className="bg-white p-4 rounded-2xl border border-stone-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-brand-green" />
                      <span>할인 쿠폰 적용</span>
                    </span>
                    {couponUnlocked && (
                      <span className="text-[11px] font-bold text-brand-amber flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>수확 2,000원 자동 적용됨</span>
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="코드 입력 (예: GINKGO2026)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-brand-green uppercase"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-3 py-2 bg-stone-800 text-white rounded-xl text-xs font-bold hover:bg-stone-900 transition-colors"
                    >
                      적용
                    </button>
                  </div>
                  {couponMessage && (
                    <span className="text-[11px] font-medium block text-brand-darkgreen">
                      {couponMessage}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-stone-200 bg-[#FAF7F0] space-y-4">
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>상품 주문 금액</span>
                  <span className="tabular-nums font-semibold text-stone-900">
                    {subtotal.toLocaleString()}원
                  </span>
                </div>
                {tierDiscount > 0 && (
                  <div className="flex justify-between text-brand-darkgreen font-semibold">
                    <span className="flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{currentTier.name} 등급 할인 ({currentTier.discountRate}%)</span>
                    </span>
                    <span className="tabular-nums">-{tierDiscount.toLocaleString()}원</span>
                  </div>
                )}
                {(discountFromHarvest + appliedManualCoupon) > 0 && (
                  <div className="flex justify-between text-brand-amber font-semibold">
                    <span>쿠폰 할인 혜택</span>
                    <span className="tabular-nums">
                      -{(discountFromHarvest + appliedManualCoupon).toLocaleString()}원
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>신선 배송비 (우체국택배)</span>
                  <span className="text-emerald-700 font-bold">무료 (0원)</span>
                </div>
                <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                  <span>최종 결제 금액</span>
                  <span className="text-xl text-brand-amber tabular-nums">
                    {finalTotal.toLocaleString()}원
                  </span>
                </div>
                {user.isLoggedIn && (
                  <div className="flex justify-between items-center text-[11px] text-brand-green font-semibold pt-0.5">
                    <span className="flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" />
                      <span>적립 예정 포인트 (100원당 1P)</span>
                    </span>
                    <span className="tabular-nums">+{expectedPoints.toLocaleString()} P</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onProceedCheckout}
                className="w-full py-4 bg-brand-green hover:bg-brand-darkgreen text-white font-black text-sm rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>주문서 작성하고 결제하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                <span>농가 산지직송 100% 신선 안심 보장제 실시</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
