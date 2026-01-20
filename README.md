# 🎮 GAME ZONE

Addictive mini-game platform - A modern web game portal with cyberpunk theme

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

## 🎯 Project Overview

A free gaming platform based on ad revenue. The goal is for users to casually visit, enjoy games, and generate ad revenue during their stay.

**Design Concept**: Cyberpunk/Neon Dark Mode - Maximizing visual impact with glassmorphism, neon glow, and gradient effects

## 🎮 Game List

### ⚡ Reaction Speed Test
- Click quickly when the green signal appears
- Measures reaction speed in milliseconds
- Auto-saves best records
- Tracks number of attempts
- **Theme**: Orange-Magenta gradient

### 💎 Clicker Game (Most Addictive)
- Earn coins by clicking
- 5 upgrade systems
  - 💪 Power Click (increases coins per click)
  - 🤖 Auto Clicker Bot (1 coin per second)
  - ⚡ Super Clicker Bot (5 coins per second)
  - 🚀 Mega Clicker Bot (20 coins per second)
  - 💎 Ultra Clicker Bot (100 coins per second)
- Idle gameplay possible with auto-click system
- Auto-saves progress
- Coin popup animation on click
- **Theme**: Cyan-Violet gradient

### ◈ Memory Test
- Color pattern memory game
- Pattern length increases as levels progress
- 3 lives system
- Difficulty display (EASY → EXTREME)
- 9 neon color buttons
- **Theme**: Green-Cyan gradient

## 🎨 Design Features

### Visual Elements
- **Glassmorphism**: Translucent glass effect
- **Neon Glow**: Cyberpunk-style glowing effects
- **Gradients**: Vibrant color combinations
- **40+ Custom Animations**: pulse-glow, float, shimmer, bounce-in, etc.

### Typography
- **Orbitron**: Futuristic display font
- **Rajdhani**: Highly readable body font

### Responsive Design
- Full support for mobile/tablet/desktop
- Pleasant UX with ample margins and padding
- Optimized for touch gestures

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Storage**: LocalStorage (client-side storage)
- **SEO**: Next.js Metadata API
- **Fonts**: Google Fonts (Orbitron, Rajdhani)

## 📁 Project Structure

```
game-platform/
├── app/
│   ├── games/
│   │   ├── reaction/     # Reaction Speed Test
│   │   │   ├── page.tsx
│   │   │   └── metadata.ts
│   │   ├── clicker/      # Clicker Game
│   │   │   ├── page.tsx
│   │   │   └── metadata.ts
│   │   └── memory/       # Memory Test
│   │       ├── page.tsx
│   │       └── metadata.ts
│   ├── layout.tsx        # Root Layout
│   ├── page.tsx          # Main Page
│   └── globals.css       # Global Styles + Animations
├── components/
│   ├── AdSpace.tsx       # Ad Space Component
│   └── Navigation.tsx    # Navigation Bar
├── lib/
│   └── storage.ts        # LocalStorage Utilities
└── types/
    └── index.ts          # TypeScript Type Definitions
```
## 🎯 Addictive Elements

1. **Instant Feedback** - Immediate visual/auditory response on click/action
2. **Progress Saving** - Record preservation with LocalStorage, encourages return visits
3. **Upgrade System** - Stimulates desire for growth (Clicker Game)
4. **Record Breaking** - Triggers competitive spirit (Reaction Speed, Memory)
5. **Automation System** - Idle gameplay encourages return visits (Clicker)

## 🎨 Custom CSS Variables

The project uses a CSS variable system to maintain consistent design:

```css
--neon-cyan: 0 245 255
--neon-magenta: 255 0 255
--neon-violet: 139 92 246
--neon-green: 0 255 136
--neon-orange: 255 107 53
--neon-yellow: 255 215 0
```

## 📝 License

MIT License - Free to use, modify, and distribute.

## 🤝 Contributing

Pull requests are always welcome!

---

**Enjoy gaming! 🎮✨**
