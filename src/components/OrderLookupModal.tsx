import React, { useState } from 'react';
import { X, Search, Truck, CheckCircle2, Clock, PackageCheck, AlertCircle, Copy, Check } from 'lucide-react';
import { OrderRecord } from '../types';
import { GINKGO_IMAGES } from '../data/ginkgoData';

interface OrderLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  recentOrders: OrderRecord[];
}

export const OrderLookupModal: React.FC<OrderLookupModalProps> = ({
  isOpen,
  onClose,
  recentOrders,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searched, setSearched] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);

  if (!isOpen) return null;

  // Search in recentOrders or fallback to a realistic sample if user hasn't ordered yet
  const matchedOrders = recentOrders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.phone.replace(/[^0-9]/g, '').includes(searchTerm.replace(/[^0-9]/g, ''))
  );

  const displayOrders =
    searched && matchedOrders.length > 0
      ? matchedOrders
      : recentOrders.length > 0
      ? recentOrders
      : [
          // Demo order so the user can see tracking immediately even before ordering
          {
            orderNumber: 'BO-20261109-7842',
            orderDate: '2026.11.09',
            customerName: '김*희 고객님',
            phone: '010-9876-5432',
            address: '(06236) 서울특별시 강남구 테헤란로 152 12층',
            deliveryDatePreference: '당일 산지 출발 (익일 도착 보장)',
            deliveryMemo: '문 앞에 놓아주세요.',
            paymentMethod: '카카오페이',
            items: [
              {
                id: 'demo-item',
                packageItem: {
                  id: 'pkg-1kg',
                  name: '100% 국산 깐 햇은행 1kg',
                  price: 26900,
                  originalPrice: 35000,
                  weightText: '1kg (약 420알)',
                  countEstimate: '4인 가족 기준 25회분',
                  description: '',
                  packagingDetails: '지퍼백 (250g × 4개)',
                  imageUrl: GINKGO_IMAGES.hero,
                },
                quantity: 1,
                selectedAddons: [],
              },
            ],
            totalAmount: 26900,
            discountAmount: 0,
            shippingFee: 0,
            status: 'shipped' as const,
            trackingNumber: 'POST-6892-4192-3301',
          },
        ];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
        {/* Header */}
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-[#FAF7F0] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-brand-green" />
            <h3 className="text-lg font-black text-stone-900">
              산지직송 주문 및 배송 조회
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Search Box */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700">
              주문 번호 또는 휴대폰 번호로 조회
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="주문번호 (예: BO-20261109...) 또는 휴대폰 번호"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 rounded-xl border border-stone-300 text-xs focus:outline-none focus:border-brand-green"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearched(true)}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
              >
                조회하기
              </button>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-6">
            {displayOrders.map((order) => (
              <div
                key={order.orderNumber}
                className="bg-[#FAF7F0] p-6 rounded-2xl border border-stone-200 space-y-4"
              >
                {/* Order Top Meta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
                  <div>
                    <span className="text-[11px] text-stone-400 block">주문일시: {order.orderDate}</span>
                    <span className="text-sm font-black text-brand-darkgreen font-mono">
                      {order.orderNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-green text-white">
                      우체국 안심 콜드체인 배송중
                    </span>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="py-2">
                  <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-semibold">
                    <div className="space-y-1">
                      <div className="w-7 h-7 mx-auto rounded-full bg-brand-green text-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-brand-darkgreen">주문접수</span>
                    </div>
                    <div className="space-y-1">
                      <div className="w-7 h-7 mx-auto rounded-full bg-brand-green text-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-brand-darkgreen">당일 탈곡·세척</span>
                    </div>
                    <div className="space-y-1">
                      <div className="w-7 h-7 mx-auto rounded-full bg-brand-green text-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-brand-darkgreen">저온 진공포장</span>
                    </div>
                    <div className="space-y-1">
                      <div className="w-7 h-7 mx-auto rounded-full bg-amber-500 text-white flex items-center justify-center animate-pulse">
                        <Truck className="w-4 h-4" />
                      </div>
                      <span className="text-amber-800 font-bold">배송 출발</span>
                    </div>
                  </div>
                </div>

                {/* Order Summary & Tracking code */}
                <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2">
                  <div className="flex justify-between text-stone-600">
                    <span>수령자: {order.customerName}</span>
                    <span className="font-semibold text-stone-900">
                      총 결제액: {order.totalAmount.toLocaleString()}원
                    </span>
                  </div>
                  <div className="text-stone-500 truncate">
                    배송지: {order.address}
                  </div>
                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-stone-500">우체국 등기 송장:</span>
                    <div className="flex items-center gap-1 font-mono font-semibold text-stone-900">
                      <span>{order.trackingNumber}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(order.trackingNumber)}
                        className="p-1 text-stone-400 hover:text-stone-800"
                        title="송장번호 복사"
                      >
                        {copiedTracking ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cold Chain Safe Notice */}
                <div className="flex items-start gap-2 text-[11px] text-stone-500">
                  <AlertCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <span>
                    우체국 특송으로 배송되며, 수령 후 지퍼백 상태 그대로 영하 18℃ 이하 냉동실에 보관하시면 갓 수확한 맛을 1년 내내 즐기실 수 있습니다.
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
