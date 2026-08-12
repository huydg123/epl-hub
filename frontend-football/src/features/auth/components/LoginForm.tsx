'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    // Check for admin shortcut credentials
    if (data.email === 'admin@footballhub.com') {
      login(data.email, 'Admin Master', 'admin');
      router.push('/admin');
    } else {
      login(data.email, 'Premier Fan', 'user');
      router.push('/');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email Address</label>
        <input
          type="email"
          {...register('email')}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
          placeholder="fan@premierleague.com"
        />
        {errors.email && (
          <p className="text-red-400 text-xs mt-1 font-semibold">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Password</label>
        <input
          type="password"
          {...register('password')}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pl-green transition-colors"
          placeholder="••••••"
        />
        {errors.password && (
          <p className="text-red-400 text-xs mt-1 font-semibold">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-6 bg-pl-green text-pl-purple font-black py-2.5 rounded-lg hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Authenticating...' : 'Sign In'}
      </button>
      <div className="text-[10px] text-gray-500 text-center mt-2">
        Tip: login with <span className="text-pl-green">admin@footballhub.com</span> to view admin dashboard.
      </div>
    </form>
  );
}
