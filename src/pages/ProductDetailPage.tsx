import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const crossSell = PRODUCTS.find((p) => p.id !== product.id) ?? PRODUCTS[1];

  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [activePhoto, setActivePhoto] = useState<'studio' | 'lifestyle'>('studio');
  const [openAccordion, setOpenAccordion] = useState<string | null>('delivery');

  const accordions = [
    {
      id: 'delivery',
      title: 'Delivery and Returns',
      body: product.deliveryInfo,
    },
    {
      id: 'size',
      title: 'Size & Craft Specifications',
      body: `Dimensions: ${product.specs.size} • Material: ${product.specs.material} • Origin: ${product.specs.origin}`,
    },
    {
      id: 'guarantee',
      title: '100% Atelier Guarantee',
      body: product.guaranteeInfo,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F8F8] text-[#1F1F1C] pt-10 pb-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#555555] hover:text-[#111110] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Arbër E-Store</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Square Product Image + Lifestyle Toggle + 3 Expandable Accordions */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square rounded-[22px] overflow-hidden bg-[#111110] border border-[#E4E4E2] shadow-lg">
              <img
                src={activePhoto === 'studio' ? product.image : product.hoverImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActivePhoto('studio')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    activePhoto === 'studio'
                      ? 'bg-[#D9BC72] text-[#1F1F1C]'
                      : 'bg-black/70 text-white'
                  }`}
                >
                  Studio View
                </button>
                <button
                  type="button"
                  onClick={() => setActivePhoto('lifestyle')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    activePhoto === 'lifestyle'
                      ? 'bg-[#D9BC72] text-[#1F1F1C]'
                      : 'bg-black/70 text-white'
                  }`}
                >
                  In Use
                </button>
              </div>
            </div>

            {/* 3 Expandable Accordion Rows matching reference */}
            <div className="mt-6 space-y-2.5">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div
                    key={acc.id}
                    className="rounded-[14px] bg-white border border-[#E4E4E2] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-[#111110] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-sm text-[#555555] leading-relaxed">
                            {acc.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Badge, Title, Price, Quantity Stepper, Add to Cart, Cross-Sell */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {product.badge && (
                <span className="inline-block px-3 py-1 rounded-full bg-[#111110] text-[#D9BC72] text-[11px] font-bold tracking-[0.2em] uppercase">
                  {product.badge}
                </span>
              )}

              <h1 className="font-display text-[54px] sm:text-[68px] leading-[0.88] tracking-[-0.04em] text-[#111110] mt-3">
                {product.name}
              </h1>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#777777] mt-2">
                {product.brand}
              </p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-shoulders font-bold text-[42px] text-[#111110] leading-none">
                  €{product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-[#999999] line-through">
                    €{product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-5 text-[15px] text-[#444444] leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Variant Pills */}
              <div className="mt-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#666666] block mb-2.5">
                  Select Edition
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                        selectedVariant === variant
                          ? 'bg-[#111110] text-white border-[#111110]'
                          : 'bg-white text-[#1F1F1C] border-[#D4D4D0] hover:border-[#111110]'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Stepper + Add to Cart Pill */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-full bg-white border border-[#D4D4D0] px-2 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F0F0EC] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-base">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F0F0EC] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedVariant, quantity)}
                  className="flex-1 min-w-[210px] inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-[#111110] text-white font-bold text-sm hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to cart — €{(product.price * quantity).toFixed(2)}</span>
                </button>
              </div>
            </div>

            {/* Featured Product Cross-Sell Card */}
            <div className="mt-10 rounded-[18px] bg-white border border-[#E4E4E2] p-5">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#777777]">
                Featured Product Pairing
              </span>
              <div className="mt-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={crossSell.image}
                    alt={crossSell.name}
                    className="w-16 h-16 rounded-[12px] object-cover border border-black/10"
                  />
                  <div>
                    <Link
                      to={`/shop/${crossSell.slug}`}
                      className="font-display text-[26px] leading-none text-[#111110] hover:underline"
                    >
                      {crossSell.name}
                    </Link>
                    <p className="text-xs text-[#666666] mt-0.5">€{crossSell.price.toFixed(2)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(crossSell)}
                  className="px-4 py-2 rounded-full bg-[#F2F2EE] text-[#111110] text-xs font-bold hover:bg-[#D9BC72] transition-colors cursor-pointer shrink-0"
                >
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Shipping Guarantee Columns matching reference */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Truck,
              title: 'Fast & Free Delivery',
              desc: 'Same-day courier delivery inside Tirana on orders over €30.',
            },
            {
              icon: PackageCheck,
              title: 'Same-Day Shipping',
              desc: 'Orders placed before 16:00 CET leave our Myslym Shyri studio today.',
            },
            {
              icon: RefreshCw,
              title: 'Exchanges & Returns',
              desc: '30-day effortless returns and 2-year hardware guarantee.',
            },
          ].map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="rounded-[18px] bg-white border border-[#E4E4E2] p-6 flex items-start gap-4"
              >
                <span className="w-11 h-11 rounded-full bg-[#111110] text-[#D9BC72] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#111110] flex items-center gap-1.5">
                    {g.title}
                  </h3>
                  <p className="text-xs text-[#666666] mt-1 leading-relaxed">{g.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#777777]">
          <ShieldCheck className="w-4 h-4 text-[#111110]" />
          <span>100% Authentic Arbër Barbershop Grooming Supply — Tirana, Albania</span>
        </div>
      </div>
    </main>
  );
}
