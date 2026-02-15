# Kheti Khazana (खेती खजाना)

<div align="center">

**Farm Treasury - Financial Literacy Through Farming Simulation**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?logo=redux)](https://redux-toolkit.js.org/)
[![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa)](./)

[🌐 Live Demo](https://khetikhazana.vercel.app) • [📱 Install PWA](https://khetikhazana.vercel.app) • [🐛 Report Bug](../../issues) • [💡 Request Feature](../../issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Game Mechanics](#-game-mechanics)
- [Project Structure](#-project-structure)
- [Internationalization](#-internationalization)
- [PWA Configuration](#-pwa-configuration)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Kheti Khazana** is an educational farming simulation game designed to teach financial literacy concepts to users in an engaging, interactive way. Players manage a virtual farm, make financial decisions, and learn real-world money management skills through gameplay.

The name "Kheti Khazana" translates to "Farm Treasury" - representing the core concept of growing both crops and financial wisdom.

### Mission

To make financial literacy accessible and enjoyable for everyone, especially those in rural farming communities, by gamifying essential financial concepts like:
- Budgeting and planning
- Savings and emergency funds
- Loan management and interest rates
- Insurance and risk management
- Market dynamics and selling strategies

---

## ✨ Features

### 🎮 Core Gameplay
- **Multi-Crop Farming System**: Grow Rice, Wheat, Cotton, Maize, and Soybean
- **Seasonal Cycles**: Experience Monsoon, Winter, Summer, and Harvest seasons
- **Crop Growth Simulation**: Watch crops progress through Seed → Sprout → Grown → Ready stages
- **Visual Farm Canvas**: Interactive 2D farm visualization with growth progress
- **Day-by-Day Progression**: 30-day cycles with realistic crop timelines

### 💰 Financial Management
- **Khazana Coins (KC)**: In-game currency system
- **Savings Account**: Earn 5% interest per cycle on savings
- **Emergency Fund Goals**: Guided savings targets (10,000 KC)
- **Net Worth Tracking**: Comprehensive financial health monitoring
- **Financial Health Score**: Visual indicator of fiscal responsibility

### 🏦 Banking & Loans
- **Bank Loans**: 9% interest rate, requires approval process
- **Moneylender Option**: 30% interest, instant approval (high-risk)
- **EMI System**: 4-installment repayment structure
- **Loan Comparison Tool**: Side-by-side option analysis
- **Debt Tracking**: Visual loan management dashboard

### 🛡️ Insurance System
- **Crop Insurance**: 80% coverage on weather-related losses
- **Premium Calculation**: Dynamic pricing based on risk
- **Claim Processing**: File claims when disasters strike
- **What-If Scenarios**: Educational risk assessment tool

### 🛒 Market & Selling
- **Multiple Selling Channels**:
  - **Middleman**: 60% price, instant payment (Level 1)
  - **Mandi/APMC**: 93% price, 3-day payment (Level 2)
  - **Government (MSP)**: 85% price, 15-day payment (Level 2)
  - **Direct to Consumer**: 100% price, negotiation required (Level 3)
- **Negotiation Mini-Game**: Haggle for better prices
- **Payment Delay Mechanics**: Realistic cash flow simulation
- **Market Forecasting**: Price trend indicators

### 🎓 Educational Features
- **Interactive Tutorial**: Ramesh Uncle guides new players
- **Financial Tips**: Contextual advice throughout gameplay
- **Achievement System**: 10 unlockable achievements
- **Cycle Summaries**: Performance analysis after each season
- **Level Progression**: 3 levels unlocking advanced features

### 🌍 Accessibility
- **Bilingual Support**: English and Hindi (हिंदी)
- **Progressive Web App**: Works offline, installable on mobile
- **Responsive Design**: Optimized for mobile and desktop
- **Touch-Friendly Interface**: Large buttons for easy interaction

### 🎁 Engagement Features
- **Daily Login Rewards**: Streak-based bonus system (up to 5,000 KC)
- **Random Events**: Weather disasters, expenses, opportunities
- **Achievement Unlocks**: Recognition for financial milestones
- **Tutorial Replay**: Revisit lessons anytime

---

## 🏗️ Architecture

```
Kheti Khazana
├── Frontend (React 18 + TypeScript)
│   ├── State Management (Redux Toolkit)
│   ├── Routing (React Router v6)
│   ├── Styling (Tailwind CSS + shadcn/ui)
│   ├── Data Fetching (TanStack Query)
│   ├── Notifications (Sonner + shadcn Toaster)
│   └── i18n (react-i18next)
├── Build Tool (Vite 5)
├── PWA (VitePWA Plugin)
└── Testing (Vitest + React Testing Library)
```

### State Management
The application uses **Redux Toolkit** for centralized state management with the following key slices:
- `gameSlice`: Core game state (crops, currency, progress)
- `settingsSlice`: User preferences (language, audio)
- Persistence via localStorage with automatic rehydration

---

## 🛠️ Tech Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI library |
| TypeScript | 5.8.3 | Type safety |
| Vite | 5.4.19 | Build tool & dev server |

### State & Data
| Technology | Version | Purpose |
|------------|---------|---------|
| Redux Toolkit | 2.11.2 | State management |
| React Redux | 9.2.0 | React bindings |
| TanStack Query | 5.83.0 | Server state management |

### UI & Styling
| Technology | Version | Purpose |
|------------|---------|---------|
| Tailwind CSS | 3.4.17 | Utility-first styling |
| shadcn/ui | latest | Component library |
| Radix UI | various | Headless UI primitives |
| Lucide React | 0.462.0 | Icon library |

### Routing & Utilities
| Technology | Version | Purpose |
|------------|---------|---------|
| React Router | 6.30.1 | Client-side routing |
| React i18next | 16.5.4 | Internationalization |
| date-fns | 3.6.0 | Date manipulation |
| Zod | 3.25.76 | Schema validation |

### Development Tools
| Technology | Version | Purpose |
|------------|---------|---------|
| ESLint | 9.32.0 | Code linting |
| Vitest | 3.2.4 | Unit testing |
| JSdom | 20.0.3 | Test environment |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (recommended: use [nvm](https://github.com/nvm-sh/nvm))
- npm 9+ or yarn 1.22+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rajgpt/kheti-khazana.git
   cd kheti-khazana
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:8080`

4. **Build for production**
   ```bash
   npm run build
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run build:dev` | Build for development |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests (once) |
| `npm run test:watch` | Run unit tests (watch mode) |

---

## 🎲 Game Mechanics

### Crop System

| Crop | Seasons | Base Cost | Base Yield | Growth Days | Unlock Level |
|------|---------|-----------|------------|-------------|--------------|
| Rice | Monsoon | 2,000 KC | 4,000 KC | 25 | 1 |
| Wheat | Winter | 1,800 KC | 3,600 KC | 28 | 1 |
| Cotton | Monsoon, Summer | 2,500 KC | 5,000 KC | 26 | 2 |
| Maize | Monsoon, Winter | 1,500 KC | 3,000 KC | 22 | 2 |
| Soybean | Monsoon | 2,200 KC | 4,800 KC | 24 | 3 |

### Selling Channels

| Channel | Price Multiplier | Payment Time | Unlock Level |
|---------|------------------|--------------|--------------|
| Middleman | 60% | Instant | 1 |
| Mandi/APMC | 93% | 3 days | 2 |
| Government (MSP) | 85% | 15 days | 2 |
| Direct to Consumer | 100% | Instant* | 3 |

*Requires successful negotiation

### Loan Terms

| Source | Interest Rate | EMI Period | Approval |
|--------|---------------|------------|----------|
| Bank | 9% | 4 cycles | Required |
| Moneylender | 30% | 4 cycles | Instant |

### Level Progression

| Level | Title | Requirement | Unlocks |
|-------|-------|-------------|---------|
| 1 | Beginner Farmer | Starting level | Rice, Wheat, Middleman |
| 2 | Learning Farmer | 15,000 KC earned | Cotton, Maize, Mandi, Government |
| 3 | Aware Farmer | 25,000 KC earned | Soybean, Direct Selling |

### Achievement System

| Achievement | Requirement | Icon |
|-------------|-------------|------|
| First Harvest | Complete first cycle | 🌾 |
| Emergency Fund Master | Save 10,000 KC | 💰 |
| Debt-Free Champion | Complete cycle with no loans | 🏆 |
| Smart Saver | Save 20% for 3 cycles | 📈 |
| Protected Farmer | Successfully claim insurance | 🛡️ |
| Rising Farmer | Reach Level 2 | ⬆️ |
| Expert Farmer | Reach Level 3 | 🌟 |
| Perfect Cycle | 100% crop health completion | 💯 |
| Dedicated Farmer | 7-day login streak | 🔥 |
| Profit Master | Earn 50,000 KC total | 👑 |

### Random Events

**Weather Events (Insurance Coverable)**
- Drought: -30% yield
- Flood: -40% yield
- Pest Attack: -25% yield

**Expense Events**
- Diwali Expenses: -2,000 KC
- School Fees: -1,500 KC
- Medical Emergency: -3,000 KC

**Opportunity Events**
- Government Scheme: +2,000 KC
- Market Peak: +20% prices

---

## 📁 Project Structure

```
kheti-khazana/
├── public/                    # Static assets
│   ├── icons/                 # PWA icons
│   ├── robots.txt             # SEO crawler directives
│   └── favicon.ico            # Site favicon
├── src/
│   ├── components/
│   │   ├── game/              # Game-specific components
│   │   │   ├── BottomNav.tsx
│   │   │   ├── DailyRewardModal.tsx
│   │   │   ├── EventModal.tsx
│   │   │   ├── FarmCanvas.tsx
│   │   │   ├── GameHeader.tsx
│   │   │   ├── HealthScore.tsx
│   │   │   ├── KCDisplay.tsx
│   │   │   ├── NegotiationGame.tsx
│   │   │   ├── SeasonIndicator.tsx
│   │   │   └── TutorialOverlay.tsx
│   │   └── ui/                # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       └── ... (50+ components)
│   ├── hooks/                 # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── i18n/                  # Internationalization
│   │   ├── en.ts              # English translations
│   │   ├── hi.ts              # Hindi translations
│   │   └── index.ts           # i18n configuration
│   ├── lib/
│   │   └── utils.ts           # Utility functions (cn)
│   ├── pages/                 # Route pages
│   │   ├── Welcome.tsx        # Onboarding
│   │   ├── Farm.tsx           # Main farm view
│   │   ├── Finance.tsx        # Financial dashboard
│   │   ├── Planning.tsx       # Crop planning
│   │   ├── Cultivation.tsx    # Active growing
│   │   ├── Market.tsx         # Sell crops
│   │   ├── Bank.tsx           # Loans
│   │   ├── Insurance.tsx      # Crop insurance
│   │   ├── Savings.tsx        # Savings account
│   │   ├── Allocation.tsx     # Profit allocation
│   │   ├── Summary.tsx        # Cycle summary
│   │   ├── Achievements.tsx   # Achievements
│   │   ├── Settings.tsx       # App settings
│   │   └── NotFound.tsx       # 404 page
│   ├── store/                 # Redux store
│   │   ├── index.ts           # Store configuration
│   │   ├── gameSlice.ts       # Game state
│   │   └── settingsSlice.ts   # Settings state
│   ├── test/                  # Test utilities
│   ├── App.tsx                # Root component
│   ├── App.css                # App-specific styles
│   ├── index.css              # Global styles + Tailwind
│   ├── main.tsx               # Entry point
│   └── vite-env.d.ts          # Vite types
├── index.html                 # HTML entry
├── vite.config.ts             # Vite configuration
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

---

## 🌐 Internationalization

Kheti Khazana supports bilingual gameplay:

- **English** (`src/i18n/en.ts`)
- **Hindi** (`src/i18n/hi.ts`)

Language selection happens during onboarding and can be changed in Settings. All game content, including tutorials, events, and UI elements, is fully translated.

### Adding a New Language

1. Create a new translation file in `src/i18n/` (e.g., `mr.ts` for Marathi)
2. Follow the structure in `en.ts`
3. Add the language to `src/i18n/index.ts`
4. Update the language selector in `Welcome.tsx` and `Settings.tsx`

---

## 📱 PWA Configuration

Kheti Khazana is a Progressive Web App with the following features:

### Capabilities
- **Offline Support**: Service worker caches assets
- **Installable**: Add to home screen on mobile
- **Auto-Update**: Automatic service worker updates
- **Responsive**: Works on all screen sizes

### Manifest
```json
{
  "name": "Kheti Khazana - Farm Treasury",
  "short_name": "Kheti Khazana",
  "description": "Learn financial literacy through farming simulation",
  "theme_color": "#2d6a4f",
  "background_color": "#faf8f5",
  "display": "standalone"
}
```

### Installation
1. Visit the app in a modern browser
2. Tap "Add to Home Screen" or "Install"
3. Launch from the home screen icon

---

## 💻 Development

### Code Style
- **ESLint**: Configured with React Hooks and Refresh plugins
- **TypeScript**: Strict mode enabled
- **Tailwind**: Utility-first CSS with custom color tokens

### Key Conventions
- Components use PascalCase (`FarmCanvas.tsx`)
- Hooks use camelCase with `use` prefix (`use-mobile.tsx`)
- Store actions use camelCase (`plantCrop`, `addKc`)
- Translation keys use camelCase (`welcome.title`)

### Custom Theme
The app uses a custom farm-inspired color palette:
- Primary: `#2d6a4f` (Forest Green)
- Success: Agricultural green tones
- Warning: Harvest gold
- Background: `#faf8f5` (Warm off-white)

### Adding New Features
1. Define types in `gameSlice.ts` if affecting state
2. Add translations to both `en.ts` and `hi.ts`
3. Create page/component in appropriate directory
4. Add route in `App.tsx`
5. Update navigation if needed

---

## 🚀 Deployment

### Recommended Platforms
- **Vercel**: Optimized for Vite/React
- **Netlify**: Easy continuous deployment
- **GitHub Pages**: Free hosting

### Build Configuration
The production build is optimized with:
- Tree shaking
- Code splitting
- Asset minification
- PWA precaching

### Environment Variables
Create a `.env` file for local development:
```env
VITE_APP_NAME=Kheti Khazana
VITE_API_URL=your_api_url (if applicable)
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Run tests**: `npm run test`
5. **Commit**: `git commit -m 'Add amazing feature'`
6. **Push**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Contribution Areas
- 🐛 Bug fixes
- 🌐 New language translations
- 🎨 UI/UX improvements
- 📚 Documentation updates
- 🧪 Test coverage

### Code of Conduct
- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Ramesh Uncle**: Our friendly mentor character guiding players
- **shadcn/ui**: Beautiful, accessible component library
- **Radix UI**: Primitives powering our components
- **The farming community**: Inspiration for authentic gameplay

---

## 📞 Support

- 🐛 **Bug Reports**: [GitHub Issues](../../issues)
- 💡 **Feature Requests**: [GitHub Discussions](../../discussions)
- 📧 **Email**: support@khetikhazana.com

---

<div align="center">

**Made with 💚 for financial literacy**

🌾 *Grow your farm. Grow your wisdom.* 🌾

</div>
