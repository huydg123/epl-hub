'use client';

import React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items: cartItems, updateQuantity, removeFromCart, totalPrice } = useCartStore();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 space-y-6">
        <div className="text-7xl select-none filter drop-shadow-[0_10px_10px_rgba(255,255,255,0.05)]">🛒</div>
        <h1 className="text-2xl font-black text-white">Your Shopping Cart is Empty</h1>
        <p className="text-sm text-gray-400">Explore the shop and pick official home/away jersey kits to support your team.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-pl-green text-pl-purple font-black text-sm px-6 py-3 rounded-full hover:bg-white transition-all"
        >
          <ShoppingBag className="w-4 h-4" /> Go to Jersey Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          Shopping Cart
        </h1>
        <p className="text-gray-400 text-sm mt-1">Review items added to your purchase list</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Items List */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={`${item.product.id}-${item.size}`}
              className="glass-card p-4 flex gap-4 items-center justify-between border border-white/5"
            >
              <div className="text-3xl bg-white/5 p-3 rounded-lg">👕</div>
              <div className="flex-1 space-y-1">
                <h3 className="font-bold text-white text-sm md:text-base leading-tight">
                  {item.product.name}
                </h3>
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>Size: <strong className="text-white font-mono">{item.size}</strong></span>
                  <span>Price: <strong className="text-white font-mono">${item.product.price.toFixed(2)}</strong></span>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.product.id, item.size, Math.max(1, item.quantity - 1))}
                  className="w-7 h-7 bg-white/5 text-white font-bold border border-white/10 hover:border-pl-green rounded flex items-center justify-between justify-content-center"
                >
                  -
                </button>
                <span className="w-6 text-center text-sm font-bold text-white">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                  className="w-7 h-7 bg-white/5 text-white font-bold border border-white/10 hover:border-pl-green rounded flex items-center justify-between justify-content-center"
                >
                  +
                </button>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => removeFromCart(item.product.id, item.size)}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                title="Remove Item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Checkout Summary Panel */}
        <div className="glass-card p-5 border border-white/10 h-fit space-y-6">
          <h3 className="font-bold text-white text-base">Cart Summary</h3>
          <div className="space-y-3 text-sm border-b border-white/5 pb-4">
            <div className="flex justify-between text-gray-400">
              <span>Items Total ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
              <span>${totalPrice().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Shipping Delivery</span>
              <span className="text-pl-green font-bold">FREE</span>
            </div>
          </div>
          <div className="flex justify-between font-black text-lg text-white">
            <span>Subtotal</span>
            <span>${totalPrice().toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="w-full bg-pl-green text-pl-purple font-black py-3 rounded-full flex items-center justify-between justify-content-center gap-1 hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all text-sm block text-center"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
