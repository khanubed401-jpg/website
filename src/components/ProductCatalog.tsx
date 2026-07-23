import React, { useState, useMemo } from 'react';
import { 
  SlidersHorizontal, Filter, Grid2X2, Grid3X3, LayoutList, Search, X, 
  RotateCcw, ChevronDown, Check, Sparkles, Tag, ArrowUpDown
} from 'lucide-react';
import { Product, FilterState, CategoryType, CurrencyCode, ProductColor } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  currency: CurrencyCode;
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ProductColor, stitching: 'Unstitched' | 'Standard Stitched') => void;
}

const ALL_CATEGORIES: CategoryType[] = [
  'All',
  'Lawn & Cotton',
  'Stitched Prêt',
  'Unstitched Suits',
  'Sarees & Lehengas',
  "Men's Collection",
  'Western Wear',
  'Festive Velvet & Silk',
  'Sale & Clearance'
];

const FABRIC_OPTIONS = ['Swiss Lawn', 'Raw Silk', 'Jacquard Cotton', 'Chiffon', 'Velvet', 'Organza', 'Cotton Satin'];
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Unstitched'];
const PIECE_OPTIONS = ['1 Piece', '2 Piece', '3 Piece', 'Saree Set', 'Lehenga Set'];

export function ProductCatalog({
  products,
  currency,
  filters,
  onFilterChange,
  onResetFilters,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart
}: ProductCatalogProps) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [gridLayout, setGridLayout] = useState<'3' | '4' | 'list'>('3');

  // Computed Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(query);
        const matchCategory = p.category.toLowerCase().includes(query);
        const matchFabric = p.fabric.toLowerCase().includes(query);
        if (!matchName && !matchCategory && !matchFabric) return false;
      }

      // Category
      if (filters.category !== 'All' && filters.category !== 'Sale & Clearance') {
        if (p.category !== filters.category) return false;
      } else if (filters.category === 'Sale & Clearance') {
        if (!p.discountPercent || p.discountPercent <= 0) return false;
      }

      // Price Range
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;

      // Sizes
      if (filters.sizes.length > 0) {
        const hasSizeMatch = p.sizes.some(s => filters.sizes.includes(s));
        if (!hasSizeMatch) return false;
      }

      // Fabrics
      if (filters.fabrics.length > 0) {
        const hasFabricMatch = filters.fabrics.some(f => p.fabric.toLowerCase().includes(f.toLowerCase()));
        if (!hasFabricMatch) return false;
      }

      // Piece counts
      if (filters.pieceCounts.length > 0) {
        if (!filters.pieceCounts.includes(p.pieceCount)) return false;
      }

      // In stock
      if (filters.inStockOnly && !p.inStock) return false;

      // Discount only
      if (filters.discountOnly && (!p.discountPercent || p.discountPercent <= 0)) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // featured
    });
  }, [products, filters]);

  // Active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'All') count++;
    if (filters.minPrice > 0 || filters.maxPrice < 350) count++;
    if (filters.sizes.length > 0) count += filters.sizes.length;
    if (filters.fabrics.length > 0) count += filters.fabrics.length;
    if (filters.pieceCounts.length > 0) count += filters.pieceCounts.length;
    if (filters.inStockOnly) count++;
    if (filters.discountOnly) count++;
    return count;
  }, [filters]);

  const toggleSizeFilter = (size: string) => {
    const updated = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: updated });
  };

  const toggleFabricFilter = (fabric: string) => {
    const updated = filters.fabrics.includes(fabric)
      ? filters.fabrics.filter(f => f !== fabric)
      : [...filters.fabrics, fabric];
    onFilterChange({ ...filters, fabrics: updated });
  };

  const togglePieceFilter = (piece: string) => {
    const updated = filters.pieceCounts.includes(piece)
      ? filters.pieceCounts.filter(p => p !== piece)
      : [...filters.pieceCounts, piece];
    onFilterChange({ ...filters, pieceCounts: updated });
  };

  return (
    <section id="catalog-section" className="py-10 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Catalog Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <h2 className="text-2xl font-light italic serif text-stone-900 flex items-center space-x-3">
              <span>Online Catalog</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider bg-stone-100 text-stone-800 px-2.5 py-1 rounded-full border border-stone-200">
                {filteredProducts.length} Items
              </span>
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Browse our catalog with custom tailoring, size selections, and express delivery.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center space-x-2 bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all relative"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="bg-white text-stone-900 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Selector */}
            <div className="flex items-center space-x-2 bg-stone-100 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-600" />
              <span className="text-stone-400 font-normal">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
                className="bg-transparent font-bold text-stone-900 outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated ★</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* Layout Switcher */}
            <div className="hidden sm:flex items-center bg-stone-100 rounded-full p-1 space-x-1">
              <button
                onClick={() => setGridLayout('3')}
                className={`p-1.5 rounded-full transition-all ${
                  gridLayout === '3' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-700'
                }`}
                title="3 Grid View"
              >
                <Grid2X2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setGridLayout('4')}
                className={`p-1.5 rounded-full transition-all ${
                  gridLayout === '4' ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-700'
                }`}
                title="4 Grid View"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pill Tabs */}
        <div className="my-6 flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onFilterChange({ ...filters, category: cat })}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                filters.category === cat
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="mb-6 flex items-center flex-wrap gap-2 p-3 bg-stone-50 rounded-lg border border-stone-200 text-xs font-sans">
            <span className="font-bold text-stone-900 uppercase tracking-widest text-[10px] flex items-center space-x-1 mr-1">
              <Filter className="w-3 h-3 text-stone-600" />
              <span>Active:</span>
            </span>

            {filters.category !== 'All' && (
              <span className="bg-white border border-stone-200 text-stone-900 px-2.5 py-1 text-[11px] font-medium flex items-center space-x-1">
                <span>{filters.category}</span>
                <button onClick={() => onFilterChange({ ...filters, category: 'All' })} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}

            {filters.sizes.map((s) => (
              <span key={s} className="bg-white border border-stone-200 text-stone-900 px-2.5 py-1 text-[11px] font-medium flex items-center space-x-1">
                <span>Size: {s}</span>
                <button onClick={() => toggleSizeFilter(s)} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            ))}

            {filters.fabrics.map((f) => (
              <span key={f} className="bg-white border border-stone-200 text-stone-900 px-2.5 py-1 text-[11px] font-medium flex items-center space-x-1">
                <span>{f}</span>
                <button onClick={() => toggleFabricFilter(f)} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            ))}

            {filters.inStockOnly && (
              <span className="bg-white border border-stone-200 text-stone-900 px-2.5 py-1 text-[11px] font-medium flex items-center space-x-1">
                <span>In Stock Only</span>
                <button onClick={() => onFilterChange({ ...filters, inStockOnly: false })} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}

            <button
              onClick={onResetFilters}
              className="text-stone-900 font-bold uppercase tracking-wider text-[10px] underline ml-2 flex items-center space-x-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All</span>
            </button>
          </div>
        )}

        {/* Main Catalog Layout (Sidebar + Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6 bg-white p-6 border border-stone-200 h-fit">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 flex items-center space-x-2">
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
              </h3>
              {activeFilterCount > 0 && (
                <button
                  onClick={onResetFilters}
                  className="text-[10px] text-stone-500 font-bold uppercase tracking-widest hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-2">
                Price Range
              </h4>
              <div className="flex items-center justify-between text-xs text-stone-900 font-bold mb-2">
                <span>${filters.minPrice}</span>
                <span>${filters.maxPrice}+</span>
              </div>
              <input
                type="range"
                min="0"
                max="350"
                step="10"
                value={filters.maxPrice}
                onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                className="w-full accent-stone-900 cursor-pointer"
              />
            </div>

            {/* Sizes */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-2">
                Sizes
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {SIZE_OPTIONS.map((size) => {
                  const isSelected = filters.sizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => toggleSizeFilter(size)}
                      className={`px-3 py-1.5 text-xs font-bold border transition-all ${
                        isSelected
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-2">
                Fabric Material
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {FABRIC_OPTIONS.map((fabric) => {
                  const isSelected = filters.fabrics.includes(fabric);
                  return (
                    <label
                      key={fabric}
                      className="flex items-center space-x-2 text-xs text-stone-700 cursor-pointer hover:text-stone-900"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFabricFilter(fabric)}
                        className="rounded-none border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer"
                      />
                      <span>{fabric}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Piece Count */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-2">
                Pieces
              </h4>
              <div className="space-y-1.5">
                {PIECE_OPTIONS.map((piece) => {
                  const isSelected = filters.pieceCounts.includes(piece);
                  return (
                    <label
                      key={piece}
                      className="flex items-center space-x-2 text-xs text-stone-700 cursor-pointer hover:text-stone-900"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => togglePieceFilter(piece)}
                        className="rounded-none border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer"
                      />
                      <span>{piece}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Toggles */}
            <div className="pt-2 border-t border-stone-200 space-y-2">
              <label className="flex items-center justify-between text-xs font-semibold text-stone-800 cursor-pointer">
                <span>In Stock Only</span>
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => onFilterChange({ ...filters, inStockOnly: e.target.checked })}
                  className="accent-stone-900 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs font-semibold text-stone-800 cursor-pointer">
                <span>Discounted Items</span>
                <input
                  type="checkbox"
                  checked={filters.discountOnly}
                  onChange={(e) => onFilterChange({ ...filters, discountOnly: e.target.checked })}
                  className="accent-stone-900 cursor-pointer"
                />
              </label>
            </div>

            <button
              onClick={onResetFilters}
              className="w-full bg-stone-900 text-white text-xs font-bold uppercase tracking-widest py-3 mt-4 hover:bg-stone-800 transition-colors"
            >
              Reset Filters
            </button>
          </aside>

          {/* Product Grid Area */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 px-4 bg-stone-50 border border-stone-200">
                <Search className="w-10 h-10 text-stone-400 mx-auto mb-3" />
                <h3 className="text-lg font-light italic serif text-stone-900">
                  No Items Matching Your Criteria
                </h3>
                <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                  Try clearing filter parameters or search for a broader term.
                </p>
                <button
                  onClick={onResetFilters}
                  className="mt-4 px-6 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                gridLayout === '4'
                  ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-2 md:grid-cols-3'
              }`}>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={onToggleWishlist}
                    onQuickView={onQuickView}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Slideover Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden animate-fadeIn">
          <div className="bg-white w-4/5 max-w-xs h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <h3 className="font-serif font-bold text-gray-900 text-base">Filter Options</h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-gray-500 hover:text-gray-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Price Range */}
              <div className="my-4">
                <span className="text-xs font-bold text-gray-800 uppercase block mb-1">Max Price: ${filters.maxPrice}</span>
                <input
                  type="range"
                  min="0"
                  max="350"
                  step="10"
                  value={filters.maxPrice}
                  onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                  className="w-full accent-emerald-900"
                />
              </div>

              {/* Size */}
              <div className="my-4">
                <span className="text-xs font-bold text-gray-800 uppercase block mb-2">Sizes</span>
                <div className="flex flex-wrap gap-1.5">
                  {SIZE_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSizeFilter(s)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border ${
                        filters.sizes.includes(s) ? 'bg-emerald-900 text-amber-100 border-emerald-900' : 'bg-white text-gray-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 flex gap-2">
              <button
                onClick={() => {
                  onResetFilters();
                  setIsMobileFilterOpen(false);
                }}
                className="flex-1 py-2.5 bg-gray-100 text-gray-800 font-bold text-xs rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-emerald-900 text-amber-100 font-bold text-xs rounded-xl"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
