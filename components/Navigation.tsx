'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { path: '/', label: '홈', icon: '⌂' },
    { path: '/games/reaction', label: '반응속도', icon: '⚡' },
    { path: '/games/clicker', label: '클릭커', icon: '◎' },
    { path: '/games/memory', label: '기억력', icon: '◈' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16 gap-8">
          <Link 
            href="/" 
            className="font-display text-lg font-medium tracking-wide text-[var(--text-primary)] hover:text-[var(--neon-cyan)] transition-colors duration-300"
          >
            GAME ZONE
          </Link>
          
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`
                  relative px-4 py-2.5 rounded-lg font-medium text-sm tracking-wide
                  transition-all duration-300 group overflow-hidden
                  ${isActive(item.path)
                    ? 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/8'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/4'
                  }
                `}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className={`transition-transform duration-300 ${isActive(item.path) ? '' : 'group-hover:scale-105'}`}>
                    {item.icon}
                  </span>
                  {item.label}
                </span>
                
                {isActive(item.path) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[var(--neon-cyan)]/70 rounded-full" />
                )}
                
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/3 to-white/0 
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Link>
            ))}
          </div>

          <div className="sm:hidden flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`
                  p-2 rounded-lg text-lg transition-all duration-300
                  ${isActive(item.path)
                    ? 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/10'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }
                `}
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
