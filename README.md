# 🎮 GAME ZONE

중독성 있는 미니게임 플랫폼 - 사이버펑크 테마의 현대적인 웹 게임 포털

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

## 🎯 프로젝트 개요

광고 수익 기반의 무료 게임 플랫폼입니다. 사용자들이 가볍게 방문해서 게임을 즐기고, 체류 시간 동안 광고 수익을 창출하는 것이 목표입니다.

**디자인 컨셉**: 사이버펑크/네온 다크 모드 - 글라스모피즘, 네온 글로우, 그라데이션 효과로 시각적 임팩트 극대화

## 🎮 게임 목록

### ⚡ 반응속도 테스트
- 초록색 신호가 나타나면 빠르게 클릭
- 밀리초 단위로 반응속도 측정
- 최고 기록 자동 저장
- 시도 횟수 추적
- **테마**: 오렌지-마젠타 그라데이션

### 💎 클릭커 게임 (가장 중독성 높음)
- 클릭해서 코인 획득
- 5가지 업그레이드 시스템
  - 💪 강력한 클릭 (클릭당 코인 증가)
  - 🤖 자동 클릭봇 (초당 1 코인)
  - ⚡ 슈퍼 클릭봇 (초당 5 코인)
  - 🚀 메가 클릭봇 (초당 20 코인)
  - 💎 울트라 클릭봇 (초당 100 코인)
- 자동 클릭 시스템으로 방치형 플레이 가능
- 진행 상황 자동 저장
- 클릭 시 코인 팝업 애니메이션
- **테마**: 시안-바이올렛 그라데이션

### ◈ 기억력 테스트
- 색깔 패턴 기억 게임
- 레벨이 올라갈수록 패턴 길이 증가
- 3번의 생명 시스템
- 난이도 표시 (EASY → EXTREME)
- 9개 네온 컬러 버튼
- **테마**: 그린-시안 그라데이션

## 🎨 디자인 특징

### 시각적 요소
- **글라스모피즘 (Glassmorphism)**: 반투명 유리 효과
- **네온 글로우**: 사이버펑크 스타일의 발광 효과
- **그라데이션**: 생동감 있는 컬러 조합
- **40+ 커스텀 애니메이션**: pulse-glow, float, shimmer, bounce-in 등

### 타이포그래피
- **Orbitron**: 미래적 디스플레이 폰트
- **Rajdhani**: 가독성 높은 본문 폰트

### 반응형 디자인
- 모바일/태블릿/데스크톱 완벽 지원
- 충분한 여백과 패딩으로 쾌적한 UX
- 터치 제스처 최적화

## 🚀 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS + 커스텀 CSS 변수
- **Storage**: LocalStorage (클라이언트 측 저장)
- **SEO**: Next.js Metadata API
- **Fonts**: Google Fonts (Orbitron, Rajdhani)

## 📦 설치 및 실행

```bash
# 저장소 클론
cd game-platform

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
# → http://localhost:3000

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📁 프로젝트 구조

```
game-platform/
├── app/
│   ├── games/
│   │   ├── reaction/     # 반응속도 테스트
│   │   │   ├── page.tsx
│   │   │   └── metadata.ts
│   │   ├── clicker/      # 클릭커 게임
│   │   │   ├── page.tsx
│   │   │   └── metadata.ts
│   │   └── memory/       # 기억력 테스트
│   │       ├── page.tsx
│   │       └── metadata.ts
│   ├── layout.tsx        # 루트 레이아웃
│   ├── page.tsx          # 메인 페이지
│   └── globals.css       # 글로벌 스타일 + 애니메이션
├── components/
│   ├── AdSpace.tsx       # 광고 공간 컴포넌트
│   └── Navigation.tsx    # 네비게이션 바
├── lib/
│   └── storage.ts        # LocalStorage 유틸리티
└── types/
    └── index.ts          # TypeScript 타입 정의
```

## 💰 광고 배치 전략

### 메인 페이지
- 상단 배너 광고 (banner size)
- 중간 대형 광고 (large size)
- 하단 대형 광고 (large size)

### 게임 페이지
- 상단 배너 광고
- 중간 광고 (게임 중간)
- 하단 대형 광고

광고 영역은 `AdSpace` 컴포넌트로 관리되며, Google AdSense 등의 광고 네트워크를 쉽게 통합할 수 있도록 설계되었습니다.

## 🎯 중독성 요소

1. **즉각적 피드백** - 클릭/행동 시 즉시 시각적/청각적 반응
2. **진행 상황 저장** - LocalStorage로 기록 보존, 재방문 유도
3. **업그레이드 시스템** - 성장 욕구 자극 (클릭커 게임)
4. **기록 갱신** - 경쟁심 유발 (반응속도, 기억력)
5. **자동화 시스템** - 방치형 플레이로 재방문 유도 (클릭커)

## 🔍 SEO 최적화

- 각 페이지별 맞춤 메타데이터
- 검색엔진 최적화 키워드
- Open Graph 태그 지원
- 의미론적 HTML 구조
- 빠른 로딩 속도

## 🌐 배포

### Vercel (권장)

```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel
```

프로젝트는 Next.js로 제작되어 Vercel에서 최적의 성능을 제공합니다.

### 다른 플랫폼
- Netlify
- Cloudflare Pages
- AWS Amplify

## 🎨 커스텀 CSS 변수

프로젝트는 CSS 변수 시스템을 사용하여 일관된 디자인을 유지합니다:

```css
--neon-cyan: 0 245 255
--neon-magenta: 255 0 255
--neon-violet: 139 92 246
--neon-green: 0 255 136
--neon-orange: 255 107 53
--neon-yellow: 255 215 0
```

## 📈 향후 개선 계획

- [ ] 실제 광고 네트워크 연동 (Google AdSense)
- [ ] 리더보드 시스템 (선택적 백엔드)
- [ ] 더 많은 게임 추가
- [ ] 소셜 공유 기능
- [ ] PWA 지원 (오프라인 플레이)
- [ ] 사운드 이펙트 추가
- [ ] 업적 시스템
- [ ] 다국어 지원

## 📝 라이센스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 🤝 기여

풀 리퀘스트는 언제나 환영합니다!

---

**즐거운 게임 되세요! 🎮✨**

Made with ❤️ and ⚡ by GAME ZONE Team
