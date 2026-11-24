import React, { useState } from 'react';
import { ShoppingBag, Check, Plus, PackageCheck, Sparkles, Building2, Flame, ChevronDown } from 'lucide-react';
import { PRODUCT_PACKAGES, ADDON_OPTIONS } from '../data/ginkgoData';
import { ProductPackage, AddonOption } from '../types';

interface ProductCatalogProps {
  onAddToCart: (pkg: ProductPackage, quantity: number, addons: AddonOption[]) => void;
  onDirectBuy: (pkg: ProductPackage, quantity: number, addons: AddonOption[]) => void;
  onOpenB2BModal: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onAddToCart,
  onDirectBuy,
  onOpenB2BModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'home' | 'gift' | 'b2b'>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'pkg-500g': 1,
    'pkg-1kg': 1,
    'pkg-gift': 1,
    'pkg-gourmet': 1,
    'pkg-b2b': 1,
  });
  const [selectedAddonsByProduct, setSelectedAddonsByProduct] = useState<Record<string, string[]>>({});
  const [openOptionsByProduct, setOpenOptionsByProduct] = useState<Record<string, boolean>>({});
  const [addedItemState, setAddedItemState] = useState<Record<string, boolean>>({});

  const filteredProducts = PRODUCT_PACKAGES.filter((p) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'home') return p.id === 'pkg-500g' || p.id === 'pkg-1kg';
    if (selectedCategory === 'gift') return p.id === 'pkg-gift' || p.id === 'pkg-gourmet';
    if (selectedCategory === 'b2b') return p.id === 'pkg-b2b';
    return true;
  });

  const handleQtyChange = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleToggleAddon = (productId: string, addonId: string) => {
    setSelectedAddonsByProduct((prev) => {
      const current = prev[productId] || [];
      const updated = current.includes(addonId)
        ? current.filter((id) => id !== addonId)
        : [...current, addonId];
      return { ...prev, [productId]: updated };
    });
  };

  const handleToggleOptions = (productId: string) => {
    setOpenOptionsByProduct((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const handleAdd = (pkg: ProductPackage) => {
    const qty = quantities[pkg.id] || 1;
    const addonIds = selectedAddonsByProduct[pkg.id] || [];
    const chosenAddons = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id));

    onAddToCart(pkg, qty, chosenAddons);
    setAddedItemState((prev) => ({ ...prev, [pkg.id]: true }));
    setTimeout(() => {
      setAddedItemState((prev) => ({ ...prev, [pkg.id]: false }));
    }, 1500);
  };

  const handleBuyNow = (pkg: ProductPackage) => {
    const qty = quantities[pkg.id] || 1;
    const addonIds = selectedAddonsByProduct[pkg.id] || [];
    const chosenAddons = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id));
    onDirectBuy(pkg, qty, chosenAddons);
  };

  return (
    <section id="products" className="py-24 bg-[#FAF7F0] border-b border-brand-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-green font-bold text-xs sm:text-sm tracking-wider uppercase">
            Fresh Collection
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mt-2 text-balance">
            2026년 충남 공주 햇은행 정규 패키지
          </h2>
          <p className="text-stone-600 mt-3 text-sm sm:text-base leading-relaxed">
            전 상품 무료배송 혜택! 모든 패키지는 깨끗하게 탈곡된 깐 햇은행으로, 수령 즉시 요리하실 수 있습니다.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
            {[
              { id: 'all', label: '전체 상품' },
              { id: 'home', label: '가정용 실속' },
              { id: 'gift', label: '선물·미식 에디션' },
              { id: 'b2b', label: '식당·업소용 (5kg)' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((pkg) => {
            const qty = quantities[pkg.id] || 1;
            const chosenAddonIds = selectedAddonsByProduct[pkg.id] || [];
            const addonsTotal = chosenAddonIds.reduce((sum, id) => {
              const item = ADDON_OPTIONS.find((a) => a.id === id);
              return sum + (item ? item.price : 0);
            }, 0);
            const subtotal = (pkg.price + addonsTotal) * qty;
            const discountPercent = Math.round(
              ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100
            );

            return (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative h-60 w-full overflow-hidden bg-stone-100">
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {pkg.badge && (
                      <span className="absolute top-4 left-4 bg-brand-green text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                        {pkg.badge}
                      </span>
                    )}
                    {pkg.isPopular && (
                      <span className="absolute top-4 right-4 bg-brand-amber text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                        <Flame className="w-3.5 h-3.5" />
                        <span>베스트셀러</span>
                      </span>
                    )}
                    <div className="absolute bottom-3 left-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-xl border border-stone-200/80 text-[11px] font-medium text-stone-700 flex items-center justify-between">
                      <span>{pkg.weightText}</span>
                      <span className="text-stone-400">·</span>
                      <span className="text-brand-darkgreen font-semibold">{pkg.countEstimate}</span>
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-stone-900 group-hover:text-brand-green transition-colors">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-stone-600 mt-2 leading-relaxed break-keep">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="bg-stone-50 p-3 rounded-2xl border border-stone-100 text-xs text-stone-600 flex items-center gap-2">
                      <PackageCheck className="w-4 h-4 text-brand-green shrink-0" />
                      <span>{pkg.packagingDetails}</span>
                    </div>

                    {/* Price Section */}
                    <div className="border-t border-stone-100 pt-3 flex items-baseline justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-stone-900 tabular-nums">
                          {pkg.price.toLocaleString()}원
                        </span>
                        <span className="text-xs text-stone-400 line-through tabular-nums">
                          {pkg.originalPrice.toLocaleString()}원
                        </span>
                      </div>
                      <span className="text-xs font-bold text-brand-amber">
                        {discountPercent}% OFF
                      </span>
                    </div>

                    {/* Optional Add-ons Accordion / Selection */}
                    <div className="border-t border-stone-100 pt-3">
                      <button
                        type="button"
                        onClick={() => handleToggleOptions(pkg.id)}
                        aria-expanded={Boolean(openOptionsByProduct[pkg.id])}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                          openOptionsByProduct[pkg.id]
                            ? 'bg-brand-green/5 border-brand-green/30 text-brand-darkgreen'
                            : 'bg-stone-50 hover:bg-stone-100 border-stone-200/80 text-stone-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>함께 구매하면 좋은 옵션 (선택)</span>
                          {chosenAddonIds.length > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-brand-green/15 text-brand-darkgreen text-[10px] font-bold">
                              {chosenAddonIds.length}개 선택
                            </span>
                          )}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-white border border-stone-200/80 flex items-center justify-center shrink-0">
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-stone-600 transition-transform duration-300 ${
                              openOptionsByProduct[pkg.id] ? 'rotate-180 text-brand-green' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          openOptionsByProduct[pkg.id]
                            ? 'grid-rows-[1fr] opacity-100 mt-2'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-1.5 pt-0.5">
                            {ADDON_OPTIONS.map((addon) => {
                              const isChecked = chosenAddonIds.includes(addon.id);
                              return (
                                <label
                                  key={addon.id}
                                  className={`flex items-center justify-between p-2 rounded-xl text-[11px] cursor-pointer transition-colors ${
                                    isChecked
                                      ? 'bg-brand-green/10 border border-brand-green/30 text-brand-darkgreen font-semibold'
                                      : 'bg-stone-50 hover:bg-stone-100 text-stone-600'
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => handleToggleAddon(pkg.id, addon.id)}
                                      className="rounded border-stone-300 text-brand-green focus:ring-brand-green"
                                    />
                                    <span>{addon.name}</span>
                                  </div>
                                  <span className="text-stone-700 font-medium whitespace-nowrap">
                                    +{addon.price.toLocaleString()}원
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Quantity + Buttons */}
                <div className="p-6 pt-0 space-y-3">
                  <div className="flex items-center justify-between border-t border-stone-100 pt-3">
                    <div className="flex items-center bg-stone-100 rounded-xl overflow-hidden border border-stone-200">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(pkg.id, -1)}
                        className="w-8 h-8 flex items-center justify-center font-bold text-stone-700 hover:bg-stone-200 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-xs text-stone-900 tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQtyChange(pkg.id, 1)}
                        className="w-8 h-8 flex items-center justify-center font-bold text-stone-700 hover:bg-stone-200 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-stone-400 block">결제 금액</span>
                      <span className="text-base font-black text-brand-darkgreen tabular-nums">
                        {subtotal.toLocaleString()}원
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleAdd(pkg)}
                      className={`py-3 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all border ${
                        addedItemState[pkg.id]
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-300'
                      }`}
                    >
                      {addedItemState[pkg.id] ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>장바구니 담김</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-brand-green" />
                          <span>장바구니</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleBuyNow(pkg)}
                      className="py-3 px-3 bg-brand-green hover:bg-brand-darkgreen text-white rounded-2xl text-xs font-bold shadow-sm hover:shadow transition-all text-center"
                    >
                      바로 구매하기
                    </button>
                  </div>

                  {pkg.id === 'pkg-b2b' && (
                    <button
                      type="button"
                      onClick={onOpenB2BModal}
                      className="w-full py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Building2 className="w-3.5 h-3.5 text-brand-amber" />
                      <span>사업자 무료 샘플 및 세금계산서 상담</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-right text-[11px] text-stone-400">
          * 상품 및 연출 사진은 AI 이미지 생성 도구로 제작된 예시 이미지입니다.
        </p>
      </div>
    </section>
  );
};
