'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ShoppingBag, UserCheck, Ticket, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function AdminDashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/login');
    }
  }, [isAuthenticated, user, router]);

  if (!user || user.role !== 'admin') return null;

  // Mock revenue details
  const revenueData = [
    { name: 'Mon', Jerseys: 1200, Tickets: 2400 },
    { name: 'Tue', Jerseys: 1800, Tickets: 3100 },
    { name: 'Wed', Jerseys: 950, Tickets: 1800 },
    { name: 'Thu', Jerseys: 2200, Tickets: 4200 },
    { name: 'Fri', Jerseys: 3100, Tickets: 6400 },
    { name: 'Sat', Jerseys: 4500, Tickets: 8500 },
    { name: 'Sun', Jerseys: 3800, Tickets: 7900 },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-2">
            <span className="bg-red-500 w-1 h-7 rounded-full inline-block"></span>
            Admin Control Center
          </h1>
          <p className="text-gray-400 text-sm mt-1">Simulated sales performance and live administration dashboard (UI Only)</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-red-600/20 border border-red-500/30 px-3 py-1.5 rounded-lg text-white font-bold">
          <ShieldCheck className="w-4 h-4 text-red-500" />
          <span>Security Level: Superadmin</span>
        </div>
      </div>

      {/* Cards stats grid */}
      <div className="grid gap-6 md:grid-cols-4">
        <div className="glass-card p-5 border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-bold">Total Revenue</span>
            <ShoppingBag className="w-4 h-4 text-pl-green" />
          </div>
          <p className="text-2xl font-black text-white">$45,280.00</p>
          <span className="text-[10px] text-pl-green font-bold block">+12% from last week</span>
        </div>

        <div className="glass-card p-5 border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-bold">Tickets Sold</span>
            <Ticket className="w-4 h-4 text-pl-green" />
          </div>
          <p className="text-2xl font-black text-white">1,240</p>
          <span className="text-[10px] text-pl-green font-bold block">88% Capacity Average</span>
        </div>

        <div className="glass-card p-5 border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-bold">Registered Users</span>
            <UserCheck className="w-4 h-4 text-pl-green" />
          </div>
          <p className="text-2xl font-black text-white">4,821</p>
          <span className="text-[10px] text-pl-green font-bold block">+340 new fans today</span>
        </div>

        <div className="glass-card p-5 border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs uppercase font-bold">System Load</span>
            <RefreshCw className="w-4 h-4 text-pl-green animate-spin" />
          </div>
          <p className="text-2xl font-black text-white">Optimal</p>
          <span className="text-[10px] text-gray-400 font-bold block">API latency: 340ms</span>
        </div>
      </div>

      {/* Chart & Tables */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Sales Chart */}
        <div className="md:col-span-2 glass-card p-5 border border-white/10">
          <h3 className="font-bold text-white text-base mb-4">Weekly Sales Revenue ($)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#251c33', borderColor: 'rgba(255,255,255,0.1)' }}
                  labelStyle={{ color: '#00ff87', fontWeight: 'bold' }}
                />
                <Bar dataKey="Tickets" fill="#00ff87" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Jerseys" fill="#37003c" stroke="#00ff87" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Logs */}
        <div className="glass-card p-5 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base">Live Activity Feed</h3>
          <div className="space-y-3 font-mono text-[10px] text-gray-400 overflow-y-auto max-h-[250px]">
            <div className="border-l border-pl-green pl-2">
              <span className="text-pl-green">[08:42:01]</span> User Alex purchased Arsenal Home Jersey
            </div>
            <div className="border-l border-pl-green pl-2">
              <span className="text-pl-green">[08:41:25]</span> Ticket booking reservation: MCI-ARS Seat C14
            </div>
            <div className="border-l border-red-500 pl-2">
              <span className="text-red-400">[08:35:10]</span> Login attempt failed from IP 192.168.1.12
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
