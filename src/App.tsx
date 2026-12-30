import { useState, useEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import {
  CartItem,
  CategorySlug,
  ColorOption,
  CurrencyCode,
  Product,
} from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { CategoryGrid } from './components/CategoryGrid';
import { CatalogSection } from './components/CatalogSection';
import { LookbookSection } from './components/LookbookSection';
import { BrandStory } from './components/BrandStory';
import { ReviewsSection } from './components/ReviewsSection';
import { NewsletterFooter } from './components/NewsletterFooter';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ProductQuickView } from './components/ProductQuickView';
import { SearchModal } from './components/SearchModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';

const STORAGE_CART = 'kryze_cart_v1';
const STORAGE_WISHLIST = 'kryze_wishlist_v1';
const STORAGE_CURRENCY = 'kryze_currency_v1';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CURRENCY) as CurrencyCode | null;
      return saved && ['USD', 'INR', 'EUR', 'GBP'].includes(saved) ? saved : 'USD';
    } catch {
      return 'USD';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_WISHLIST);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [promoApplied, setPromoApplied] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENCY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout((window as unknown as { __kryzeToast?: number }).__kryzeToast);
    (window as unknown as { __kryzeToast?: number }).__kryzeToast = window.setTimeout(
      () => setToast(null),
      2600
    );
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, selectedSize: string, selectedColor: ColorOption) => {
      const key = `${product.id}__${selectedSize}__${selectedColor.name}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.id === key);
        if (existing) {
          return prev.map((i) =>
            i.id === key ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, { id: key, product, selectedSize, selectedColor, quantity: 1 }];
      });
      showToast(`Added ${product.name} (${selectedSize}) to bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const prod = PRODUCTS.find((p) => p.id === productId);
        if (exists) {
          showToast(`Removed ${prod?.name ?? 'item'} from saved`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${prod?.name ?? 'item'} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const handleApplyPromo = useCallback(
    (code: string) => {
      if (code.toUpperCase() === 'KRYZE15') {
        setPromoApplied(true);
        showToast('Promo code KRYZE15 applied — 15% off!');
        return true;
      }
      return false;
    },
    [showToast]
  );

  const handleOrderComplete = useCallback(() => {
    setCart([]);
    setPromoApplied(false);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-porcelain text-obsidian flex flex-col">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        currency={currency}
        onChangeCurrency={setCurrency}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        <Hero onSelectCategory={setActiveCategory} />
        <MarqueeStrip />
        <CategoryGrid onSelectCategory={setActiveCategory} />
        <CatalogSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onAddToCart={handleAddToCart}
        />
        <LookbookSection
          products={PRODUCTS}
          currency={currency}
          onQuickView={setQuickViewProduct}
          onAddToCart={handleAddToCart}
        />
        <BrandStory />
        <ReviewsSection />
      </main>

      <NewsletterFooter
        currency={currency}
        onChangeCurrency={setCurrency}
        onSelectCategory={setActiveCategory}
      />

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        currency={currency}
        promoApplied={promoApplied}
        onApplyPromo={handleApplyPromo}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistProducts}
        currency={currency}
        onRemove={handleToggleWishlist}
        onMoveToCart={handleAddToCart}
        onQuickView={setQuickViewProduct}
      />

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={PRODUCTS}
        currency={currency}
        onSelectProduct={setQuickViewProduct}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        currency={currency}
        promoApplied={promoApplied}
        onOrderComplete={handleOrderComplete}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] bg-obsidian text-porcelain px-5 py-3 shadow-2xl flex items-center gap-2.5 text-xs tracking-wide animate-fade-in-up max-w-[92vw]"
        >
          <span className="w-5 h-5 rounded-full bg-olive flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 text-white" />
          </span>
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
