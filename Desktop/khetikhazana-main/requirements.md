# Kheti Khazana - Requirements Document

## 📋 Document Information

| Field | Value |
|-------|-------|
| Project | Kheti Khazana (खेती खजाना) |
| Version | 1.0.0 |
| Last Updated | February 2026 |
| Status | Active Development |

---

## 1. Executive Summary

### 1.1 Project Purpose
Kheti Khazana is an educational mobile-first web application that teaches financial literacy to users through an engaging farming simulation game. The application targets rural farming communities and general audiences interested in learning financial management concepts in a culturally relevant context.

### 1.2 Target Audience
- **Primary**: Rural farmers and agricultural workers (ages 18-50)
- **Secondary**: Students learning financial literacy (ages 12-25)
- **Tertiary**: General users interested in gamified learning (all ages)

### 1.3 Platform
- Progressive Web App (PWA)
- Mobile-first responsive design
- Works offline after initial load
- Installable on Android/iOS home screens

---

## 2. Functional Requirements

### 2.1 Core Game Loop

#### FR-001: User Onboarding
**Priority**: High
**Description**: New users must complete a multi-step onboarding process

| Step | Content | Acceptance Criteria |
|------|---------|---------------------|
| 1 | Language Selection | English/Hindi toggle, persists across sessions |
| 2 | Avatar Selection | 6 avatar options (👨‍🌾 👩‍🌾 🧑‍🌾 👴 👵 🧑), emoji-based |
| 3 | Name Entry | Text input, 3-20 characters, optional (defaults to "Farmer") |
| 4 | Starting Bonus | Display 10,000 KC welcome bonus with animation |

#### FR-002: Tutorial System
**Priority**: High
**Description**: Interactive tutorial with mentor character "Ramesh Uncle"

- **FR-002.1**: 5-step guided tutorial overlay on first launch
- **FR-002.2**: Tutorial covers: farm basics, KC currency, financial tools, gameplay
- **FR-002.3**: Skip option available but discouraged with warning
- **FR-002.4**: Replay available from Settings menu
- **FR-002.5**: Contextual tips from Ramesh Uncle throughout gameplay

#### FR-003: Farm Dashboard
**Priority**: High
**Description**: Main game screen displaying farm status

- **FR-003.1**: 2D visual farm canvas showing crop growth progress
- **FR-003.2**: Current crop status card (type, stage, health, growth %)
- **FR-003.3**: Season indicator with visual icon and name
- **FR-003.4**: Day counter (Day X of 30)
- **FR-003.5**: Level and cycle indicator
- **FR-003.6**: Quick action buttons to Finance and Planning
- **FR-003.7**: "No crop planted" state with CTA to Planning

#### FR-004: Planning Phase
**Priority**: High
**Description**: Crop selection and budget planning interface

- **FR-004.1**: Display available crops based on current season and level
- **FR-004.2**: Crop cards showing: name, emoji, cost, yield estimate, days to grow
- **FR-004.3**: Season compatibility indicator (green/yellow/red)
- **FR-004.4**: Input quality selection: Budget vs Premium (affects yield)
- **FR-004.5**: Cost breakdown: Seeds, Fertilizer, Pesticide, Labor, Reserve Fund
- **FR-004.6**: Real-time remaining KC calculation
- **FR-004.7**: Market forecast indicator (price trend prediction)
- **FR-004.8**: Confirm planting with sufficient funds validation

#### FR-005: Cultivation Phase
**Priority**: High
**Description**: Active crop growing with time progression

- **FR-005.1**: Daily progression system (1 day = visual advancement)
- **FR-005.2**: Crop growth stages: Seed → Sprout → Grown → Ready
- **FR-005.3**: Visual farm canvas updates with growth progress
- **FR-005.4**: Crop health monitoring (0-100%)
- **FR-005.5**: Random event system (weather, expenses, opportunities)
- **FR-005.6**: Event notification modal with action options
- **FR-005.7**: Insurance claim button for applicable events
- **FR-005.8**: Growth progress bar with percentage

#### FR-006: Harvest Phase
**Priority**: High
**Description**: Crop harvesting trigger

