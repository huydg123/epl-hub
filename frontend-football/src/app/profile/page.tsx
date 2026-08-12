'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import UserProfileCard from '@/features/profile/components/UserProfileCard';
import BookedTicketsList from '@/features/profile/components/BookedTicketsList';
import OrderHistoryList from '@/features/profile/components/OrderHistoryList';

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!user) return null;

  const mockOrders = [
    { id: 'ORD-9842', date: '2026-08-01', total: 170.0, status: 'Shipped' },
    { id: 'ORD-1205', date: '2026-07-15', total: 85.0, status: 'Delivered' },
  ];

  const mockTickets = [
    { id: 'TCK-551', fixture: 'Arsenal vs Manchester City', date: '2026-08-22', seat: 'Row B, Seat 12', stadium: 'Emirates Stadium' },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-2">
            <span className="bg-pl-green w-1 h-7 rounded-full inline-block"></span>
            User Profile
          </h1>
          <p className="text-gray-400 text-sm mt-1">Manage details and view booking orders history</p>
        </div>
        <button
          onClick={() => {
            logout();
            router.push('/');
          }}
          className="bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-red-950/20 text-gray-300 hover:text-red-400 text-xs font-bold px-4 py-2 rounded-lg transition-all"
        >
          Sign Out Account
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <UserProfileCard user={user} />
        <div className="md:col-span-2 space-y-6">
          <BookedTicketsList tickets={mockTickets} />
          <OrderHistoryList orders={mockOrders} />
        </div>
      </div>
    </div>
  );
}
