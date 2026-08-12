'use client';

import React from 'react';
import Link from 'next/link';
import { JerseyProduct, TEAMS } from '@/data/mockDb';
import { useCartStore } from '@/store/cartStore';
import { ShoppingBag } from 'lucide-react';

interface JerseyCardProps {
  product: JerseyProduct;
}

export default function JerseyCard({ product }: JerseyCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const team = TEAMS.find((t) => t.id === product.teamId);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      product,
      quantity: 1,
      size: 'M',
    });
    alert(`${product.name} (Size M) added to Cart!`);
  };

  return (
    <div className="glass-card glass-card-hover flex flex-col justify-between overflow-hidden group">
      <Link href={`/shop/${product.id}`} className="block p-4 flex-1">
        {/* Badge & Color */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs uppercase tracking-widest font-black text-gray-400">
            {product.type} Kit
          </span>
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/20"
            style={{ backgroundColor: team?.primaryColor }}
          ></span>
        </div>

        {/* Mock Jersey Visual Representation */}
        <div className="relative w-full aspect-square bg-gradient-to-br from-white/5 to-white/10 rounded-lg flex items-center justify-between mb-4 group-hover:scale-105 transition-transform duration-300">
          <div className="w-full text-center text-7xl select-none filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]">
            👕
          </div>
          <div className="absolute top-2 left-2 bg-black/40 text-[10px] text-pl-green px-2 py-0.5 rounded border border-white/5 font-mono">
            {team?.code}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-bold text-white group-hover:text-pl-green transition-colors leading-tight mb-1 text-sm md:text-base">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 line-clamp-2 mb-3">
          {product.description}
        </p>
      </Link>

      <div className="px-4 pb-4 pt-2 border-t border-white/5 flex items-center justify-between bg-black/20">
        <span className="font-black text-white text-lg">${product.price.toFixed(2)}</span>
        <button
          onClick={handleQuickAdd}
          className="flex items-center gap-1.5 bg-pl-green text-pl-purple font-black text-xs px-3.5 py-1.5 rounded-full hover:bg-white hover:scale-105 transition-all"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}