- **FR-006.1**: Automatic harvest prompt when growth = 100%
- **FR-006.2**: Yield calculation based on: base yield, input quality, crop health, events
- **FR-006.3**: Navigate to Market screen for selling

#### FR-007: Market & Selling
**Priority**: High
**Description**: Sell crops through multiple channels

- **FR-007.1**: Display harvested crop quantity and estimated value
- **FR-007.2**: Selling channel cards with:
  - Channel name (English + Hindi)
  - Price percentage (60%, 93%, 100%, 85%)
  - Payment timing (instant, 3 days, 15 days)
  - Availability based on level
  - Description tooltip
- **FR-007.3**: Direct selling channel requires negotiation mini-game
- **FR-007.4**: Negotiation game: 3-round price haggling with AI
- **FR-007.5**: Final price calculation and confirmation
- **FR-007.6**: Payment processing (instant or pending)

#### FR-008: Profit Allocation
**Priority**: High
**Description**: Post-sale profit distribution

- **FR-008.1**: Display total profit earned
- **FR-008.2**: Allocation categories:
  - Loan Repayment (if applicable)
  - Household Expenses (default 40%)
  - Emergency Savings (recommended 20%)
  - Reinvest for Next Cycle (remaining)
- **FR-008.3**: Slider-based allocation adjustment
- **FR-008.4**: Validation: Total must equal 100%
- **FR-008.5**: Ramesh Uncle tips based on allocation choices
- **FR-008.6**: Confirm and process allocation

#### FR-009: Cycle Summary
**Priority**: Medium
**Description**: End-of-cycle performance review

- **FR-009.1**: Display cycle number completion
- **FR-009.2**: Performance metrics:
  - KC Earned vs Spent vs Saved
  - Crop health score
  - Financial health score change
  - Comparison to "Model Farmer" benchmark
- **FR-009.3**: Key decisions analysis (helped vs hurt)
- **FR-009.4**: Level progress indicator
- **FR-009.5**: Achievement unlocks display
- **FR-009.6**: CTA to start next cycle

### 2.2 Financial Systems

#### FR-010: Currency Management
**Priority**: High
**Description**: Khazana Coins (KC) virtual currency

- **FR-010.1**: Display current KC balance in header (all screens)
- **FR-010.2**: KC icon/animation for transactions
- **FR-010.3**: Transaction history (last 20 transactions)
- **FR-010.4**: Earning sources: Selling crops, daily rewards, events, interest
- **FR-010.5**: Spending categories: Inputs, expenses, loan payments, insurance

#### FR-011: Savings Account
**Priority**: High
**Description**: In-game savings with interest

- **FR-011.1**: Separate savings balance from KC wallet
- **FR-011.2**: 5% interest per completed cycle
- **FR-011.3**: Deposit from KC wallet (any amount)
- **FR-011.4**: Withdraw to KC wallet (any amount, no penalty)
- **FR-011.5**: Emergency fund goal: 10,000 KC target
- **FR-011.6**: Progress bar toward emergency fund goal
- **FR-011.7**: Interest earned notification each cycle

#### FR-012: Loan System
**Priority**: High
**Description**: Borrowing with interest and repayment

- **FR-012.1**: Two loan sources:
  - Bank: 9% interest, requires approval simulation
  - Moneylender: 30% interest, instant approval
- **FR-012.2**: Loan amount input (500-50,000 KC range)
- **FR-012.3**: Interest calculation display
- **FR-012.4**: Total repayment amount display
- **FR-012.5**: EMI breakdown: 4 equal installments
- **FR-012.6**: EMI payment button (auto-deducts from KC)
- **FR-012.7**: Loan list with remaining EMIs
- **FR-012.8**: Warning for moneylender high-interest loans
- **FR-012.9**: Comparison table showing both options side-by-side

#### FR-013: Insurance System
**Priority**: High
**Description**: Crop protection against weather events

- **FR-013.1**: Insurance purchase before planting
- **FR-013.2**: Premium calculation: 10% of input cost
- **FR-013.3**: Coverage: 80% of losses from weather events
- **FR-013.4**: "Insured" badge on active crops
- **FR-013.5**: Claim button appears during weather events
- **FR-013.6**: Claim processing: instant 80% payout of affected yield value
- **FR-013.7**: What-if scenario calculator (educational tool)
- **FR-013.8**: Insurance expires after each harvest (must repurchase)

