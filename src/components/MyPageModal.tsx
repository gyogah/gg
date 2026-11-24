import React, { useState } from 'react';
import {
  X,
  User,
  LogOut,
  LogIn,
  Coins,
  Crown,
  Truck,
  RotateCcw,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { OrderRecord, UserAccount, CartItem } from '../types';
import {
  MEMBERSHIP_TIERS,
  getTierBySpent,
  getNextTier,
} from '../data/ginkgoData';

interface MyPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount;
  orders: OrderRecord[];
  onLogin: (name: string, phone: string, email: string) => void;
  onLogout: () => void;
  onDemoLogin: () => void;
  onRequestRefund: (orderNumber: string, reason: string) => void;
  onReorderItems: (items: CartItem[]) => void;
}

export const MyPageModal: React.FC<MyPageModalProps> = ({
  isOpen,
  onClose,
  user,
  orders,
  onLogin,
  onLogout,
  onDemoLogin,
  onRequestRefund,
  onReorderItems,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'points' | 'tiers'>('orders');
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginEmail, setLoginEmail] = useState('');

  // Refund UI state
  const [refundTargetOrderNum, setRefundTargetOrderNum] = useState<string | null>(null);
  const [refundReason, setRefundReason] = useState('단순 변심');
  const [copiedTracking, setCopiedTracking] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentTier = getTierBySpent(user.totalSpent);
  const nextTier = getNextTier(user.totalSpent);

  const progressPercent = nextTier
    ? Math.min(
        100,
        Math.round(
          ((user.totalSpent - currentTier.minSpent) /
            (nextTier.minSpent - currentTier.minSpent)) *
            100
        )
      )
    : 100;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim() || !loginPhone.trim()) return;
    onLogin(loginName.trim(), loginPhone.trim(), loginEmail.trim() || 'member@bomulginkgo.kr');
    setLoginName('');
    setLoginPhone('');
    setLoginEmail('');
  };

  const handleCopy = (tracking: string) => {
    navigator.clipboard.writeText(tracking);
    setCopiedTracking(tracking);
    setTimeout(() => setCopiedTracking(null), 1800);
  };

  const getStatusLabel = (status: OrderRecord['status']) => {
    switch (status) {
      case 'ordered':
        return { text: '주문 접수', cls: 'bg-stone-100 text-stone-700' };
      case 'processing':
        return { text: '탈곡·세척 중', cls: 'bg-amber-100 text-amber-800' };
      case 'packing':
        return { text: '저온 포장 중', cls: 'bg-amber-100 text-amber-800' };
      case 'shipped':
        return { text: '우체국 배송 중', cls: 'bg-brand-green text-white' };
      case 'delivered':
        return { text: '배송 완료', cls: 'bg-emerald-100 text-emerald-800' };
      case 'refund_requested':
        return { text: '환불 신청 완료', cls: 'bg-rose-100 text-rose-800' };
      case 'refunded':
        return { text: '환불 완료', cls: 'bg-stone-200 text-stone-600' };
      default:
        return { text: '확인 중', cls: 'bg-stone-100 text-stone-700' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 flex flex-col">
        {/* Top Modal Header */}
        <div className="p-5 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-[#FAF7F0] sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-brand-green text-white flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-stone-900">
                {user.isLoggedIn ? '보물은행 마이페이지' : '로그인 및 멤버십 가입'}
              </h3>
              <span className="text-xs text-stone-500">
                {user.isLoggedIn
                  ? '포인트 · 등급 할인 혜택 · 배송조회 및 환불 관리'
                  : '100원당 1P 적립 & 등급별 최대 8% 상시 할인 혜택'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* LOGGED OUT VIEW */}
        {!user.isLoggedIn ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-[#FAF7F0] p-6 rounded-2xl border border-brand-green/15 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-stone-900">
                  간편 회원 로그인
                </h4>
                <button
                  type="button"
                  onClick={onDemoLogin}
                  className="px-3.5 py-2 bg-brand-amber hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>김보물 체험 계정으로 로그인</span>
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      성함 *
                    </label>
                    <input
                      type="text"
                      required
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      placeholder="예: 홍길동"
                      className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      휴대폰 번호 *
                    </label>
                    <input
                      type="tel"
                      required
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    이메일 (선택)
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="example@email.com"
                    className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-green hover:bg-brand-darkgreen text-white font-bold text-sm rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>로그인하고 혜택 받기</span>
                </button>
              </form>
            </div>

            {/* Tier preview while logged out */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-brand-gold" />
                  <span>보물은행 멤버십 등급별 할인 혜택 (100원당 1P 적립)</span>
                </h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MEMBERSHIP_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="p-3.5 rounded-2xl border border-stone-200 bg-stone-50 space-y-1.5"
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${tier.badgeClass}`}
                    >
                      {tier.name}
                    </span>
                    <div className="text-lg font-black text-stone-900 tabular-nums">
                      {tier.discountRate}% 할인
                    </div>
                    <div className="text-[11px] text-stone-500">
                      누적 {tier.minSpent === 0 ? '가입 즉시' : `${(tier.minSpent / 10000).toLocaleString()}만원 이상`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* LOGGED IN VIEW */
          <div className="p-6 sm:p-8 space-y-6">
            {/* Profile & Tier Summary Card */}
            <div className="bg-stone-900 text-white rounded-3xl p-6 space-y-5 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl font-black">{user.name} 님</span>
                    <span
                      className={`px-3 py-0.5 rounded-full text-xs font-bold border ${currentTier.badgeClass}`}
                    >
                      {currentTier.name} 등급
                    </span>
                  </div>
                  <p className="text-xs text-stone-400">
                    {user.phone} · {user.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="self-start sm:self-auto px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-xl border border-stone-700 flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>로그아웃</span>
                </button>
              </div>

              {/* 3 Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700/70">
                  <span className="text-[11px] text-stone-400 block">사용 가능 포인트</span>
                  <div className="text-2xl font-black text-amber-300 tabular-nums mt-0.5 flex items-baseline gap-1">
                    <span>{user.points.toLocaleString()}</span>
                    <span className="text-xs font-semibold">P</span>
                  </div>
                  <span className="text-[10px] text-stone-400">결제 금액 100원당 1P 적립</span>
                </div>

                <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700/70">
                  <span className="text-[11px] text-stone-400 block">적용 등급 할인율</span>
                  <div className="text-2xl font-black text-emerald-300 tabular-nums mt-0.5">
                    상시 {currentTier.discountRate}% 할인
                  </div>
                  <span className="text-[10px] text-stone-400">장바구니 자동 적용</span>
                </div>

                <div className="bg-stone-800/80 p-4 rounded-2xl border border-stone-700/70">
                  <span className="text-[11px] text-stone-400 block">누적 구매 금액</span>
                  <div className="text-2xl font-black text-white tabular-nums mt-0.5">
                    {user.totalSpent.toLocaleString()}원
                  </div>
                  <span className="text-[10px] text-stone-400">주문 총액 기준 산정</span>
                </div>
              </div>

              {/* Progress bar to next tier */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-300">
                    {nextTier ? (
                      <>
                        다음 등급 <strong className="text-amber-300">{nextTier.name} ({nextTier.discountRate}% 할인)</strong>까지{' '}
                        <strong className="text-white tabular-nums">
                          {(nextTier.minSpent - user.totalSpent).toLocaleString()}원
                        </strong> 남았습니다
                      </>
                    ) : (
                      <strong className="text-amber-300">
                        최고 등급 프리미엄은행 (상시 8% 할인) 달성!
                      </strong>
                    )}
                  </span>
                  <span className="text-stone-400 tabular-nums">{progressPercent}%</span>
                </div>
                <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-gold to-amber-300 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Sub-Navigation Tabs */}
            <div className="flex gap-2 border-b border-stone-200 pb-3 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  activeTab === 'orders'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>주문·배송 / 환불 ({orders.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('points')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  activeTab === 'points'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <Coins className="w-3.5 h-3.5" />
                <span>포인트 내역 ({user.points.toLocaleString()}P)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('tiers')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                  activeTab === 'tiers'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                <span>등급별 혜택 안내</span>
              </button>
            </div>

            {/* TAB 1: ORDERS, TRACKING, REORDER & REFUND */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-12 bg-[#FAF7F0] rounded-2xl border border-stone-200 space-y-2">
                    <ShoppingBag className="w-8 h-8 text-stone-400 mx-auto" />
                    <p className="text-sm font-bold text-stone-700">주문 내역이 없습니다</p>
                    <p className="text-xs text-stone-500">
                      첫 주문 시 100원당 1P 적립과 등급별 할인 혜택을 누리실 수 있습니다.
                    </p>
                  </div>
                ) : (
                  orders.map((order) => {
                    const statusBadge = getStatusLabel(order.status);
                    const isRefundable =
                      order.status !== 'refund_requested' && order.status !== 'refunded';

                    return (
                      <div
                        key={order.orderNumber}
                        className="bg-[#FAF7F0] p-5 rounded-2xl border border-stone-200 space-y-4"
                      >
                        {/* Order Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                          <div>
                            <span className="text-[11px] text-stone-500 block">
                              주문일 {order.orderDate} · {order.paymentMethod}
                            </span>
                            <span className="text-sm font-black font-mono text-brand-darkgreen">
                              {order.orderNumber}
                            </span>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${statusBadge.cls}`}
                          >
                            {statusBadge.text}
                          </span>
                        </div>

                        {/* Items */}
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-stone-200/80"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <img
                                  src={item.packageItem.imageUrl}
                                  alt={item.packageItem.name}
                                  className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-stone-900 truncate">
                                    {item.packageItem.name}
                                  </div>
                                  <div className="text-[11px] text-stone-500">
                                    수량 {item.quantity}개 · {item.packageItem.weightText}
                                  </div>
                                </div>
                              </div>
                              <div className="text-xs font-black text-stone-900 tabular-nums shrink-0">
                                {(item.packageItem.price * item.quantity).toLocaleString()}원
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Price, Points & Tracking */}
                        <div className="bg-white p-3.5 rounded-xl border border-stone-200/80 text-xs space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-stone-500">실 결제 금액</span>
                            <span className="font-black text-stone-900 tabular-nums">
                              {order.totalAmount.toLocaleString()}원
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">적립 포인트 (100원당 1P)</span>
                            <span className="font-bold text-brand-green tabular-nums">
                              +{(order.pointsEarned ?? Math.floor(order.totalAmount / 100)).toLocaleString()} P
                            </span>
                          </div>
                          <div className="flex items-center justify-between pt-1.5 border-t border-stone-100">
                            <span className="text-stone-500">우체국 송장번호</span>
                            <div className="flex items-center gap-1 font-mono text-[11px] font-semibold text-stone-800">
                              <span>{order.trackingNumber}</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(order.trackingNumber)}
                                className="p-1 text-stone-400 hover:text-stone-800"
                                title="송장번호 복사"
                              >
                                {copiedTracking === order.trackingNumber ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Refund Info if already requested */}
                        {(order.status === 'refund_requested' || order.status === 'refunded') && (
                          <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-xs text-rose-900 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                            <div>
                              <strong>환불 접수 내역:</strong> 사유 — {order.refundReason || '고객 요청'}{' '}
                              ({order.refundDate || '접수 완료'}) · 영업일 기준 1~2일 내 결제 수단으로 환불 처리됩니다.
                            </div>
                          </div>
                        )}

                        {/* Inline Refund Reason Form */}
                        {refundTargetOrderNum === order.orderNumber && (
                          <div className="bg-white p-4 rounded-xl border border-rose-200 space-y-3">
                            <div className="text-xs font-bold text-stone-900">
                              환불/반품 사유를 선택해주세요
                            </div>
                            <select
                              value={refundReason}
                              onChange={(e) => setRefundReason(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white focus:outline-none focus:border-brand-green"
                            >
                              <option value="단순 변심">단순 변심</option>
                              <option value="신선도 및 상품 상태 이상">신선도 및 상품 상태 이상</option>
                              <option value="주문 옵션 착오 (재주문 예정)">주문 옵션 착오 (재주문 예정)</option>
                              <option value="배송 지연">배송 지연</option>
                            </select>
                            <div className="flex gap-2 justify-end">
                              <button
                                type="button"
                                onClick={() => setRefundTargetOrderNum(null)}
                                className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-700 text-xs font-semibold"
                              >
                                취소
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onRequestRefund(order.orderNumber, refundReason);
                                  setRefundTargetOrderNum(null);
                                }}
                                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                              >
                                환불 신청 확정
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2 justify-end pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              onReorderItems(order.items);
                              onClose();
                            }}
                            className="px-4 py-2 bg-brand-green hover:bg-brand-darkgreen text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>같은 상품 재구매하기</span>
                          </button>

                          {isRefundable && refundTargetOrderNum !== order.orderNumber && (
                            <button
                              type="button"
                              onClick={() => {
                                setRefundTargetOrderNum(order.orderNumber);
                                setRefundReason('단순 변심');
                              }}
                              className="px-3.5 py-2 bg-white hover:bg-rose-50 text-stone-700 hover:text-rose-700 border border-stone-300 hover:border-rose-300 text-xs font-semibold rounded-xl transition-colors"
                            >
                              환불 신청
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* TAB 2: POINTS LEDGER */}
            {activeTab === 'points' && (
              <div className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-amber-950 block">
                      보물은행 적립금 정책 (100원당 1P)
                    </span>
                    <span className="text-[11px] text-amber-800">
                      결제하신 금액의 1%(100원당 1포인트)가 자동 적립되며, 1P = 1원으로 다음 주문 시 바로 사용 가능합니다.
                    </span>
                  </div>
                  <div className="text-right shrink-0 pl-4">
                    <span className="text-[11px] text-amber-700 block">보유 포인트</span>
                    <span className="text-2xl font-black text-brand-amber tabular-nums">
                      {user.points.toLocaleString()} P
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {user.pointHistory.length === 0 ? (
                    <div className="text-center py-8 text-xs text-stone-500">
                      아직 포인트 적립/사용 내역이 없습니다.
                    </div>
                  ) : (
                    user.pointHistory.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between p-4 rounded-2xl border border-stone-200 bg-white"
                      >
                        <div>
                          <span className="text-[11px] text-stone-400 block">{tx.date}</span>
                          <span className="text-xs font-bold text-stone-800">{tx.description}</span>
                        </div>
                        <span
                          className={`text-sm font-black tabular-nums ${
                            tx.amount >= 0 ? 'text-brand-green' : 'text-rose-600'
                          }`}
                        >
                          {tx.amount >= 0 ? `+${tx.amount.toLocaleString()}` : tx.amount.toLocaleString()} P
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: MEMBERSHIP TIERS */}
            {activeTab === 'tiers' && (
              <div className="space-y-4">
                <div className="bg-[#FAF7F0] p-4 rounded-2xl border border-stone-200 text-xs text-stone-700 leading-relaxed">
                  보물은행을 꾸준히 찾아주시는 고객님을 위해 <strong>누적 구매 금액</strong>에 따라 4단계 등급 혜택을 제공합니다. 등급이 올라갈수록 <strong>모든 상품 결제 시 자동 할인율</strong>이 커집니다.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MEMBERSHIP_TIERS.map((tier) => {
                    const isCurrent = currentTier.id === tier.id;
                    return (
                      <div
                        key={tier.id}
                        className={`p-5 rounded-2xl border transition-all space-y-3 ${
                          isCurrent
                            ? 'bg-amber-50/70 border-brand-gold shadow-sm'
                            : 'bg-white border-stone-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold border ${tier.badgeClass}`}
                          >
                            {tier.name} 등급
                          </span>
                          {isCurrent && (
                            <span className="text-[11px] font-bold text-brand-amber flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>현재 나의 등급</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline justify-between border-b border-stone-200/80 pb-2">
                          <span className="text-2xl font-black text-stone-900 tabular-nums">
                            {tier.discountRate}% 상시 할인
                          </span>
                          <span className="text-xs text-stone-500 font-medium">
                            {tier.minSpent === 0
                              ? '가입 즉시'
                              : `누적 ${tier.minSpent.toLocaleString()}원 이상`}
                          </span>
                        </div>

                        <div className="space-y-1 text-xs text-stone-600">
                          <div className="font-semibold text-brand-darkgreen">
                            · {tier.pointRuleText}
                          </div>
                          <div>· {tier.perkSummary}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
