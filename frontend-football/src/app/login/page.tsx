'use client';

import React from 'react';
import LoginForm from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto my-12">
      <div className="glass-card p-8 border border-white/10 space-y-6">
        <div className="text-center space-y-2">
          <span className="bg-pl-green text-pl-purple font-black text-xs px-2.5 py-0.5 rounded">Secure Access</span>
          <h1 className="text-2xl font-black text-white">Sign In to FootballHub</h1>
          <p className="text-xs text-gray-400">Unlock your checkout cart, tickets and profile settings</p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
