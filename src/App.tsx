import { useEffect, useState } from 'react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import {
  FloatingLiquidNav,
  type FloatingNavTabId,
} from './components/FloatingLiquidNav';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { PolicyModal, ReelModal, ReviewModal } from './components/Modals';
import { ProductPage, type PurchasePlan } from './components/ProductPage';
import type { CustomerReview, PolicyDoc, StudioReel } from './data/silvaData';

const CART_STORAGE_KEY = 'silva_moringa_cart_v1';

export default function App() {
  const [view, setView] = useState<'home' | 'product'>('home');
  const [activeNavTab, setActiveNavTab] = useState<FloatingNavTabId>('home');
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeReel, setActiveReel] = useState<StudioReel | null>(null);
  const [activeReview, setActiveReview] = useState<CustomerReview | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyDoc['id'] | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBagOpen(false);
        setActiveReel(null);
        setActiveReview(null);
        setActivePolicy(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (view !== 'home') {
      setActiveNavTab('shop');
      return;
    }

    const handleScroll = () => {
      const reviewsEl = document.getElementById('reviews');
      if (!reviewsEl) return;
      const rect = reviewsEl.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.55) {
        setActiveNavTab('reviews');
      } else {
        setActiveNavTab('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateHome = (sectionId?: string) => {
    setView('home');
    setActiveNavTab(sectionId === 'reviews' ? 'reviews' : 'home');
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateProduct = () => {
    setView('product');
    setActiveNavTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectFloatingTab = (tab: FloatingNavTabId) => {
    setActiveNavTab(tab);
    if (tab === 'home') {
      navigateHome();
    } else if (tab === 'shop') {
      navigateProduct();
    } else if (tab === 'reviews') {
      navigateHome('reviews');
    }
  };

  const addToCart = (plan: PurchasePlan, quantity: number) => {
    const unitPrice = plan === 'subscription' ? 40.8 : 48.0;
    const itemId = `moringa-100g-${plan}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { id: itemId, plan, quantity, unitPrice }];
    });
    setIsBagOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <div className="flex-1">
        {view === 'home' ? (
          <HomePage
            onNavigateProduct={navigateProduct}
            onSelectReel={(reel) => setActiveReel(reel)}
            onSelectReview={(review) => setActiveReview(review)}
          />
        ) : (
          <ProductPage
            cartCount={cartCount}
            onBackHome={() => navigateHome()}
            onAddToCart={addToCart}
            onOpenBag={() => setIsBagOpen(true)}
            onOpenLabCert={(id) => setActivePolicy(id)}
          />
        )}
      </div>

      <Footer
        onOpenPolicy={(id) => setActivePolicy(id)}
        onNavigateHome={navigateHome}
      />

      <FloatingLiquidNav
        activeTab={activeNavTab}
        onSelectTab={handleSelectFloatingTab}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
        onQuickAddDefault={() => addToCart('onetime', 1)}
      />

      <ReelModal
        reel={activeReel}
        onClose={() => setActiveReel(null)}
        onShopNow={navigateProduct}
      />

      <ReviewModal
        review={activeReview}
        onClose={() => setActiveReview(null)}
      />

      <PolicyModal
        policyId={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
