import React, { useState } from 'react';
import { 
  Search, Heart, ShoppingBag, Menu, X, Globe, SlidersHorizontal, 
  Sparkles, PackageCheck, Star, ArrowRight, User
} from 'lucide-react';
import { CurrencyCode, CategoryType, Product } from '../types';
import { CURRENCIES, formatPrice } from '../data/currencies';

interface HeaderProps {
  currentCurrency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrderTracking: () => void;
  onSelectCategory: (category: CategoryType) => void;
  selectedCategory: CategoryType;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigateReviews: () => void;
  onNavigateCatalog: () => void;
}

export function Header({
  currentCurrency,
  onCurrencyChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrderTracking,
  onSelectCategory,
  selectedCategory,
  searchQuery,
  onSearchChange,
  products,
  onSelectProduct,
  onNavigateReviews,
  onNavigateCatalog
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const categories: { label: string; value: CategoryType; badge?: string }[] = [
    { label: 'All Catalog', value: 'All' },
    { label: 'Lawn & Cotton', value: 'Lawn & Cotton', badge: 'Hot' },
    { label: 'Stitched Prêt', value: 'Stitched Prêt', badge: 'New' },
    { label: 'Unstitched Suits', value: 'Unstitched Suits' },
    { label: 'Sarees & Lehengas', value: 'Sarees & Lehengas' },
    { label: "Men's Collection", value: "Men's Collection" },
    { label: 'Western Wear', value: 'Western Wear' },
    { label: 'Festive Velvet & Silk', value: 'Festive Velvet & Silk' },
    { label: 'Sale & Clearance', value: 'Sale & Clearance', badge: 'Sale' },
  ];

  const searchResults = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fabric.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs transition-all font-sans">
      {/* Top Utility Row */}
      <div className="bg-stone-50 border-b border-stone-200 py-1.5 px-4 text-xs text-stone-600 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6 font-medium">
            <span className="flex items-center space-x-1 text-stone-900">
              <Sparkles className="w-3.5 h-3.5 text-stone-700" />
              <span className="uppercase text-[11px] tracking-wider font-semibold">Kapda Bazaar Official Boutique</span>
            </span>
            <button 
              onClick={onOpenOrderTracking}
              className="hover:text-stone-900 flex items-center space-x-1 transition-colors"
            >
              <PackageCheck className="w-3.5 h-3.5 text-stone-600" />
              <span>Track Order</span>
            </button>
            <button
              onClick={onNavigateReviews}
              className="hover:text-stone-900 flex items-center space-x-1 transition-colors"
            >
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Reviews (4.9 ★)</span>
            </button>
          </div>

          <div className="flex items-center space-x-4">
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center space-x-1 px-2 py-0.5 rounded-md hover:bg-stone-200/60 transition-colors font-semibold text-stone-700 text-xs"
              >
                <Globe className="w-3.5 h-3.5 text-stone-600" />
                <span>{currentCurrency} ({CURRENCIES[currentCurrency].symbol})</span>
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-lg border border-stone-200 py-1 z-50">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        onCurrencyChange(code);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-stone-100 ${
                        currentCurrency === code ? 'text-stone-900 bg-stone-100 font-bold' : 'text-stone-700'
                      }`}
                    >
                      <span>{code}</span>
                      <span className="text-stone-400 font-mono">{CURRENCIES[code].symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="text-stone-300">|</span>
            <span className="text-stone-500 font-medium text-[11px]">Help: WhatsApp +1 (800) 527-321</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-6">
          
          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
            aria-label="Open mobile menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onNavigateCatalog}>
            <span className="text-2xl font-black tracking-tighter uppercase text-stone-900">
              Kapda Bazaar
            </span>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-md relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full bg-stone-100 border-none rounded-full py-2 pl-10 pr-4 text-xs font-medium text-stone-900 placeholder-stone-400 focus:ring-2 focus:ring-stone-200 outline-none transition-all"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-2.5" />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-600 text-xs font-bold"
                >
                  ×
                </button>
              )}
            </div>

            {/* Instant Search Suggestions Dropdown */}
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50 animate-fadeIn">
                <div className="p-3 bg-stone-100 border-b border-stone-200 flex items-center justify-between text-xs text-stone-900 font-bold uppercase tracking-wider">
                  <span>Search Suggestions</span>
                  <span className="text-stone-500 font-normal">{searchResults.length} Products Found</span>
                </div>
                {searchResults.length === 0 ? (
                  <div className="p-4 text-center text-xs text-stone-500">
                    No items match "{searchQuery}"
                  </div>
                ) : (
                  <div className="divide-y divide-stone-100 max-h-80 overflow-y-auto">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSelectProduct(item);
                          onSearchChange('');
                        }}
                        className="w-full text-left p-3 hover:bg-stone-100 flex items-center space-x-3 transition-colors group"
                      >
                        <img 
                          src={item.images[0]} 
                          alt={item.name} 
                          className="w-10 h-12 object-cover rounded-md border border-stone-200 shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-stone-900 truncate group-hover:underline">
                            {item.name}
                          </h4>
                          <span className="text-[11px] text-stone-500 block">
                            {item.category} • {item.pieceCount}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-stone-900">
                          {formatPrice(item.price, currentCurrency)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Controls (Wishlist & Cart & Currency) */}
          <div className="flex items-center space-x-3">
            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-stone-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center space-x-2 bg-stone-900 text-white hover:bg-stone-800 px-4 py-2 rounded-full transition-all shadow-sm active:scale-95"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">Bag</span>
              {cartCount > 0 && (
                <span className="bg-white text-stone-900 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-stone-100 border-none rounded-full pl-9 pr-4 py-2 text-xs font-medium text-stone-900 outline-none"
            />
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
          </div>
        </div>
      </div>

      {/* Desktop Category Navigation Tabs */}
      <nav className="hidden md:block bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-8 overflow-x-auto no-scrollbar py-3 text-xs font-medium uppercase tracking-widest">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  onSelectCategory(cat.value);
                  onNavigateCatalog();
                }}
                className={`transition-all whitespace-nowrap flex items-center space-x-1.5 ${
                  selectedCategory === cat.value
                    ? 'text-stone-900 underline underline-offset-4 font-bold'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                <span>{cat.label}</span>
                {cat.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                    cat.badge === 'Sale' ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-800'
                  }`}>
                    {cat.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex md:hidden animate-fadeIn">
          <div className="bg-white w-4/5 max-w-xs h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-900 text-amber-300 font-serif text-lg font-bold flex items-center justify-center">
                    K
                  </div>
                  <span className="font-serif font-bold text-lg text-emerald-900 uppercase">
                    KAPDA BAZAAR
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Currency Switcher */}
              <div className="my-4 p-3 bg-emerald-50/60 rounded-xl flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-900">Currency:</span>
                <select
                  value={currentCurrency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="bg-white border border-emerald-200 rounded-lg px-2 py-1 text-xs font-bold text-emerald-900 outline-none"
                >
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                    <option key={c} value={c}>{c} ({CURRENCIES[c].symbol})</option>
                  ))}
                </select>
              </div>

              {/* Category Links */}
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2 px-2">Categories</p>
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => {
                      onSelectCategory(cat.value);
                      onNavigateCatalog();
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      selectedCategory === cat.value ? 'bg-emerald-900 text-amber-100' : 'text-gray-700 hover:bg-emerald-50'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {cat.badge && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-400 text-emerald-950 font-bold">
                        {cat.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Utility links */}
              <div className="mt-6 pt-4 border-t border-gray-100 space-y-2">
                <button
                  onClick={() => {
                    onOpenOrderTracking();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 flex items-center space-x-2"
                >
                  <PackageCheck className="w-4 h-4 text-emerald-700" />
                  <span>Track My Order</span>
                </button>

                <button
                  onClick={() => {
                    onNavigateReviews();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 flex items-center space-x-2"
                >
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Customer Reviews</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 text-center text-[11px] text-gray-500">
              © Kapda Bazaar Official Store
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
