interface AdSpaceProps {
  slot: string;
  size?: 'small' | 'medium' | 'large' | 'banner';
  className?: string;
}

export default function AdSpace({ slot, size = 'medium', className = '' }: AdSpaceProps) {
  const sizeClasses = {
    small: 'h-28 sm:h-32',
    medium: 'h-52 sm:h-56',
    large: 'h-72 sm:h-80',
    banner: 'h-24 sm:h-28',
  };

  return (
    <div 
      className={`
        ${sizeClasses[size]} ${className}
        w-full relative overflow-hidden rounded-2xl
        glass border border-[var(--glass-border)]
        flex items-center justify-center
        group transition-all duration-500
        hover:border-white/10
        p-6 sm:p-8
      `}
      data-ad-slot={slot}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute top-0 left-0 w-12 h-12 border-l border-t border-white/5 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-12 h-12 border-r border-b border-white/5 rounded-br-2xl" />
      
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]/50" />
          <p className="font-display text-xs tracking-widest text-[var(--text-muted)] uppercase">
            Ad Space
          </p>
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]/50" />
        </div>
        <p className="text-[10px] text-[var(--text-muted)]/60 tracking-wider">
          {size.toUpperCase()} • {slot}
        </p>
      </div>
      
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5">
        <defs>
          <pattern id={`grid-${slot}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${slot})`} />
      </svg>
    </div>
  );
}
