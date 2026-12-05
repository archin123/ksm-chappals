'use client';

import React, { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import EmptyState from '@/components/EmptyState';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('q') || '';
  const isSlipperOffer = searchParams.get('offer') === 'slippers';

  const { products, categories, slipperOffer } = useStore();

  // Filters state
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColour, setSelectedColour] = useState<string>('all');
  const [availability, setAvailability] = useState<'all' | 'in_stock' | 'out_of_stock'>('all');
  const [onlyDiscounted, setOnlyDiscounted] = useState<boolean>(isSlipperOffer);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState<'newest' | 'price_low' | 'price_high' | 'featured'>('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Extract all available sizes & colours from existing products
  const allSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes?.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [products]);

  const allColours = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.colours?.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [products]);

  // Max price among products
  const highestPrice = useMemo(() => {
    if (products.length === 0) return 5000;
    return Math.max(...products.map((p) => p.retail_price), 1000);
  }, [products]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => !p.is_hidden);

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          categories.find((c) => c.id === p.category_id)?.name.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      if (selectedCategory === 'slippers') {
        const slipperCatIds = categories.filter((c) => c.is_slipper).map((c) => c.id);
        result = result.filter((p) => slipperCatIds.includes(p.category_id));
      } else {
        result = result.filter(
          (p) =>
            p.category_id === selectedCategory ||
            categories.find((c) => c.id === p.category_id)?.slug === selectedCategory ||
            categories.find((c) => c.id === p.category_id)?.group === selectedCategory
        );
      }
    }

    // Size filter
    if (selectedSize !== 'all') {
      result = result.filter((p) => p.sizes?.includes(selectedSize));
    }

    // Colour filter
    if (selectedColour !== 'all') {
      result = result.filter((p) => p.colours?.includes(selectedColour));
    }

    // Availability filter
    if (availability === 'in_stock') {
      result = result.filter((p) => p.stock_status === 'in_stock' && p.stock_quantity > 0);
    } else if (availability === 'out_of_stock') {
      result = result.filter((p) => p.stock_status === 'out_of_stock' || p.stock_quantity <= 0);
    }

    // Discount filter
    if (onlyDiscounted) {
      result = result.filter((p) => {
        const cat = categories.find((c) => c.id === p.category_id);
        const hasSlipperOffer = cat?.is_slipper && slipperOffer.is_active && slipperOffer.discount_percentage > 0;
        return (p.retail_discount > 0) || hasSlipperOffer;
      });
    }

    // Price filter
    result = result.filter((p) => p.retail_price <= maxPrice);

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortBy === 'price_low') {
        return a.retail_price - b.retail_price;
      }
      if (sortBy === 'price_high') {
        return b.retail_price - a.retail_price;
      }
      if (sortBy === 'featured') {
        return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
      }
      return 0;
    });
  }, [
    products,
    categories,
    slipperOffer,
    searchQuery,
    selectedCategory,
    selectedSize,
    selectedColour,
    availability,
    onlyDiscounted,
    maxPrice,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedColour('all');
    setAvailability('all');
    setOnlyDiscounted(false);
    setMaxPrice(highestPrice);
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'all' ||
    selectedSize !== 'all' ||
    selectedColour !== 'all' ||
    availability !== 'all' ||
    onlyDiscounted ||
    maxPrice < highestPrice;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c8102e] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Catalog & Collections</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Shop All Products
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Browse authentic footwear, bags, rainwear, and daily accessories from Pollachi.
            </p>
          </div>

          {/* Quick Search */}
          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#c8102e]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-800"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#c8102e]" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Layout Grid: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs h-fit sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#c8102e]" />
                <span>Filters</span>
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-[#c8102e] hover:underline flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:border-[#c8102e] focus:outline-hidden"
              >
                <option value="all">All Categories</option>
                <option value="slippers">Slippers (Offer Eligible)</option>
                <option value="men">Men&apos;s Footwear</option>
                <option value="women">Women&apos;s Footwear</option>
                <option value="kids">Kids&apos; Footwear</option>
                <option value="shoes">Shoes</option>
                <option value="bags">Bags & Backpacks</option>
                <option value="accessories">Accessories</option>
                <option value="rainwear">Rainwear</option>
                <optgroup label="All Specific Categories">
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Slipper Offer Quick Filter */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyDiscounted}
                  onChange={(e) => setOnlyDiscounted(e.target.checked)}
                  className="w-4 h-4 text-[#c8102e] rounded border-gray-300 focus:ring-[#c8102e]"
                />
                <span className="text-sm font-semibold text-gray-800">
                  On Offer / Discounted Only
                </span>
              </label>
            </div>

            {/* Availability Filter */}
            <div className="pt-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                Availability
              </label>
              <div className="space-y-1.5 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="avail"
                    checked={availability === 'all'}
                    onChange={() => setAvailability('all')}
                    className="text-[#c8102e] focus:ring-[#c8102e]"
                  />
                  <span>All Items</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="avail"
                    checked={availability === 'in_stock'}
                    onChange={() => setAvailability('in_stock')}
                    className="text-[#c8102e] focus:ring-[#c8102e]"
                  />
                  <span>In Stock Only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="avail"
                    checked={availability === 'out_of_stock'}
                    onChange={() => setAvailability('out_of_stock')}
                    className="text-[#c8102e] focus:ring-[#c8102e]"
                  />
                  <span>Out of Stock</span>
                </label>
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                <span>Max Price</span>
                <span className="text-gray-900 font-extrabold">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="0"
                max={highestPrice}
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#c8102e] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>₹0</span>
                <span>₹{highestPrice}</span>
              </div>
            </div>

            {/* Size Filter */}
            {allSizes.length > 0 && (
              <div className="pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Size
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedSize('all')}
                    className={`text-xs px-2.5 py-1 rounded-md border ${
                      selectedSize === 'all'
                        ? 'border-[#c8102e] bg-[#c8102e] text-white font-bold'
                        : 'border-gray-200 text-gray-700 bg-gray-50'
                    }`}
                  >
                    All
                  </button>
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`text-xs px-2.5 py-1 rounded-md border ${
                        selectedSize === size
                          ? 'border-[#c8102e] bg-[#c8102e] text-white font-bold'
                          : 'border-gray-200 text-gray-700 bg-gray-50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colour Filter */}
            {allColours.length > 0 && (
              <div className="pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Colour
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedColour('all')}
                    className={`text-xs px-2.5 py-1 rounded-md border ${
                      selectedColour === 'all'
                        ? 'border-[#c8102e] bg-[#c8102e] text-white font-bold'
                        : 'border-gray-200 text-gray-700 bg-gray-50'
                    }`}
                  >
                    All
                  </button>
                  {allColours.map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedColour(col)}
                      className={`text-xs px-2.5 py-1 rounded-md border ${
                        selectedColour === col
                          ? 'border-[#c8102e] bg-[#c8102e] text-white font-bold'
                          : 'border-gray-200 text-gray-700 bg-gray-50'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Main Products Listing Area */}
          <main className="lg:col-span-3 space-y-6">
            {/* Top Toolbar: Result Count & Sorting */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <p className="text-gray-600 font-medium">
                Showing{' '}
                <span className="font-bold text-gray-900">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500 uppercase">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-gray-50 border border-gray-300 rounded-lg py-1.5 px-3 text-sm font-medium text-gray-800 focus:outline-hidden focus:border-[#c8102e]"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="featured">Featured Products</option>
                </select>
              </div>
            </div>

            {/* Products Grid (Mobile: 2 cols, Tablet: 3 cols, Desktop: 4 cols) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-gray-200 shadow-xs">
                <EmptyState
                  type="no-products"
                  title="No products added yet."
                  message="No products have been uploaded to the shop catalog yet. Shop owner can add real footwear & accessories through the Admin Dashboard."
                  actionText="Go to Admin Dashboard"
                  actionHref="/admin/products"
                />
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 border border-gray-200 shadow-xs">
                <EmptyState
                  type="no-search-results"
                  title="No products found."
                  message="No items match your active filter settings. Try adjusting your search term, size, or price range."
                  actionText="Clear All Filters"
                  actionHref="#"
                />
                <div className="text-center mt-2">
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#c8102e] hover:underline"
                  >
                    Click to reset filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-6 overflow-y-auto space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <h3 className="font-bold text-lg text-gray-900">Filters</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category */}
              <div className="mt-4">
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full text-sm bg-gray-50 border border-gray-300 rounded-lg p-2.5"
                >
                  <option value="all">All Categories</option>
                  <option value="slippers">Slippers (Offer Eligible)</option>
                  <option value="men">Men&apos;s Footwear</option>
                  <option value="women">Women&apos;s Footwear</option>
                  <option value="kids">Kids&apos; Footwear</option>
                  <option value="shoes">Shoes</option>
                  <option value="bags">Bags & Backpacks</option>
                  <option value="accessories">Accessories</option>
                  <option value="rainwear">Rainwear</option>
                </select>
              </div>

              {/* Mobile Availability */}
              <div className="mt-4">
                <label className="block text-xs font-bold uppercase text-gray-600 mb-2">
                  Availability
                </label>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="m_avail"
                      checked={availability === 'all'}
                      onChange={() => setAvailability('all')}
                      className="text-[#c8102e]"
                    />
                    <span>All Items</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="m_avail"
                      checked={availability === 'in_stock'}
                      onChange={() => setAvailability('in_stock')}
                      className="text-[#c8102e]"
                    />
                    <span>In Stock Only</span>
                  </label>
                </div>
              </div>

              {/* Mobile Offer Checkbox */}
              <div className="mt-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={onlyDiscounted}
                    onChange={(e) => setOnlyDiscounted(e.target.checked)}
                    className="w-4 h-4 text-[#c8102e]"
                  />
                  <span className="text-sm font-semibold text-gray-800">
                    On Offer / Discounted Only
                  </span>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={resetFilters}
                className="w-1/2 py-2.5 text-xs font-bold text-gray-700 bg-gray-100 rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-1/2 py-2.5 text-xs font-bold text-white bg-[#c8102e] rounded-xl shadow-xs"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