#### FR-014: Financial Dashboard
**Priority**: Medium
**Description**: Comprehensive financial overview

- **FR-014.1**: Net worth calculation (KC + Savings - Loan Debt)
- **FR-014.2**: Financial Health Score (0-100) based on:
  - Debt-to-income ratio
  - Savings rate
  - Insurance coverage
  - Emergency fund status
- **FR-014.3**: Visual health indicator (color-coded)
- **FR-014.4**: Active loans list with EMI status
- **FR-014.5**: Asset breakdown pie chart
- **FR-014.6**: Income vs Expenses trend graph (last 5 cycles)

### 2.3 Progression & Engagement

#### FR-015: Level System
**Priority**: Medium
**Description**: 3-tier progression unlocking features

| Level | Title | Requirement | Unlocks |
|-------|-------|-------------|---------|
| 1 | Beginner Farmer | Starting | Rice, Wheat, Middleman |
| 2 | Learning Farmer | 15,000 KC earned | Cotton, Maize, Mandi, Government |
| 3 | Aware Farmer | 25,000 KC earned | Soybean, Direct Selling |

- **FR-015.1**: Level up notification with celebration animation
- **FR-015.2**: Locked features grayed out with level requirement tooltip
- **FR-015.3**: Progress bar toward next level

#### FR-016: Achievement System
**Priority**: Medium
**Description**: 10 unlockable achievements

| ID | Name | Requirement |
|----|------|-------------|
| first_harvest | First Harvest | Complete first cycle |
| emergency_fund | Emergency Fund Master | Save 10,000 KC |
| debt_free | Debt-Free Champion | Complete cycle with no loans |
| smart_saver | Smart Saver | Save 20% for 3 cycles |
| insurance_claim | Protected Farmer | Successfully claim insurance |
| level_2 | Rising Farmer | Reach Level 2 |
| level_3 | Expert Farmer | Reach Level 3 |
| perfect_cycle | Perfect Cycle | 100% crop health completion |
| streak_7 | Dedicated Farmer | 7-day login streak |
| profit_master | Profit Master | Earn 50,000 KC total |

- **FR-016.1**: Achievement list screen with locked/unlocked states
- **FR-016.2**: Unlock notification with badge and timestamp
- **FR-016.3**: Achievement badge icons

#### FR-017: Daily Rewards
**Priority**: Medium
**Description**: Streak-based login incentives

- **FR-017.1**: Track consecutive daily logins
- **FR-017.2**: Streak break resets to day 1
- **FR-017.3**: Reward schedule:
  - Day 1: 500 KC
  - Day 2: 750 KC
  - Day 3: 1,000 KC
  - Day 4: 1,500 KC
  - Day 5: 2,000 KC
  - Day 6: 3,000 KC
  - Day 7+: 5,000 KC
- **FR-017.4**: Daily reward modal on login
- **FR-017.5**: Streak indicator in UI

#### FR-018: Random Events
**Priority**: Medium
**Description**: Unpredictable gameplay elements

**Weather Events** (30% chance per cycle):
- Drought: -30% yield, insurance coverable
- Flood: -40% yield, insurance coverable
- Pest Attack: -25% yield, insurance coverable

**Expense Events** (20% chance per cycle):
- Diwali Expenses: -2,000 KC
- School Fees: -1,500 KC
- Medical Emergency: -3,000 KC

**Opportunity Events** (15% chance per cycle):
- Government Scheme: +2,000 KC
- Market Peak: +20% selling prices

- **FR-018.1**: Event modal with Hindi + English descriptions
- **FR-018.2**: Visual event illustrations
- **FR-018.3**: Action buttons (Claim Insurance, Accept, etc.)

### 2.4 User Preferences

#### FR-019: Settings
**Priority**: Medium
**Description**: User-configurable options

- **FR-019.1**: Language toggle: English / Hindi
- **FR-019.2**: Voice narration toggle (placeholder for future TTS)
- **FR-019.3**: Sound effects toggle
- **FR-019.4**: Volume slider (0-100%)
- **FR-019.5**: Tutorial replay button
- **FR-019.6**: Reset game progress (with confirmation dialog)
- **FR-019.7**: App version display

