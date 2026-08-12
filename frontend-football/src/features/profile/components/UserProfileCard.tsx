import React from 'react';

interface UserProfileCardProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
}

export default function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <div className="glass-card p-6 border border-white/10 space-y-4 h-fit">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-pl-green text-pl-purple font-black flex items-center justify-center text-xl">
          {user.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-bold text-white text-base leading-tight">{user.name}</h3>
          <span className="text-xs text-pl-green uppercase font-black">{user.role} Member</span>
        </div>
      </div>
      <div className="text-xs text-gray-400 space-y-1 border-t border-white/5 pt-3">
        <div>Email: <strong className="text-white">{user.email}</strong></div>
        <div>Member ID: <strong className="text-white font-mono">#U-12845</strong></div>
      </div>
    </div>
  );
}
