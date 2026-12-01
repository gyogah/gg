import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StoryAndProcessSection } from './components/StoryAndProcessSection';
import { IntakeCalculatorSection } from './components/IntakeCalculatorSection';
import { ProductCatalog } from './components/ProductCatalog';
import { CookingSection } from './components/CookingSection';
import { ReviewAndFAQSection } from './components/ReviewAndFAQSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderLookupModal } from './components/OrderLookupModal';
import { ReviewWriteModal } from './components/ReviewWriteModal';
import { FarmCertificationModal } from './components/FarmCertificationModal';
import { B2BInquiryModal } from './components/B2BInquiryModal';
import { SmartQnAModal } from './components/SmartQnAModal';
import { MyPageModal } from './components/MyPageModal';
import { Footer } from './components/Footer';
import {
  CartItem,
  ProductPackage,
  AddonOption,
  OrderRecord,
  ReviewItem,
  UserAccount,
  PointTransaction,
} from './types';
import {
  REVIEWS_DATA,
  PRODUCT_PACKAGES,
  DEFAULT_USER_ACCOUNT,
  INITIAL_DEMO_ORDERS,
  getTierBySpent,
} from './data/ginkgoData';
import { Sparkles } from 'lucide-react';

const USER_STORAGE_KEY = 'bomul_ginkgo_user_v1';
const ORDERS_STORAGE_KEY = 'bomul_ginkgo_orders_v1';