#### FR-020: Persistence
**Priority**: High
**Description**: Save and restore game state

- **FR-020.1**: Auto-save on every significant action
- **FR-020.2**: localStorage for offline persistence
- **FR-020.3**: Save includes: game state, settings, achievements, history
- **FR-020.4**: Load saved state on app launch
- **FR-020.5**: Handle corrupted/invalid save data gracefully (reset option)

---

## 3. Non-Functional Requirements

### 3.1 Performance

#### NFR-001: Load Time
- **Target**: First paint < 2 seconds on 3G network
- **Target**: Time to Interactive < 4 seconds
- **Requirement**: Lazy load non-critical components

#### NFR-002: Runtime Performance
- **Target**: 60 FPS during animations
- **Target**: < 100ms response to user input
- **Requirement**: Debounce rapid user actions

#### NFR-003: Memory Usage
- **Target**: < 100MB heap size
- **Requirement**: Clean up event listeners on unmount

### 3.2 Accessibility

#### NFR-004: WCAG Compliance
- **Level**: WCAG 2.1 AA
- **Requirement**: All interactive elements keyboard accessible
- **Requirement**: ARIA labels for screen readers
- **Requirement**: Color contrast ratio ≥ 4.5:1

#### NFR-005: Touch Targets
- **Requirement**: Minimum 44x44px touch targets
- **Requirement**: Adequate spacing between buttons (8px minimum)

#### NFR-006: Readability
- **Requirement**: Font size minimum 16px for body text
- **Requirement**: Support system font size settings

### 3.3 Browser Support

| Browser | Minimum Version | Support Level |
|---------|-----------------|---------------|
| Chrome | 90 | Full |
| Safari | 14 | Full |
| Firefox | 88 | Full |
| Edge | 90 | Full |
| Samsung Internet | 15 | Full |

### 3.4 PWA Requirements

#### NFR-007: Offline Functionality
- **Requirement**: Core gameplay works offline
- **Requirement**: Service worker caches static assets
- **Requirement**: Queue and retry failed actions when online

#### NFR-008: Installability
- **Requirement**: Manifest meets install criteria
- **Requirement**: Icons provided for all required sizes
- **Requirement**: Standalone display mode support

### 3.5 Internationalization

#### NFR-009: Localization
- **Requirement**: Complete UI text externalized
- **Requirement**: Right-to-left language support (future)
- **Requirement**: Number/date formatting per locale

### 3.6 Security

#### NFR-010: Data Safety
- **Requirement**: No sensitive user data collected
- **Requirement**: localStorage data encrypted (optional enhancement)
- **Requirement**: XSS prevention via React escaping

### 3.7 Reliability

#### NFR-011: Error Handling
- **Requirement**: Graceful degradation for unsupported features
- **Requirement**: User-friendly error messages
- **Requirement**: Automatic recovery suggestions

#### NFR-012: State Recovery
- **Requirement**: Auto-save every 30 seconds
- **Requirement**: Recovery from crashes with minimal data loss

---

## 4. Data Requirements

### 4.1 Game State Schema

```typescript
interface GameState {
  // Player
  playerName: string;
  avatarId: number;
  level: number;
  totalKcEarned: number;
  
  // Currency
  kcBalance: number;
  savingsBalance: number;
  
  // Progress
  currentCycle: number;
  currentSeason: Season;
  currentDay: number;
  gamePhase: GamePhase;
  
  // Farm
  currentCrop: Crop | null;
  farmPlots: number;
  
  // Financial
  loans: Loan[];
  hasInsurance: boolean;
  insurancePremiumPaid: number;
  
  // Events
  activeEvents: GameEvent[];
  resolvedEvents: GameEvent[];
  
  // History
  cycleHistory: CycleHistory[];
  achievements: Achievement[];
  pendingPayments: PendingPayment[];
  
  // Meta
  tutorialCompleted: boolean;
  tutorialStep: number;
  dailyLoginStreak: number;
  lastLoginDate: string | null;
  gameStarted: boolean;
  onboardingCompleted: boolean;
}
```

