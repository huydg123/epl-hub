'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Ticket, Award, BarChart3, ShieldAlert, LogOut, User } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

export default function Navbar() {
  const pathname = usePathname();
  const cartItems = useCartStore((state) => state.items);
  const { user, logout, isAuthenticated } = useAuthStore();

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { href: '/shop', label: 'Jersey Shop', icon: ShoppingCart },
    { href: '/tickets', label: 'Tickets', icon: Ticket },
    { href: '/results', label: 'Results', icon: Award },
    { href: '/standings', label: 'Standings', icon: BarChart3 },
    { href: '/statistics', label: 'Stats', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-pl-purple/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-black text-xl tracking-wider text-white">
          <span className="bg-pl-green text-pl-purple px-2 py-0.5 rounded font-black">PL</span>
          <span>FootballHub</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1 text-sm font-semibold transition-colors hover:text-pl-green ${
                  active ? 'text-pl-green' : 'text-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <Link href="/cart" className="relative p-2 text-white hover:text-pl-green transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-between justify-content-center text-[10px] font-bold bg-pl-green text-pl-purple rounded-full px-1">
                {totalCartCount}
              </span>
            )}
          </Link>

          {/* Auth State */}
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              {user?.role === 'admin' && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1 text-xs bg-red-600/35 border border-red-500/50 text-white px-2 py-1 rounded font-semibold hover:bg-red-600/50 transition-colors"
                >
                  <ShieldAlert className="h-3 w-3" />
                  Admin
                </Link>
              )}
              <Link href="/profile" className="flex items-center gap-1 text-sm text-gray-300 hover:text-white">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{user?.name}</span>
              </Link>
              <button
                onClick={() => logout()}
                className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-sm font-bold bg-pl-green text-pl-purple px-4 py-1.5 rounded-full hover:bg-white hover:scale-105 transition-all"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