export default function App() {
  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-cart-item',
      packageItem: PRODUCT_PACKAGES[1], // 1kg best seller
      quantity: 1,
      selectedAddons: [],
    },
  ]);

  // User membership & points state (persisted in localStorage)
  const [user, setUser] = useState<UserAccount>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.pointHistory)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_USER_ACCOUNT;
  });

  // Orders state (persisted in localStorage)
  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_DEMO_ORDERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch {
      // ignore
    }
  }, [recentOrders]);

  // Gamification & Coupon state
  const [harvestCount, setHarvestCount] = useState<number>(0);
  const [couponUnlocked, setCouponUnlocked] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Reviews state
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_DATA);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const [isCertOpen, setIsCertOpen] = useState(false);
  const [isB2BOpen, setIsB2BOpen] = useState(false);
  const [isQnAOpen, setIsQnAOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleHarvestNut = (newCount: number) => {
    setHarvestCount(newCount);
    if (newCount >= 5 && !couponUnlocked) {
      setCouponUnlocked(true);
      showToast('🎊 햇은행 수확 축하! 2,000원 첫구매 할인 쿠폰이 발급되었습니다.');
    }
  };

  const handleAddToCart = (
    pkg: ProductPackage,
    quantity: number,
    addons: AddonOption[] = []
  ) => {
    setCartItems((prev) => {
      const addonKey = addons.map((a) => a.id).sort().join(',');
      const existingIndex = prev.findIndex(
        (item) =>
          item.packageItem.id === pkg.id &&
          item.selectedAddons.map((a) => a.id).sort().join(',') === addonKey
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      } else {
        return [
          ...prev,
          {
            id: `item-${Date.now()}-${Math.random()}`,
            packageItem: pkg,
            quantity,
            selectedAddons: addons,
          },
        ];
      }
    });

    showToast(`🛒 ${pkg.name} (${quantity}개)을 장바구니에 담았습니다.`);
  };

  const handleDirectBuy = (
    pkg: ProductPackage,
    quantity: number,
    addons: AddonOption[] = []
  ) => {
    handleAddToCart(pkg, quantity, addons);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQty = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (order: OrderRecord) => {
    setRecentOrders((prev) => [order, ...prev]);
    setCartItems([]);

    if (user.isLoggedIn) {
      const prevTier = getTierBySpent(user.totalSpent);
      const earned = order.pointsEarned ?? Math.floor(order.totalAmount / 100);
      const used = order.pointsUsed ?? 0;
      const newTotalSpent = user.totalSpent + order.totalAmount;
      const nextTier = getTierBySpent(newTotalSpent);

      const newTransactions: PointTransaction[] = [];
      if (used > 0) {
        newTransactions.push({
          id: `pt-use-${Date.now()}`,
          date: order.orderDate,
          description: `주문 포인트 사용 (${order.orderNumber})`,
          amount: -used,
          type: 'use',
        });
      }
      if (earned > 0) {
        newTransactions.push({
          id: `pt-earn-${Date.now() + 1}`,
          date: order.orderDate,
          description: `주문 적립 (${order.orderNumber} · ${order.totalAmount.toLocaleString()}원 결제)`,
          amount: earned,
          type: 'earn',
        });
      }

      setUser((prev) => ({
        ...prev,
        points: Math.max(0, prev.points - used + earned),
        totalSpent: newTotalSpent,
        pointHistory: [...newTransactions, ...prev.pointHistory],
      }));

      if (nextTier.id !== prevTier.id) {
        showToast(
          `👑 축하합니다! '${nextTier.name}' 등급(${nextTier.discountRate}% 상시 할인)으로 승급되었습니다!`
        );
        return;
      }
      showToast(
        `🎉 주문 완료! ${earned.toLocaleString()}P가 적립되었습니다.`
      );
    } else {
      showToast('🎉 주문이 완료되었습니다! 산지에서 신선하게 발송해 드립니다.');
    }
  };

  const handleLogin = (name: string, phone: string, email: string) => {
    setUser({
      isLoggedIn: true,
      name,
      phone,
      email,
      points: 500, // Welcome bonus
      totalSpent: 0,
      pointHistory: [
        {
          id: `pt-welcome-${Date.now()}`,
          date: new Date().toLocaleDateString('ko-KR'),
          description: '신규 회원 가입 축하 포인트',
          amount: 500,
          type: 'earn',
        },
      ],
    });
    showToast(`👋 ${name} 님 환영합니다! 가입 축하 500P가 지급되었습니다.`);
  };

  const handleDemoLogin = () => {
    setUser(DEFAULT_USER_ACCOUNT);
    if (recentOrders.length === 0) {
      setRecentOrders(INITIAL_DEMO_ORDERS);
    }
    showToast('👋 김보물 님(은은행 등급)으로 로그인되었습니다.');
  };

  const handleLogout = () => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    showToast('안전하게 로그아웃되었습니다.');
  };

  const handleRequestRefund = (orderNumber: string, reason: string) => {
    const targetOrder = recentOrders.find((o) => o.orderNumber === orderNumber);
    if (!targetOrder) return;

    const todayStr = new Date().toLocaleDateString('ko-KR');

    setRecentOrders((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber
          ? {
              ...order,
              status: 'refund_requested',
              refundReason: reason,
              refundDate: todayStr,
            }
          : order
      )
    );

    if (user.isLoggedIn) {
      const earnedToRevoke =
        targetOrder.pointsEarned ?? Math.floor(targetOrder.totalAmount / 100);
      const usedToRestore = targetOrder.pointsUsed ?? 0;
      const pointDiff = usedToRestore - earnedToRevoke;

      const refundTxs: PointTransaction[] = [];
      if (earnedToRevoke > 0) {
        refundTxs.push({
          id: `pt-rf-revoke-${Date.now()}`,
          date: todayStr,
          description: `환불 신청 적립 회수 (${orderNumber})`,
          amount: -earnedToRevoke,
          type: 'refund',
        });
      }
      if (usedToRestore > 0) {
        refundTxs.push({
          id: `pt-rf-restore-${Date.now() + 1}`,
          date: todayStr,
          description: `환불 신청 사용 포인트 반환 (${orderNumber})`,
          amount: usedToRestore,
          type: 'refund',
        });
      }

      setUser((prev) => ({
        ...prev,
        points: Math.max(0, prev.points + pointDiff),
        totalSpent: Math.max(0, prev.totalSpent - targetOrder.totalAmount),
        pointHistory: [...refundTxs, ...prev.pointHistory],
      }));
    }

    showToast(`📩 주문(${orderNumber}) 환불 신청이 접수되었습니다.`);
  };

  const handleReorderItems = (items: CartItem[]) => {
    items.forEach((item) => {
      handleAddToCart(item.packageItem, item.quantity, item.selectedAddons);
    });
    setIsCartOpen(true);
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
    if (user.isLoggedIn) {
      setUser((prev) => ({
        ...prev,
        points: prev.points + 1000,
        pointHistory: [
          {
            id: `pt-rev-${Date.now()}`,
            date: new Date().toLocaleDateString('ko-KR'),
            description: '포토/상품 후기 작성 적립',
            amount: 1000,
            type: 'earn',
          },
          ...prev.pointHistory,
        ],
      }));
    }
    showToast('⭐ 소중한 구매 후기가 등록되었습니다. (포인트 1,000P 지급 완료)');
  };

  const handleVoteHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-stone-800 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-stone-900/95 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold border border-stone-700 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLookup={() => setIsLookupOpen(true)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
        user={user}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero with Interactive Ginkgo Physics & Tree Shake */}
        <HeroSection
          harvestCount={harvestCount}
          onHarvestNut={handleHarvestNut}
          onOpenCertModal={() => setIsCertOpen(true)}
          couponUnlocked={couponUnlocked}
        />

        {/* 2. Story, Clean Process & Orchard Showcase */}
        <StoryAndProcessSection onOpenCertModal={() => setIsCertOpen(true)} />

        {/* 3. Product Catalog with Packages & Add-on selection */}
        <ProductCatalog
          onAddToCart={handleAddToCart}
          onDirectBuy={handleDirectBuy}
          onOpenB2BModal={() => setIsB2BOpen(true)}
        />

        {/* 4. Interactive Cooking Guide with Working Digital Timer */}
        <CookingSection />

        {/* 5. Family Intake & Supply Duration Calculator */}
        <IntakeCalculatorSection onAddToCart={handleAddToCart} />

        {/* 6. Real Customer Reviews & FAQ Accordion */}
        <ReviewAndFAQSection
          reviews={reviews}
          onOpenWriteReview={() => setIsWriteReviewOpen(true)}
          onOpenQnAModal={() => setIsQnAOpen(true)}
          onVoteHelpful={handleVoteHelpful}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenCertModal={() => setIsCertOpen(true)}
        onOpenLookup={() => setIsLookupOpen(true)}
        onOpenB2BModal={() => setIsB2BOpen(true)}
        onOpenMyPage={() => setIsMyPageOpen(true)}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedCheckout={handleProceedCheckout}
        couponUnlocked={couponUnlocked}
        user={user}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        couponUnlocked={couponUnlocked}
        user={user}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* MyPage Modal */}
      <MyPageModal
        isOpen={isMyPageOpen}
        onClose={() => setIsMyPageOpen(false)}
        user={user}
        orders={recentOrders}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onDemoLogin={handleDemoLogin}
        onRequestRefund={handleRequestRefund}
        onReorderItems={handleReorderItems}
      />

      {/* Delivery Tracking / Order Lookup Modal */}
      <OrderLookupModal
        isOpen={isLookupOpen}
        onClose={() => setIsLookupOpen(false)}
        recentOrders={recentOrders}
      />

      {/* Write Review Modal */}
      <ReviewWriteModal
        isOpen={isWriteReviewOpen}
        onClose={() => setIsWriteReviewOpen(false)}
        onSubmitReview={handleAddReview}
      />

      {/* Farm & Testing Certificates Modal */}
      <FarmCertificationModal
        isOpen={isCertOpen}
        onClose={() => setIsCertOpen(false)}
      />

      {/* B2B Wholesale Inquiry Modal */}
      <B2BInquiryModal
        isOpen={isB2BOpen}
        onClose={() => setIsB2BOpen(false)}
      />

      {/* Smart Ginkgo Q&A Assistant Modal */}
      <SmartQnAModal
        isOpen={isQnAOpen}
        onClose={() => setIsQnAOpen(false)}
      />
    </div>
  );
}