### 4.2 Settings Schema

```typescript
interface SettingsState {
  language: 'en' | 'hi';
  voiceNarration: boolean;
  soundEffects: boolean;
  volume: number;
}
```

### 4.3 Crop Data

| Property | Type | Description |
|----------|------|-------------|
| name | string | English crop name |
| nameHi | string | Hindi crop name |
| seasons | Season[] | Compatible seasons |
| baseCost | number | Planting cost in KC |
| baseYield | number | Base harvest value in KC |
| growthDays | number | Days to reach 100% |
| minLevel | number | Unlock level requirement |

### 4.4 Selling Channel Data

| Property | Type | Description |
|----------|------|-------------|
| name | string | Channel name (EN) |
| nameHi | string | Channel name (HI) |
| priceMultiplier | number | Percentage of base price |
| paymentDays | number | Days until payment (0 = instant) |
| minLevel | number | Unlock level requirement |

---

## 5. Interface Requirements

### 5.1 Screen Requirements

| Screen | Purpose | Key Elements |
|--------|---------|--------------|
| Welcome | Onboarding | Language, Avatar, Name, Bonus |
| Farm | Main dashboard | Canvas, Status, Quick actions |
| Finance | Money overview | Net worth, Health score, Loans, Savings |
| Planning | Crop selection | Crop cards, Budget, Forecast |
| Cultivation | Growing phase | Canvas, Events, Progress |
| Market | Selling | Channels, Negotiation, Pricing |
| Bank | Loans | Comparison, Application, Payments |
| Insurance | Protection | Purchase, Claims, Calculator |
| Savings | Deposits | Balance, Interest, Goals |
| Allocation | Profit split | Sliders, Validation, Tips |
| Summary | Cycle review | Stats, Achievements, Next cycle |
| Achievements | Badges | Grid, Progress, Unlock history |
| Settings | Preferences | Language, Audio, Reset |

### 5.2 Navigation Structure

```
Welcome (initial)
  ↓
Farm (main hub)
  ├── Finance → Bank, Insurance, Savings
  ├── Planning → Cultivation → Market → Allocation → Summary
  └── Achievements, Settings
```

### 5.3 Bottom Navigation (Mobile)

| Icon | Label | Destination |
|------|-------|-------------|
| 🌾 | Farm | /farm |
| 📊 | Finance | /finance |
| 🏪 | Market | /market (when harvest ready) |
| ⚙️ | Settings | /settings |

---

## 6. Constraints & Assumptions

### 6.1 Technical Constraints
- **C-001**: No backend server (client-side only)
- **C-002**: localStorage limit ~5MB
- **C-003**: Single-player only (no multiplayer)
- **C-004**: No real money transactions
- **C-005**: No user accounts/authentication

### 6.2 Business Constraints
- **C-006**: Open source (MIT license)
- **C-007**: No third-party analytics (privacy-focused)
- **C-008**: Minimal external dependencies

### 6.3 Assumptions
- **A-001**: Users have basic smartphone literacy
- **A-002**: Target users understand basic farming concepts
- **A-003**: English or Hindi language proficiency
- **A-004**: Internet available at least occasionally

---

## 7. Future Enhancements

### 7.1 Version 2.0 Candidates
- Multi-plot farming (multiple simultaneous crops)
- Livestock integration (dairy, poultry)
- Multiplayer trading between players
- Weather API integration for real-world correlation
- Voice narration in Hindi and English
- Expanded language support (Marathi, Punjabi, etc.)

### 7.2 Backlog
- Advanced financial reports (PDF export)
- Seasonal festivals with special events
- Crop storage/warehouse system
- Equipment upgrade system
- Mentor AI with personalized advice

---

## 8. Appendix

### 8.1 Glossary

| Term | Definition |
|------|------------|
| KC | Khazana Coins - in-game virtual currency |
| EMI | Equated Monthly Installment - loan repayment |
| MSP | Minimum Support Price - government guaranteed price |
| Mandi | Agricultural market / APMC (Agricultural Produce Market Committee) |
| Ramesh Uncle | Mentor character providing guidance |

### 8.2 Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 2026 | Initial requirements document |

---

**End of Requirements Document**
