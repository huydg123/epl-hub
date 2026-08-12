'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const checkoutSchema = z.object({
  fullName: z.string().min(2, { message: 'Enter your full name' }),
  address: z.string().min(5, { message: 'Enter full delivery address' }),
  city: z.string().min(2, { message: 'Enter city' }),
  zipCode: z.string().min(3, { message: 'Enter postal zip code' }),
  phone: z.string().min(8, { message: 'Enter valid contact number' }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items: cartItems, totalPrice, clearCart } = useCartStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  if (cartItems.length === 0) {
    return <div className="text-center py-12 text-white">No items to checkout</div>;
  }

  const onSubmit = async (data: CheckoutFormValues) => {
    // Simulate payment and api call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Order Placed successfully!\nShipping to: ${data.fullName}, ${data.address}`);
    clearCart();
    router.push('/profile');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-2">
          <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
          Secure Checkout
        </h1>
        <p className="text-gray-400 text-sm mt-1">Complete your order with simulated payments</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Shipping Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-2 glass-card p-6 border border-white/10 space-y-4">
          <h2 className="font-bold text-white text-lg mb-4">Shipping Information</h2>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Full Name</label>
            <input
              type="text"
              {...register('fullName')}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
              placeholder="Alex Hunter"
            />
            {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Street Address</label>
            <input
              type="text"
              {...register('address')}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
              placeholder="74 Old Trafford Way"
            />
            {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">City</label>
              <input
                type="text"
                {...register('city')}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
                placeholder="Manchester"
              />
              {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Zip Code</label>
              <input
                type="text"
                {...register('zipCode')}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
                placeholder="M16 0RA"
              />
              {errors.zipCode && <p className="text-red-400 text-xs mt-1">{errors.zipCode.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Phone Number</label>
            <input
              type="text"
              {...register('phone')}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
              placeholder="+44 7911 123456"
            />
            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 bg-pl-green text-pl-purple font-black py-3 rounded-lg hover:bg-white hover:scale-[1.01] transition-all text-sm disabled:opacity-50"
          >
            {isSubmitting ? 'Processing Payment...' : `Pay & Place Order ($${totalPrice().toFixed(2)})`}
          </button>
        </form>

        {/* Mini Order Summary */}
        <div className="glass-card p-5 border border-white/10 h-fit space-y-4">
          <h3 className="font-bold text-white text-base">Order Review</h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex justify-between items-center text-xs">
                <span className="text-gray-400 truncate max-w-[150px]">
                  {item.product.name} (x{item.quantity})
                </span>
                <span className="text-white font-mono font-bold">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="border-t border-white/5 pt-3 flex justify-between font-black text-white text-sm">
              <span>Total Price</span>
              <span className="text-pl-green">${totalPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
