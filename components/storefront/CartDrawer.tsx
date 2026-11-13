"use client";

import React from "react";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, totalCount } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                Your Bag ({totalCount})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-neutral-400 hover:text-black transition-colors"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scarcity Banner in Cart */}
          <div className="bg-neutral-50 px-6 py-2.5 border-b border-neutral-100 text-[11px] text-neutral-600 flex items-center justify-between">
            <span>Drop Allocation Held for 10:00 mins</span>
            <span className="font-semibold text-black">101 Pieces Limit</span>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-400 space-y-3">
                <ShoppingBag className="h-10 w-10 stroke-[1] text-neutral-300" />
                <p className="text-sm font-medium">Your bag is currently empty.</p>
                <p className="text-xs text-neutral-500 max-w-xs">
                  All drops are strictly limited to 101 pieces worldwide. Secure yours before allocation closes.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Browse Drops
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-6 border-b border-neutral-100 last:border-0">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden bg-neutral-100 border border-neutral-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-black">
                        <h3 className="uppercase tracking-tight max-w-[180px] truncate">{item.title}</h3>
                        <p>£{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-[11px] text-neutral-500">
                        {item.size} • {item.colorway}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-neutral-200 text-xs">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-2.5 py-1 text-neutral-500 hover:text-black"
                        >
                          -
                        </button>
                        <span className="px-2 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-2.5 py-1 text-neutral-500 hover:text-black"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-neutral-400 hover:text-red-500 text-xs transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-neutral-100 bg-neutral-50/50 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">£{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Estimated Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              {/* Loyalty Earn Alert */}
              <div className="p-2.5 bg-neutral-100 rounded text-[11px] text-neutral-700 flex items-center justify-between">
                <span>Earn Selfmade Stars on this order:</span>
                <span className="font-bold text-black">+{Math.round(subtotal)} Stars</span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  alert("Proceeding to Stripe Checkout (Apple Pay / Google Pay / Cards)...");
                }}
                className="w-full flex items-center justify-center gap-2 bg-black py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-neutral-800 transition-all shadow-md"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[10px] text-center text-neutral-400">
                Encrypted Checkout • Apple Pay & Google Pay Supported
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
