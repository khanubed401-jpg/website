import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { Footer } from './components/Footer';

import { 
  Product, Review, CartItem, FilterState, CurrencyCode, 
  CategoryType, ProductColor, StitchingOption, CustomMeasurement, Order 
} from './types';
import { INITIAL_PRODUCTS } from './data/products';
import { INITIAL_REVIEWS } from './data/reviews';

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  minPrice: 0,
  maxPrice: 350,
  sizes: [],
  fabrics: [],
  searchQuery: '',
  sortBy: 'featured',
  inStockOnly: false,
  discountOnly: false,
  pieceCounts: []
};

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['kb-101', 'kb-102']);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [placedOrders, setPlacedOrders] = useState<Order[]>([]);

  // Modals state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);

  // Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; percent: number } | null>({
    code: 'KAPDA10',
    percent: 10
  });

  // Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const handleAddToCart = (
    product: Product,
    selectedSize: string,
    selectedColor: ProductColor,
    stitchingOption: StitchingOption,
    stitchingPrice: number = 0,
    quantity: number = 1,
    customMeasurements?: CustomMeasurement
  ) => {
    const lineId = `${product.id}-${selectedSize}-${stitchingOption}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: lineId,
          product,
          selectedSize: selectedSize || product.sizes[0] || 'Standard',
          selectedColor: selectedColor || product.colors[0],
          stitchingOption: stitchingOption || 'Unstitched',
          stitchingPrice,
          quantity,
          customMeasurements
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item)));
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyCoupon = (code: string) => {
    const upper = code.trim().toUpperCase();
    if (upper === 'KAPDA10') {
      setAppliedCoupon({ code: 'KAPDA10', percent: 10 });
      return true;
    }
    if (upper === 'WELCOME15') {
      setAppliedCoupon({ code: 'WELCOME15', percent: 15 });
      return true;
    }
    return false;
  };

  const handleAddReview = (newRev: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => {
    const created: Review = {
      ...newRev,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 1
    };
    setReviews((prev) => [created, ...prev]);
  };

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToReviews = () => {
    const el = document.getElementById('reviews-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-emerald-800 selection:text-amber-100 flex flex-col justify-between">
      <div>
        {/* Top Announcement Ticker */}
        <AnnouncementBar />

        {/* Header Navigation */}
        <Header
          currentCurrency={currency}
          onCurrencyChange={setCurrency}
          cartCount={totalCartCount}
          wishlistCount={wishlistIds.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
          onSelectCategory={(cat) => {
            setFilters((prev) => ({ ...prev, category: cat }));
            scrollToCatalog();
          }}
          selectedCategory={filters.category}
          searchQuery={filters.searchQuery}
          onSearchChange={(query) => {
            setFilters((prev) => ({ ...prev, searchQuery: query }));
            if (query.trim()) scrollToCatalog();
          }}
          products={products}
          onSelectProduct={(p) => setQuickViewProduct(p)}
          onNavigateReviews={scrollToReviews}
          onNavigateCatalog={scrollToCatalog}
        />

        {/* Hero Banner Carousel */}
        <HeroSlider
          onShopCategory={(cat) => {
            setFilters((prev) => ({ ...prev, category: cat }));
            scrollToCatalog();
          }}
        />

        {/* Category Visual Grid */}
        <CategoryGrid
          onSelectCategory={(cat) => {
            setFilters((prev) => ({ ...prev, category: cat }));
            scrollToCatalog();
          }}
        />

        {/* Online Catalog & Filter Options */}
        <ProductCatalog
          products={products}
          currency={currency}
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={(p, size, color, stitching) => {
            handleAddToCart(p, size, color, stitching, stitching === 'Standard Stitched' ? 20 : 0, 1);
          }}
        />

        {/* Store Customer Reviews Section */}
        <CustomerReviewsSection
          reviews={reviews}
          onAddReview={handleAddReview}
        />
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals & Slideover Drawers */}
      <ProductDetailModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={(p, size, color, option, fee, qty, measurements) => {
          handleAddToCart(p, size, color, option, fee, qty, measurements);
        }}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        reviews={reviews}
        onAddReview={handleAddReview}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        onProceedCheckout={() => setIsCheckoutOpen(true)}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistedProducts={wishlistedProducts}
        currency={currency}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={(p) => {
          handleAddToCart(p, p.sizes[0] || 'S', p.colors[0], 'Unstitched', 0, 1);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        currency={currency}
        appliedCoupon={appliedCoupon}
        onCompleteOrder={(newOrder) => {
          setPlacedOrders((prev) => [newOrder, ...prev]);
          setCartItems([]);
        }}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <OrderTrackingModal
        isOpen={isOrderTrackingOpen}
        onClose={() => setIsOrderTrackingOpen(false)}
        orders={placedOrders}
        currency={currency}
      />
    </div>
  );
}
