import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    toastMessage,
    subtotal,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    clearCart,
    dismissToast,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
    window.setTimeout(() => {
      setCheckedOut(false);
      closeDrawer();
    }, 2800);
  };

  return (
    <>
      {/* Subtle Bottom-Right Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[95] flex items-center gap-3 px-4 py-3 rounded-[14px] bg-[#1F1F1C] border border-[#D9BC72] text-white shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D9BC72] shrink-0" />
            <span className="text-[13px] font-medium">{toastMessage}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-white/50 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Cart Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-[105] bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[110] w-full max-w-[420px] bg-[#111110] border-l border-white/20 text-white flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-white/15 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#D9BC72]" />
                  <h2 className="font-display text-[32px] leading-none tracking-[-0.03em] text-[#D9BC72]">
                    YOUR ATELIER BAG
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close bag"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D9BC72] hover:text-[#1F1F1C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Items Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {checkedOut ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#D9BC72] text-[#1F1F1C] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-4xl text-[#D9BC72]">ORDER CONFIRMED</h3>
                    <p className="text-sm text-white/75 mt-2 max-w-xs">
                      Faleminderit! Your Tirana courier dispatch is being prepared by Arbër Barbershop.
                    </p>
                  </div>
                ) : items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <ShoppingBag className="w-12 h-12 text-white/20 mb-3" />
                    <p className="font-display text-3xl text-white/75">YOUR BAG IS EMPTY</p>
                    <p className="text-sm text-white/50 mt-1 mb-6">
                      Explore walnut combs, gold trimmers, and Tirana grooming clays.
                    </p>
                    <Link
                      to="/shop"
                      onClick={closeDrawer}
                      className="px-5 py-2.5 rounded-[10px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-sm"
                    >
                      Browse Shop →
                    </Link>
                  </div>
                ) : (
                  items.map((entry) => (
                    <div
                      key={`${entry.product.id}-${entry.variant}`}
                      className="flex gap-4 p-3.5 rounded-[14px] bg-[#1F1F1C] border border-white/15"
                    >
                      <img
                        src={entry.product.image}
                        alt={entry.product.name}
                        className="w-20 h-20 rounded-[10px] object-cover shrink-0 border border-white/15"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/shop/${entry.product.slug}`}
                            onClick={closeDrawer}
                            className="font-display text-[22px] leading-none text-[#D9BC72] hover:underline truncate"
                          >
                            {entry.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(entry.product.id, entry.variant)}
                            aria-label="Remove item"
                            className="text-white/40 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[12px] text-white/60 mt-1">{entry.variant}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-[8px] border border-white/20 bg-black">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(entry.product.id, entry.variant, entry.quantity - 1)
                              }
                              className="p-1.5 text-white/75 hover:text-[#D9BC72] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-[13px] font-bold">{entry.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(entry.product.id, entry.variant, entry.quantity + 1)
                              }
                              className="p-1.5 text-white/75 hover:text-[#D9BC72] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-shoulders font-bold text-[22px] text-white">
                            €{(entry.product.price * entry.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer Checkout */}
              {items.length > 0 && !checkedOut && (
                <div className="p-6 border-t border-white/15 bg-[#161614] space-y-4">
                  <div className="flex items-center justify-between text-sm text-white/70">
                    <span>Tirana Same-Day Delivery</span>
                    <span className="text-[#D9BC72] font-semibold">FREE</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">Subtotal</span>
                    <span className="font-display text-4xl text-[#D9BC72]">
                      €{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3.5 rounded-[12px] bg-[#D9BC72] text-[#1F1F1C] font-bold text-[15px] hover:bg-white transition-colors cursor-pointer"
                  >
                    Complete Order (€{subtotal.toFixed(2)})
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
