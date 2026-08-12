'use client';

import React from 'react';
import { use } from 'react';
import { useProduct } from '@/features/shop/services/shop.service';
import { useCartStore } from '@/store/cartStore';
import { TEAMS } from '@/data/mockDb';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = use(params);
  const { data: product, isLoading } = useProduct(id);
  const addToCart = useCartStore((state) => state.addToCart);
  const [selectedSize, setSelectedSize] = React.useState('M');

  if (isLoading) {
    return <div className="h-96 glass-card animate-pulse"></div>;
  }

  if (!product) {
    return <div className="text-center text-white py-12">Product not found</div>;
  }

  const team = TEAMS.find((t) => t.id === product.teamId);

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity: 1,
      size: selectedSize,
    });
    alert(`Added ${product.name} (Size ${selectedSize}) to cart!`);
  };

  return (
    <div className="space-y-6">
      <Link href="/shop" className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-pl-green transition-colors font-bold">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Visual jersey representation */}
        <div className="glass-card p-12 flex items-center justify-between justify-content-center bg-gradient-to-br from-white/5 to-white/10 relative">
          <span className="text-9xl filter drop-shadow-[0_25px_25px_rgba(0,0,0,0.6)]">👕</span>
          <span className="absolute top-4 left-4 bg-black/40 text-xs text-pl-green px-3 py-1 rounded border border-white/5 font-mono font-bold">
            {team?.code} Official Kit
          </span>
        </div>

        {/* Right Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-black text-pl-green bg-pl-green/10 border border-pl-green/20 px-2.5 py-0.5 rounded">
              {product.type} Kit
            </span>
            <h1 className="text-2xl md:text-4xl font-black text-white">{product.name}</h1>
            <p className="text-xl font-bold text-white">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
            {product.description}
          </p>

          {/* Sizes */}
          <div className="space-y-3 pt-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Select Size:</label>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 rounded font-bold text-xs border transition-all ${
                    selectedSize === size
                      ? 'bg-pl-green text-pl-purple border-pl-green scale-105'
                      : 'bg-white/5 text-white border-white/10 hover:border-pl-green/60'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto bg-pl-green text-pl-purple font-black text-sm px-8 py-3 rounded-full flex items-center justify-between justify-content-center gap-2 hover:bg-white hover:scale-105 active:scale-95 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Shopping Cart
          </button>
        </div>
      </div>
    </div>
  );
}
