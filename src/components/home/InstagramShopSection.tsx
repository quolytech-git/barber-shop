import { motion } from 'framer-motion';
import { ArrowRight, Eye, Heart, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INSTAGRAM_POSTS, SALON_INFO } from '../../data/salonData';
import { PRODUCTS } from '../../data/productsData';
import { useCart } from '../../context/CartContext';
import { ScrollReveal, SectionHeader } from '../MotionPrimitives';
import WatermarkMarquee from '../WatermarkMarquee';

export default function InstagramShopSection() {
  const { addToCart } = useCart();
  const featuredProducts = PRODUCTS.filter((p) => p.featuredOnHome).slice(0, 4);

  return (
    <>
      {/* Join Us / Instagram Strip Section */}
      <section className="relative py-14 sm:py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeader
            title="JOIN US"
            action={
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-medium text-white/90 hover:text-[#D9BC72] underline underline-offset-4 transition-colors"
              >
                Follow {SALON_INFO.displayBrand} on Instagram ({SALON_INFO.instagramHandle})
              </a>
            }
          />
        </div>

        {/* Continuous Horizontal Scrolling Instagram Strip */}
        <div className="mt-12 w-full overflow-hidden">
          <motion.div
            className="flex w-max gap-5 px-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-5 shrink-0">
                {INSTAGRAM_POSTS.map((post) => (
                  <a
                    key={`${dup}-${post.id}`}
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-[230px] sm:w-[270px] aspect-[4/5] rounded-[18px] overflow-hidden border border-white/25 bg-[#1F1F1C] shrink-0"
                  >
                    <img
                      src={post.image}
                      alt={post.tag}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />
                    <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/70 border border-[#D9BC72]/40 text-[10px] font-bold tracking-[0.18em] text-[#D9BC72]">
                      {post.tag}
                    </div>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <p className="text-[12px] text-white/90 leading-snug line-clamp-2">
                        {post.caption}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#D9BC72] font-semibold shrink-0">
                        <Heart className="w-3 h-3 fill-current" />
                        {post.likes}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <WatermarkMarquee text="THE SHOP" Icon={ShoppingCart} speedSeconds={24} />

      {/* Featured Shop Showcase (#la-boutique) */}
      <section id="la-boutique" className="relative py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <SectionHeader
            title={SALON_INFO.brandName}
            subtitle="Discover our expanded range of luxury grooming products — handcrafted walnut combs, gold trimmers, beard elixirs, and Tirana matte clays."
            action={
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-[10px] border border-white text-white text-[15px] font-medium hover:bg-[#D9BC72] hover:border-[#D9BC72] hover:text-[#1F1F1C] transition-all duration-300"
              >
                <span>Go to the shop</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />

          {/* 4 Featured Product Cards with Baroque Gold Frame & Hover Photo Swap */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {featuredProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delay={idx * 0.08}>
                <div className="group relative rounded-[22px] bg-[#1F1F1C]/85 border border-white/25 overflow-hidden hover:border-[#D9BC72] transition-colors duration-300 flex flex-col">
                  {/* Image Box with Ornate Gold Rim & Hover Swap */}
                  <Link
                    to={`/shop/${product.slug}`}
                    className="relative block aspect-square overflow-hidden bg-[#0E0E0C]"
                  >
                    {/* Rest Studio Photo */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />
                    {/* Hover Lifestyle Swap Photo */}
                    <img
                      src={product.hoverImage}
                      alt={`${product.name} in use`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                    />

                    {/* Subtle Gold Baroque Corner Accent */}
                    <div className="pointer-events-none absolute inset-3 rounded-[14px] border border-[#D9BC72]/30 group-hover:border-[#D9BC72]/70 transition-colors" />

                    {/* Top-Right Circular White Eye Badge */}
                    <span className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white text-[#1F1F1C] flex items-center justify-center shadow-lg group-hover:bg-[#D9BC72] transition-colors">
                      <Eye className="w-4 h-4" />
                    </span>

                    {product.badge && (
                      <span className="absolute top-5 left-5 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#D9BC72]/50 text-[#D9BC72] text-[10px] font-bold tracking-wider">
                        {product.badge}
                      </span>
                    )}
                  </Link>

                  {/* Product Card Footer */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/shop/${product.slug}`}>
                        <h3 className="font-display text-[32px] leading-[0.9] tracking-[-0.04em] text-[#D9BC72] group-hover:text-white transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-[13px] font-medium text-[#D9BC72]/80 mt-1">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-shoulders font-bold text-[26px] leading-none text-white">
                          €{product.price.toFixed(2)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-[13px] text-white/40 line-through">
                            €{product.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white/10 border border-white/25 text-white text-[12px] font-semibold hover:bg-[#D9BC72] hover:text-[#1F1F1C] hover:border-[#D9BC72] transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
