import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function ShopPage() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    /* Light Storefront Section matching reference /e-commerce page below black navbar */
    <main className="min-h-screen bg-[#F8F8F8] text-[#1F1F1C] pt-12 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Eyebrow + Title */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[12px] uppercase tracking-[0.24em] font-bold text-[#666666]">
            Tirana Atelier / E-Store
          </span>
          <h1 className="font-display text-[64px] sm:text-[92px] leading-[0.88] tracking-[-0.04em] text-[#111110] mt-2">
            MY PRODUCTS
          </h1>
          <p className="mt-3 text-[15px] text-[#555555]">
            12 curated grooming essentials tested daily on our chairs in Tirana — handcrafted combs,
            cordless gold clippers, and botanical beard elixirs.
          </p>
        </div>

        {/* Category Cards Grid matching reference ("COMBS €12.99 AND UP", etc.) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() =>
                  setSelectedCategory(active ? 'All' : cat.name)
                }
                className={`group rounded-[18px] p-4 border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                  active
                    ? 'bg-[#111110] text-white border-[#111110] shadow-xl'
                    : 'bg-white text-[#1F1F1C] border-[#E4E4E2] hover:border-[#111110]'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-14 h-14 rounded-[12px] object-cover shrink-0 border border-black/10"
                />
                <div className="min-w-0">
                  <span
                    className={`font-display text-[20px] xl:text-[22px] leading-[0.95] block ${
                      active ? 'text-[#D9BC72]' : 'text-[#111110]'
                    }`}
                  >
                    {cat.name.toUpperCase()}
                  </span>
                  <span
                    className={`text-[11px] font-bold tracking-wider block mt-1 ${
                      active ? 'text-white/75' : 'text-[#666666]'
                    }`}
                  >
                    {cat.startingPrice}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter / Search / Sort Controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-[16px] border border-[#E4E4E2]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search walnut combs, trimmers, beard oils..."
              className="w-full pl-10 pr-4 py-2.5 rounded-[10px] bg-[#F4F4F2] text-sm text-[#1F1F1C] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#D9BC72]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="px-3.5 py-2 rounded-[10px] bg-[#D9BC72]/25 text-[#1F1F1C] text-xs font-bold cursor-pointer"
              >
                Clear Filter ({selectedCategory}) ×
              </button>
            )}

            <div className="inline-flex items-center gap-2 text-sm">
              <SlidersHorizontal className="w-4 h-4 text-[#666666]" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="rounded-[10px] bg-[#F4F4F2] px-3 py-2 text-xs font-semibold text-[#1F1F1C] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* 4-Column Product Storefront Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              whileHover={{ y: -4 }}
              className="group rounded-[20px] bg-white border border-[#E4E4E2] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-shadow"
            >
              <div>
                <Link
                  to={`/shop/${product.slug}`}
                  className="relative block aspect-square bg-[#111110] overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} lifestyle`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />

                  {product.badge && (
                    <span
                      className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                        product.badge === 'SALE'
                          ? 'bg-[#D9BC72] text-[#1F1F1C]'
                          : 'bg-[#111110] text-white'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}
                </Link>

                <div className="p-5">
                  <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#888888]">
                    {product.brand}
                  </span>
                  <Link to={`/shop/${product.slug}`}>
                    <h2 className="font-display text-[30px] leading-[0.92] text-[#111110] mt-1 hover:text-[#634334] transition-colors">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="mt-2 text-xs text-[#666666] line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                <div>
                  <span className="font-shoulders font-bold text-[26px] text-[#111110] leading-none">
                    €{product.price.toFixed(2)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="ml-2 text-xs text-[#999999] line-through">
                      €{product.compareAtPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#111110] text-white text-xs font-bold hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Buy Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
