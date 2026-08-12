interface SectionHeaderProps {
  title: string;
  description?: string;
  tag?: string;
  className?: string;
}

export function SectionHeader({ title, description, tag, className = '' }: SectionHeaderProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {tag && (
        <span className="text-[10px] uppercase font-black text-pl-green tracking-widest bg-pl-green/5 border border-pl-green/10 px-2 py-0.5 rounded inline-block">
          {tag}
        </span>
      )}
      <h2 className="text-xl md:text-3xl font-black text-white flex items-center gap-2">
        <span className="bg-pl-green w-1 h-6 rounded-full inline-block"></span>
        {title}
      </h2>
      {description && <p className="text-xs md:text-sm text-gray-400 max-w-xl">{description}</p>}
    </div>
  );
}
