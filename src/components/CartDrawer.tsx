import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Heart, Trash2, X, Plus, Minus, CreditCard, Sparkles, CheckCircle, Ticket, Loader2 } from "lucide-react";
import { CartItem, MenuItem } from "../types";
import { MENU_ITEMS } from "../data";

interface CartDrawerProps {
  cartOpen: boolean;
  onCartClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  
  wishlistOpen: boolean;
  onWishlistClose: () => void;
  wishlist: string[];
  onToggleWishlist: (itemId: string) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function CartDrawer({
  cartOpen,
  onCartClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  
  wishlistOpen,
  onWishlistClose,
  wishlist,
  onToggleWishlist,
  onAddToCart,
}: CartDrawerProps) {
  // Coupon State
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Checkout State
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    const code = promoCode.trim().toUpperCase();

    if (code === "CHEFMARCUS" || code === "HAVENWINE") {
      setDiscount(0.20); // 20% discount
      setAppliedPromo(code);
    } else if (code === "HAVEN10" || code === "ELIXIRGOLD") {
      setDiscount(0.10); // 10% discount
      setAppliedPromo(code);
    } else {
      setPromoError("Invalid promotional coupon code.");
    }
  };

  const handleCheckoutSubmit = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setOrderId("TH-" + Math.floor(100000 + Math.random() * 900000));
      setCheckingOut(false);
      setCheckoutComplete(true);
    }, 2000);
  };

  const handleResetCheckout = () => {
    onClearCart();
    setAppliedPromo(null);
    setDiscount(0);
    setPromoCode("");
    setCheckoutComplete(false);
    onCartClose();
  };

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  const discountAmount = subtotal * discount;
  const tax = (subtotal - discountAmount) * 0.085; // 8.5%
  const deliveryFee = subtotal > 40 ? 0 : 5.00;
  const total = (subtotal - discountAmount) + tax + deliveryFee;

  // Retrieve wishlist items
  const wishlistItems = MENU_ITEMS.filter(item => wishlist.includes(item.id));

  return (
    <>
      {/* 1. SHOPPING CART SIDEBAR */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCartClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-white dark:bg-neutral-950 flex flex-col justify-between shadow-2xl border-l border-neutral-200 dark:border-neutral-900"
              >
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 dark:border-neutral-900 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <ShoppingBag className="h-5 w-5 text-gold-500" />
                    <h3 className="font-serif font-bold text-lg text-neutral-900 dark:text-white">Gourmet Order</h3>
                  </div>
                  <button
                    id="cart-close-btn"
                    onClick={onCartClose}
                    className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg text-neutral-400 hover:text-neutral-500 focus:outline-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Body Scrolling Content */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  <AnimatePresence mode="wait">
                    {checkoutComplete ? (
                      /* Receipt card output */
                      <motion.div
                        key="checkout-complete"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-4 py-8"
                      >
                        <div className="p-3 bg-green-500 text-white rounded-full inline-block animate-bounce mb-2">
                          <CheckCircle className="h-8 w-8" />
                        </div>
                        <h4 className="text-xl font-serif font-bold text-neutral-900 dark:text-white">Kitchen Order Transmitted</h4>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto leading-relaxed">
                          Your order has been logged under id: <span className="font-mono text-gold-500 font-bold">{orderId}</span>. Marcus's kitchen team has already started preparation.
                        </p>

                        {/* Itemized receipt details */}
                        <div className="bg-neutral-50 dark:bg-neutral-900/60 p-5 rounded-xl border border-neutral-200 dark:border-neutral-900 text-left text-xs font-mono space-y-2 mt-4">
                          <span className="block text-center font-serif text-sm font-semibold tracking-wider text-neutral-400 uppercase mb-3">Receipt Summary</span>
                          {cart.map(item => (
                            <div key={item.id} className="flex justify-between text-neutral-700 dark:text-neutral-300">
                              <span>{item.menuItem.name} (x{item.quantity})</span>
                              <span>${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                          <div className="border-t border-dashed border-neutral-300 dark:border-neutral-800 pt-2 mt-2 space-y-1">
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Subtotal</span>
                              <span>${subtotal.toFixed(2)}</span>
                            </div>
                            {discount > 0 && (
                              <div className="flex justify-between text-gold-500">
                                <span>Discount</span>
                                <span>-${discountAmount.toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Taxes (8.5%)</span>
                              <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-400">Est. Shipping</span>
                              <span>{deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between font-bold text-neutral-950 dark:text-white text-sm pt-1 border-t border-dashed border-neutral-300 dark:border-neutral-800">
                              <span>TOTAL</span>
                              <span>${total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          id="cart-reset-checkout-btn"
                          onClick={handleResetCheckout}
                          className="w-full py-3 bg-neutral-900 dark:bg-neutral-800 hover:bg-gold-500 hover:text-neutral-950 text-white rounded-xl text-xs font-bold transition-all mt-6 cursor-pointer"
                        >
                          Complete & Close
                        </button>
                      </motion.div>
                    ) : cart.length === 0 ? (
                      <motion.div
                        key="cart-empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                      >
                        <ShoppingBag className="h-10 w-10 text-neutral-300 mx-auto mb-4" />
                        <h4 className="text-sm font-semibold text-neutral-400">No plates added yet</h4>
                        <p className="text-xs text-neutral-500 font-light max-w-[200px] mx-auto mt-1">Explore our dining list or craft your own AI customized plate.</p>
                      </motion.div>
                    ) : (
                      <motion.div key="cart-items" className="space-y-4">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center space-x-4 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-900/60"
                          >
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            
                            <div className="flex-grow">
                              <h4 className="text-sm font-serif font-bold text-neutral-900 dark:text-white leading-tight">
                                {item.menuItem.name}
                              </h4>
                              {item.isCustom && (
                                <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono text-purple-500 bg-purple-500/10 px-1 rounded mt-0.5 font-bold">
                                  <Sparkles className="h-2 w-2" />
                                  AI Plate Design
                                </span>
                              )}
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">${item.menuItem.price.toFixed(2)}</p>
                              
                              {/* Quantity selectors */}
                              <div className="flex items-center space-x-2.5 mt-2">
                                <button
                                  id={`q-dec-${item.id}`}
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  className="p-1 rounded-md bg-white dark:bg-neutral-800 hover:bg-neutral-150 border border-neutral-200 dark:border-neutral-700 text-neutral-600 focus:outline-none"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="text-xs font-semibold font-mono text-neutral-800 dark:text-white">{item.quantity}</span>
                                <button
                                  id={`q-inc-${item.id}`}
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  className="p-1 rounded-md bg-white dark:bg-neutral-800 hover:bg-neutral-150 border border-neutral-200 dark:border-neutral-700 text-neutral-600 focus:outline-none"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>

                            <button
                              id={`item-remove-${item.id}`}
                              onClick={() => onRemoveItem(item.id)}
                              className="p-2 hover:bg-red-500/10 text-neutral-400 hover:text-red-500 rounded-lg transition-all focus:outline-none"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer totals & checkout triggers (Only when not empty and not complete) */}
                {cart.length > 0 && !checkoutComplete && (
                  <div className="p-6 border-t border-neutral-100 dark:border-neutral-900 space-y-4 bg-neutral-50 dark:bg-neutral-950/40">
                    
                    {/* Promo input form */}
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-grow">
                        <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                        <input
                          id="promo-input"
                          type="text"
                          placeholder="PROMO CODE"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-500 uppercase focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <button
                        id="promo-apply-btn"
                        type="submit"
                        className="px-4 py-2 bg-neutral-900 hover:bg-gold-500 hover:text-neutral-950 text-white rounded-xl text-xs font-semibold border border-neutral-800 hover:border-gold-500 transition-all cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>

                    {promoError && <p className="text-[10px] text-red-500 font-mono">{promoError}</p>}
                    {appliedPromo && (
                      <p className="text-[10px] text-green-500 font-mono flex items-center gap-1 font-bold">
                        <CheckCircle className="h-3 w-3" /> Coupon [{appliedPromo}] applied!
                      </p>
                    )}

                    {/* Cost summary table */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Order Subtotal</span>
                        <span className="font-semibold text-neutral-800 dark:text-neutral-100">${subtotal.toFixed(2)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-gold-500 font-bold">
                          <span>Discount Applied</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Taxes (8.5%)</span>
                        <span className="font-semibold text-neutral-800 dark:text-neutral-100">${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Shipping Delivery</span>
                        <span className="font-semibold text-neutral-800 dark:text-neutral-100">
                          {deliveryFee === 0 ? <span className="text-green-500 font-bold">Free</span> : `$${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>
                      {deliveryFee > 0 && (
                        <p className="text-[9px] text-neutral-500 italic">Free delivery on orders exceeding $40.</p>
                      )}
                      
                      <div className="flex justify-between border-t border-neutral-200 dark:border-neutral-800 pt-3 text-sm font-bold text-neutral-900 dark:text-white">
                        <span>EST. TOTAL</span>
                        <span className="text-gold-600 dark:text-gold-400 font-serif text-lg">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      id="cart-checkout-btn"
                      onClick={handleCheckoutSubmit}
                      disabled={checkingOut}
                      className="w-full py-4 bg-gold-500 hover:bg-gold-600 disabled:bg-neutral-800 disabled:text-neutral-500 text-neutral-950 font-bold rounded-xl shadow-lg shadow-gold-500/15 flex items-center justify-center gap-2 focus:outline-none cursor-pointer"
                    >
                      {checkingOut ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span>Processing Payment...</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-5 w-5" />
                          <span>Place Gourmet Order</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. FAVORITES WISHLIST DRAWER (SLIDES IN FROM LEFT) */}
      <AnimatePresence>
        {wishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onWishlistClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 left-0 max-w-full flex">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="w-screen max-w-md bg-white dark:bg-neutral-950 flex flex-col justify-between shadow-2xl border-r border-neutral-200 dark:border-neutral-900"
              >
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 dark:border-neutral-900 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <Heart className="h-5 w-5 text-red-500 fill-current" />
                    <h3 className="font-serif font-bold text-lg text-neutral-900 dark:text-white">Your Favorites</h3>
                  </div>
                  <button
                    id="wishlist-close-btn"
                    onClick={onWishlistClose}
                    className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg text-neutral-400 hover:text-neutral-500 focus:outline-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Body lists */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-20">
                      <Heart className="h-10 w-10 text-neutral-300 mx-auto mb-4" />
                      <h4 className="text-sm font-semibold text-neutral-400">No bookmarked items</h4>
                      <p className="text-xs text-neutral-500 font-light max-w-[200px] mx-auto mt-1">Tap the heart badge on menu cards to save favorites.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {wishlistItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-900/60"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-grow">
                            <h4 className="text-sm font-serif font-bold text-neutral-900 dark:text-white leading-tight">
                              {item.name}
                            </h4>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">${item.price.toFixed(2)}</p>
                            
                            <button
                              id={`fav-add-to-cart-${item.id}`}
                              onClick={() => {
                                onAddToCart(item);
                                onToggleWishlist(item.id);
                              }}
                              className="px-3 py-1.5 bg-neutral-950 hover:bg-gold-500 hover:text-neutral-950 text-white rounded-lg text-[10px] font-semibold transition-all mt-2.5 focus:outline-none cursor-pointer"
                            >
                              Add & Remove Favorite
                            </button>
                          </div>

                          <button
                            id={`fav-delete-${item.id}`}
                            onClick={() => onToggleWishlist(item.id)}
                            className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-all focus:outline-none"
                          >
                            <X className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer actions */}
                <div className="p-6 border-t border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-950/40 text-center">
                  <button
                    id="wishlist-back-btn"
                    onClick={onWishlistClose}
                    className="w-full py-3 bg-neutral-900 dark:bg-neutral-800 hover:bg-neutral-750 text-white font-semibold text-xs rounded-xl focus:outline-none cursor-pointer"
                  >
                    Back to Dining Catalogue
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
