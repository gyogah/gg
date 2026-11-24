import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Copy, Check, Crown, Coins } from 'lucide-react';
import { CartItem, OrderRecord, UserAccount } from '../types';
import { getTierBySpent } from '../data/ginkgoData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  couponUnlocked: boolean;
  user: UserAccount;
  onOrderSuccess: (order: OrderRecord) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  couponUnlocked,
  user,
  onOrderSuccess,
}) => {
  const [name, setName] = useState(user.isLoggedIn ? user.name : '홍길동');
  const [phone, setPhone] = useState(user.isLoggedIn ? user.phone : '010-1234-5678');
  const [postalCode, setPostalCode] = useState('06236');
  const [address, setAddress] = useState('서울특별시 강남구 테헤란로 152');
  const [detailAddress, setDetailAddress] = useState('12층 1204호');
  const [deliveryDate, setDeliveryDate] = useState('당일 산지 즉시 출발 (익일 도착 보장)');
  const [memo, setMemo] = useState('문 앞에 놓아주시고 문자 남겨주세요.');
  const [paymentMethod, setPaymentMethod] = useState<'kakaopay' | 'tosspay' | 'naverpay' | 'card' | 'bank'>('kakaopay');
  const [needTaxInvoice, setNeedTaxInvoice] = useState(false);
  const [bizNumber, setBizNumber] = useState('');
  const [useAllPoints, setUseAllPoints] = useState(false);

  // Processing & Confirmed states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfirmedOrder(null);
      setUseAllPoints(false);
      if (user.isLoggedIn) {
        setName(user.name);
        setPhone(user.phone);
      }
    }
  }, [isOpen, user.isLoggedIn, user.name, user.phone]);

  if (!isOpen) return null;

  const currentTier = getTierBySpent(user.totalSpent);

  const subtotal = cartItems.reduce((sum, item) => {
    const addonsCost = item.selectedAddons.reduce((s, a) => s + a.price, 0);
    return sum + (item.packageItem.price + addonsCost) * item.quantity;
  }, 0);

  const tierDiscountAmount =
    user.isLoggedIn && currentTier.discountRate > 0
      ? Math.floor((subtotal * currentTier.discountRate) / 100)
      : 0;
  const discountAmount = couponUnlocked ? 2000 : 0;
  const afterDiscounts = Math.max(0, subtotal - discountAmount - tierDiscountAmount);
  const pointsUsed =
    user.isLoggedIn && useAllPoints ? Math.min(user.points, afterDiscounts) : 0;
  const shippingFee = 0;
  const totalAmount = Math.max(0, afterDiscounts - pointsUsed + shippingFee);
  const pointsEarned = user.isLoggedIn ? Math.floor(totalAmount / 100) : 0;

  const setPresetAddress = (zip: string, base: string, detail: string) => {
    setPostalCode(zip);
    setAddress(base);
    setDetailAddress(detail);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const randomOrderNum = `BO-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
      const randomTracking = `POST-6892-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder: OrderRecord = {
        orderNumber: randomOrderNum,
        orderDate: new Date().toLocaleDateString('ko-KR'),
        customerName: name,
        phone,
        address: `(${postalCode}) ${address} ${detailAddress}`,
        deliveryDatePreference: deliveryDate,
        deliveryMemo: memo,
        paymentMethod:
          paymentMethod === 'kakaopay'
            ? '카카오페이'
            : paymentMethod === 'tosspay'
            ? '토스페이'
            : paymentMethod === 'naverpay'
            ? '네이버페이'
            : paymentMethod === 'card'
            ? '신용/체크카드'
            : '무통장입금',
        items: [...cartItems],
        totalAmount,
        discountAmount,
        tierDiscountAmount,
        pointsUsed,
        pointsEarned,
        shippingFee,
        status: 'ordered',
        trackingNumber: randomTracking,
      };

      setConfirmedOrder(newOrder);
      setIsSubmitting(false);
      onOrderSuccess(newOrder);
    }, 700);
  };

  const handleCopyOrderNum = () => {
    if (confirmedOrder) {
      navigator.clipboard.writeText(confirmedOrder.orderNumber);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
        {/* Header */}
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-[#FAF7F0] sticky top-0 z-10">
          <div>
            <h3 className="text-xl font-black text-stone-900">
              {confirmedOrder ? '주문 완료' : '산지직송 안전 주문서'}
            </h3>
            <span className="text-xs text-stone-500">
              {confirmedOrder ? '주문이 정상적으로 접수되었습니다' : '충남 공주 보물은행 직거래 결제'}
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

        {/* View 1: Order Confirmation Screen */}
        {confirmedOrder ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h4 className="text-2xl font-black text-stone-900">
                주문이 성공적으로 접수되었습니다!
              </h4>
              <p className="text-xs sm:text-sm text-stone-600">
                충남 공주 과수원에서 오늘 수확한 햇은행을 안전하게 선별·포장하여 우체국 택배로 발송합니다.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#FAF7F0] p-6 rounded-2xl border border-stone-200 text-left space-y-3 text-xs text-stone-700">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="font-bold text-stone-900">주문 번호</span>
                <div className="flex items-center gap-1.5 font-mono font-bold text-brand-darkgreen">
                  <span>{confirmedOrder.orderNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopyOrderNum}
                    className="p-1 text-stone-500 hover:text-stone-900"
                    title="주문번호 복사"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-between">
                <span>주문자 / 수령인</span>
                <span className="font-semibold text-stone-900">{confirmedOrder.customerName} ({confirmedOrder.phone})</span>
              </div>

              <div className="flex justify-between">
                <span>배송지 주소</span>
                <span className="font-semibold text-stone-900 text-right max-w-xs">{confirmedOrder.address}</span>
              </div>

              <div className="flex justify-between">
                <span>배송 예정</span>
                <span className="font-semibold text-brand-green">{confirmedOrder.deliveryDatePreference}</span>
              </div>

              <div className="flex justify-between">
                <span>결제 수단</span>
                <span className="font-semibold text-stone-900">{confirmedOrder.paymentMethod}</span>
              </div>

              <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-black text-stone-900">
                <span>최종 결제 금액</span>
                <span className="text-brand-amber tabular-nums text-base">
                  {confirmedOrder.totalAmount.toLocaleString()}원 (무료배송)
                </span>
              </div>

              {user.isLoggedIn && (
                <div className="flex justify-between text-brand-green font-bold">
                  <span>멤버십 포인트 적립</span>
                  <span className="tabular-nums">
                    +{(confirmedOrder.pointsEarned ?? 0).toLocaleString()} P 적립 완료
                  </span>
                </div>
              )}

              <div className="bg-white p-3 rounded-xl border border-stone-200 text-[11px] text-stone-500 flex items-center justify-between">
                <span>우체국 안심 송장번호</span>
                <span className="font-mono font-semibold text-stone-800">
                  {confirmedOrder.trackingNumber}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 bg-brand-green hover:bg-brand-darkgreen text-white font-bold rounded-xl transition-all"
              >
                쇼핑 계속하기
              </button>
            </div>
          </div>
        ) : (
          /* View 2: Checkout Form */
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-6">
            {/* Order Items Snapshot */}
            <div className="bg-[#FAF7F0] p-4 rounded-2xl border border-stone-200 space-y-2">
              <span className="text-xs font-bold text-stone-800 block">
                주문 상품 ({cartItems.length}종)
              </span>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs text-stone-700">
                    <span className="truncate pr-2">
                      {item.packageItem.name} × {item.quantity}개
                    </span>
                    <span className="font-semibold tabular-nums shrink-0">
                      {((item.packageItem.price + item.selectedAddons.reduce((s, a) => s + a.price, 0)) * item.quantity).toLocaleString()}원
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recipient Form */}
            <div className="space-y-4">
              <span className="text-sm font-bold text-stone-900 block border-b border-stone-100 pb-2">
                1. 배송지 정보 입력
              </span>

              {/* Fast Address Presets for Demo */}
              <div className="flex items-center gap-2 flex-wrap text-[11px]">
                <span className="text-stone-500 font-semibold">빠른 입력:</span>
                <button
                  type="button"
                  onClick={() => setPresetAddress('06236', '서울특별시 강남구 역삼로 172', '8층 801호')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-medium"
                >
                  서울 강남구
                </button>
                <button
                  type="button"
                  onClick={() => setPresetAddress('13494', '경기도 성남시 분당구 판교역로 166', '101동 1402호')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-medium"
                >
                  경기 분당
                </button>
                <button
                  type="button"
                  onClick={() => setPresetAddress('48058', '부산광역시 해운대구 센텀중앙로 48', '3층')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-medium"
                >
                  부산 해운대
                </button>
                <button
                  type="button"
                  onClick={() => setPresetAddress('34134', '대전광역시 유성구 대학로 99', '204호')}
                  className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg font-medium"
                >
                  대전 유성구
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    수령인 이름 *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    휴대폰 번호 *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    placeholder="010-0000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-28 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green font-mono"
                    placeholder="우편번호"
                  />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    placeholder="기본 주소"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={detailAddress}
                  onChange={(e) => setDetailAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                  placeholder="상세 주소 (동/호수, 건물명)"
                />
              </div>

              {/* Delivery Schedule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    배송 희망 일정
                  </label>
                  <select
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green bg-white"
                  >
                    <option value="당일 산지 즉시 출발 (익일 도착 보장)">당일 산지 즉시 출발 (익일 도착)</option>
                    <option value="내일 산지 출발">내일 산지 출발</option>
                    <option value="금요일 도착 (주말 요리용)">금요일 도착 (주말 요리용)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    배송 요청사항
                  </label>
                  <input
                    type="text"
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    placeholder="예: 문 앞, 경비실"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <span className="text-sm font-bold text-stone-900 block border-b border-stone-100 pb-2">
                2. 결제 수단 선택
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'kakaopay', label: '카카오페이' },
                  { id: 'tosspay', label: '토스페이' },
                  { id: 'naverpay', label: '네이버페이' },
                  { id: 'card', label: '신용/체크카드' },
                  { id: 'bank', label: '무통장입금' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-3 rounded-xl text-xs font-bold border transition-all text-center ${
                      paymentMethod === pm.id
                        ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {/* B2B Tax invoice option */}
              <div className="pt-2">
                <label className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needTaxInvoice}
                    onChange={(e) => setNeedTaxInvoice(e.target.checked)}
                    className="rounded border-stone-300 text-brand-green focus:ring-brand-green"
                  />
                  <span>사업자 지출증빙용 전자세금계산서 또는 현금영수증 신청</span>
                </label>
                {needTaxInvoice && (
                  <input
                    type="text"
                    placeholder="사업자등록번호 또는 휴대폰 번호 (- 없이 입력)"
                    value={bizNumber}
                    onChange={(e) => setBizNumber(e.target.value)}
                    className="w-full mt-2 px-3 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                  />
                )}
              </div>
            </div>

            {/* Point Usage Box */}
            {user.isLoggedIn && (
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                    <Coins className="w-4 h-4 text-brand-gold" />
                    <span>보유 포인트 사용 (보유: {user.points.toLocaleString()} P)</span>
                  </div>
                  <span className="text-[11px] text-amber-800">
                    100원당 1P 적립 · 이번 주문 적립 예정 +{pointsEarned.toLocaleString()} P
                  </span>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold text-stone-900 cursor-pointer bg-white px-3 py-2 rounded-xl border border-amber-200 shrink-0">
                  <input
                    type="checkbox"
                    disabled={user.points === 0}
                    checked={useAllPoints}
                    onChange={(e) => setUseAllPoints(e.target.checked)}
                    className="rounded border-stone-300 text-brand-green focus:ring-brand-green"
                  />
                  <span>전액 사용</span>
                </label>
              </div>
            )}

            {/* Total breakdown */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>총 상품금액</span>
                <span className="tabular-nums font-semibold text-stone-900">
                  {subtotal.toLocaleString()}원
                </span>
              </div>
              {tierDiscountAmount > 0 && (
                <div className="flex justify-between text-brand-darkgreen font-semibold">
                  <span className="flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-brand-gold" />
                    <span>{currentTier.name} 등급 할인 ({currentTier.discountRate}%)</span>
                  </span>
                  <span className="tabular-nums">-{tierDiscountAmount.toLocaleString()}원</span>
                </div>
              )}
              {discountAmount > 0 && (
                <div className="flex justify-between text-brand-amber font-semibold">
                  <span>수확 축하 쿠폰 할인</span>
                  <span className="tabular-nums">-{discountAmount.toLocaleString()}원</span>
                </div>
              )}
              {pointsUsed > 0 && (
                <div className="flex justify-between text-brand-amber font-semibold">
                  <span>멤버십 포인트 사용</span>
                  <span className="tabular-nums">-{pointsUsed.toLocaleString()}원</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>배송비</span>
                <span className="text-emerald-700 font-bold">무료 (0원)</span>
              </div>
              <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                <span>총 결제금액</span>
                <span className="text-xl text-brand-amber tabular-nums">
                  {totalAmount.toLocaleString()}원
                </span>
              </div>
              {user.isLoggedIn && (
                <div className="flex justify-between text-[11px] font-semibold text-brand-green">
                  <span>결제 완료 시 적립 포인트 (100원당 1P)</span>
                  <span className="tabular-nums">+{pointsEarned.toLocaleString()} P</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-brand-green hover:bg-brand-darkgreen disabled:bg-stone-400 text-white font-black text-base rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              {isSubmitting ? '주문 처리 중...' : `${totalAmount.toLocaleString()}원 결제하기`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
