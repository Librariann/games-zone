import Link from 'next/link';
import AdSpace from '@/components/AdSpace';

export default function Home() {
  const games = [
    {
      title: '반응속도 테스트',
      description: '신호가 나타나면 최대한 빨리 클릭! 당신의 반사신경을 테스트하세요.',
      href: '/games/reaction',
      icon: '⚡',
      gradient: 'from-[#fdac6a] to-[#f5a0c4]',
      glow: 'hover:shadow-[0_8px_32px_rgba(245,160,196,0.12)]',
      borderColor: 'group-hover:border-[#f5a0c4]/30',
    },
    {
      title: '클릭커 게임',
      description: '클릭으로 부를 축적하고 자동화 시스템을 구축하세요. 무한한 성장!',
      href: '/games/clicker',
      icon: '💎',
      gradient: 'from-[#6dd3dc] to-[#a78bfa]',
      glow: 'hover:shadow-[0_8px_32px_rgba(109,211,220,0.12)]',
      borderColor: 'group-hover:border-[#6dd3dc]/30',
    },
    {
      title: '기억력 테스트',
      description: '패턴을 기억하고 재현하세요. 레벨이 오를수록 더욱 복잡해집니다.',
      href: '/games/memory',
      icon: '◈',
      gradient: 'from-[#6ee7a8] to-[#6dd3dc]',
      glow: 'hover:shadow-[0_8px_32px_rgba(110,231,168,0.12)]',
      borderColor: 'group-hover:border-[#6ee7a8]/30',
    },
  ];

  const features = [
    { icon: '◉', title: '즉시 플레이', desc: '설치 없이 바로 시작' },
    { icon: '◎', title: '기록 저장', desc: '최고 기록 자동 저장' },
    { icon: '◇', title: '모바일 지원', desc: '어디서나 즐기세요' },
  ];

  return (
    <main className="min-h-screen animated-gradient grid-pattern pt-28 sm:pt-32">
      <div className="flex justify-center gap-8 px-4 lg:px-6">
        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="home-left-sidebar" size="medium" className="mb-6" />
        </div> */}

        <div className="max-w-4xl flex-1">
          <section className="px-4 pt-8 text-center mb-24">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-violet)] to-[var(--neon-magenta)] rounded-full blur-3xl opacity-6" />
          <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tight relative">
            <span className="bg-gradient-to-r from-[var(--text-primary)] via-[var(--neon-cyan)] to-[var(--neon-violet)] bg-clip-text text-transparent">
              GAME ZONE
            </span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-5 font-normal tracking-wide leading-relaxed">
          중독성 있는 미니게임으로 한계에 도전
        </p>
        
        <div className="flex items-center justify-center gap-4 text-sm text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-green)]/80" />
            완전 무료
          </span>
          <span className="w-px h-3.5 bg-[var(--glass-border)]" />
          <span>회원가입 불필요</span>
          <span className="w-px h-3.5 bg-[var(--glass-border)]" />
          <span>모바일 지원</span>
        </div>
          </section>

          <div className="px-4 pb-32 mb-16">
            <div className="grid md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {games.map((game, index) => (
            <Link
              key={game.href}
              href={game.href}
              className="group block animate-slide-up opacity-0"
              style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
            >
              <div className={`
                relative h-full rounded-2xl overflow-hidden
                glass border border-[var(--glass-border)] ${game.borderColor}
                transition-all duration-500 ${game.glow}
                hover:-translate-y-2
              `}>
                <div className={`
                  h-40 bg-gradient-to-br ${game.gradient}
                  flex items-center justify-center relative overflow-hidden
                `}>
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 1px, transparent 1px)',
                      backgroundSize: '24px 24px'
                    }} />
                  </div>
                  <span className="text-6xl relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    {game.icon}
                  </span>
                </div>
                
                <div className="p-7 relative text-center">
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/4 to-transparent" />
                  
                  <h2 className="font-display text-lg font-medium text-[var(--text-primary)] mb-3 tracking-wide transition-all">
                    {game.title}
                  </h2>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                    {game.description}
                  </p>
                  
                  <div className="flex items-center justify-center gap-2 text-[var(--neon-cyan)] font-display text-sm font-medium tracking-wider opacity-90">
                    <span>PLAY NOW</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
            </div>
          </div>

          {/* <div className="px-4">
            <AdSpace slot="home-middle" size="large" />
          </div> */}

          <div className="px-4 pt-32 pb-16">
        <div className="glass-strong rounded-3xl p-12 sm:p-16 md:p-20 lg:p-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[var(--neon-cyan)]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-[var(--neon-violet)]/5 rounded-full blur-3xl" />
          
          <h2 className="font-display text-xl md:text-2xl font-medium text-center mb-14 sm:mb-16 tracking-wide">
            <span className="text-[var(--text-primary)]">
              WHY GAME ZONE?
            </span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-10 sm:gap-14 lg:gap-16 relative z-10">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="text-center group animate-slide-up opacity-0 flex flex-col items-center"
                style={{ animationDelay: `${0.5 + index * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <div className="w-14 h-14 mb-5 rounded-xl bg-[var(--bg-tertiary)]
                  flex items-center justify-center border border-[var(--glass-border)]
                  group-hover:border-[var(--neon-cyan)]/25 transition-all duration-300">
                  <span className="text-xl text-[var(--neon-cyan)] opacity-90">{feature.icon}</span>
                </div>
                <h3 className="font-display font-medium text-base mb-2.5 tracking-wide">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
            </div>
          </div>

          {/* <div className="px-4 pb-16">
            <AdSpace slot="home-bottom" size="large" />
          </div> */}
        </div>

        {/* <div className="hidden xl:block w-48 flex-shrink-0 sticky top-28 self-start pt-4">
          <AdSpace slot="home-right-sidebar" size="medium" className="mb-6" />
        </div> */}
      </div>

      <footer className="border-t border-[var(--glass-border)] bg-[var(--bg-secondary)]/50 backdrop-blur-sm mt-20 sm:mt-24">
        <div className="max-w-6xl mx-auto px-8 sm:px-12 lg:px-16 py-12 sm:py-16 text-center">
          <p className="font-display text-sm text-[var(--text-muted)] tracking-wider">
            © 2026 GAME ZONE • ALL GAMES FREE TO PLAY
          </p>
        </div>
      </footer>
    </main>
  );
}
