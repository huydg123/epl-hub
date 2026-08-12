interface TeamBadgeProps {
  logo: string;
  code: string;
  name: string;
  primaryColor?: string;
  showText?: boolean;
}

export function TeamBadge({ logo, code, name, primaryColor, showText = true }: TeamBadgeProps) {
  return (
    <div className="flex items-center gap-2" title={name}>
      <span className="text-xl leading-none flex items-center justify-between justify-content-center bg-white/5 p-1.5 rounded-full border border-white/5 shadow-inner">
        {logo}
      </span>
      {showText && (
        <span className="font-semibold text-white text-xs md:text-sm tracking-wide">
          {code}
        </span>
      )}
    </div>
  );
}
