interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  const styles = {
    primary: 'bg-pl-purple/40 border border-pl-purple/60 text-white',
    secondary: 'bg-white/5 border border-white/10 text-gray-300',
    accent: 'bg-pl-green/10 border border-pl-green/20 text-pl-green',
    danger: 'bg-red-500/10 border border-red-500/20 text-red-400',
  };

  return (
    <span
      className={`inline-flex items-center text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
