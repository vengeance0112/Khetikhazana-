# Kheti Khazana - Design Document

## 📐 Document Information

| Field | Value |
|-------|-------|
| Project | Kheti Khazana (खेती खजाना) |
| Document Type | Technical Design Specification |
| Version | 1.0.0 |
| Last Updated | February 2026 |

---

## 1. Design Philosophy

### 1.1 Core Principles

1. **Cultural Authenticity**: Design reflects Indian farming heritage with familiar visual metaphors
2. **Financial Empowerment**: Every UI element teaches or reinforces financial literacy
3. **Mobile-First**: Optimized for rural smartphone usage patterns (low bandwidth, touch-centric)
4. **Progressive Disclosure**: Complexity revealed gradually as users advance
5. **Positive Reinforcement**: Gamification elements encourage good financial habits

### 1.2 Design Goals

| Goal | Metric |
|------|--------|
| Learnability | New user completes onboarding in < 3 minutes |
| Engagement | 70% of users return within 48 hours |
| Retention | 40% complete 3+ farming cycles |
| Accessibility | WCAG 2.1 AA compliant |
| Performance | Lighthouse score > 90 on mobile |

---

## 2. Information Architecture

### 2.1 Site Map

```
Kheti Khazana
├── Entry
│   └── Welcome (Onboarding)
│       ├── Language Selection
│       ├── Avatar Selection
│       ├── Name Entry
│       └── Starting Bonus
│
├── Core Loop
│   ├── Farm (Hub)
│   │   ├── Visual Farm Canvas
│   │   ├── Crop Status
│   │   └── Quick Actions
│   │
│   ├── Planning Phase
│   │   ├── Crop Selection
│   │   ├── Budget Planner
│   │   └── Market Forecast
│   │
│   ├── Cultivation Phase
│   │   ├── Growth Visualization
│   │   ├── Event System
│   │   └── Daily Progression
│   │
│   ├── Harvest Phase
│   │   └── Yield Calculation
│   │
│   ├── Market Phase
│   │   ├── Channel Selection
│   │   ├── Negotiation Game
│   │   └── Payment Processing
│   │
│   ├── Allocation Phase
│   │   └── Profit Distribution
│   │
│   └── Summary Phase
│       └── Performance Review
│
├── Financial Centers
│   ├── Finance Dashboard
│   ├── Bank & Loans
│   ├── Insurance Center
│   └── Savings Account
│
└── System
    ├── Achievements
    ├── Settings
    └── Tutorial (Overlay)
```

### 2.2 User Flow Diagrams

#### New User Journey
```
[First Visit]
    ↓
[Welcome Screen] → Language → Avatar → Name → Bonus
    ↓
[Tutorial Overlay] (5 steps, skippable)
    ↓
[Farm Dashboard]
    ↓
[Planning] → Select Crop → Budget → Plant
    ↓
[Cultivation] → Daily Growth → Events
    ↓
[Harvest] → Auto-trigger
    ↓
[Market] → Select Channel → Sell
    ↓
[Allocation] → Distribute Profits
    ↓
[Summary] → Review → Next Cycle
    ↓
[Return to Farm]
```

#### Returning User Journey
```
[Return Visit]
    ↓
[Daily Reward Modal] (if new day)
    ↓
[Farm Dashboard] → Resume from last phase
    ↓
[Continue Cycle]
```

### 2.3 Navigation Patterns

| Pattern | Usage |
|---------|-------|
| **Bottom Tab Bar** | Primary navigation between Farm, Finance, Market, Settings |
| **Floating Action Button** | Contextual primary action (Plan, Harvest, Sell) |
| **Modal Flows** | Onboarding, Tutorial, Daily Rewards, Events |
| **Wizard Steps** | Planning → Cultivation → Market → Allocation (linear) |
| **Dashboard Cards** | Financial overview, quick stats |
| **Drawer/Sheet** | Notifications, transaction history |

---

## 3. Visual Design System

### 3.1 Color Palette

#### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Forest Green | `#2d6a4f` | Primary brand, headers, CTAs |
| Deep Green | `#1b4332` | Hover states, emphasis |
| Light Green | `#40916c` | Secondary accents, backgrounds |
| Pale Green | `#74c69d` | Subtle highlights, borders |

#### Secondary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Harvest Gold | `#d4a373` | Currency, achievements, highlights |
| Deep Gold | `#bc8a5f` | Gold hover states |
| Earth Brown | `#6b5b4f` | Text on light backgrounds |
| Soil Brown | `#8b7355` | Secondary text, borders |

#### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| Success | `#52b788` | Positive actions, profit, growth |
| Warning | `#e9c46a` | Caution, medium risk, pending |
| Error | `#e63946` | Negative, danger, loss, debt |
| Info | `#457b9d` | Neutral information |

#### Neutral Colors

| Name | Hex | Usage |
|------|-----|-------|
| Background | `#faf8f5` | Page background (warm off-white) |
| Card | `#ffffff` | Card backgrounds |
| Border | `#e5e5e5` | Subtle borders |
| Text Primary | `#1a1a1a` | Main text |
| Text Secondary | `#6b7280` | Muted text, descriptions |
| Text Tertiary | `#9ca3af` | Placeholders, disabled |

### 3.2 Typography

#### Font Stack
```css
--font-sans: 'Inter', system-ui, -apple-system, sans-serif;
--font-display: 'Inter', sans-serif; /* For headings */
```

#### Type Scale

| Style | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| H1 | 32px | 700 | 1.2 | Page titles |
| H2 | 24px | 600 | 1.3 | Section headers |
| H3 | 20px | 600 | 1.4 | Card titles |
| H4 | 18px | 500 | 1.4 | Sub-sections |
| Body Large | 18px | 400 | 1.6 | Emphasized text |
| Body | 16px | 400 | 1.6 | Standard text |
| Body Small | 14px | 400 | 1.5 | Descriptions |
| Caption | 12px | 400 | 1.4 | Labels, hints |
| Button | 16px | 500 | 1 | Button text |

### 3.3 Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight gaps, icon padding |
| sm | 8px | Small gaps, icon-button padding |
| md | 16px | Standard gaps, card padding |
| lg | 24px | Section spacing |
| xl | 32px | Large section breaks |
| 2xl | 48px | Page-level spacing |

### 3.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 4px | Inputs, small buttons |
| md | 8px | Cards, modals |
| lg | 12px | Large cards, images |
| xl | 16px | Feature cards |
| full | 9999px | Pills, avatars, badges |

### 3.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| sm | `0 1px 2px rgba(0,0,0,0.05)` | Cards, buttons |
| md | `0 4px 6px rgba(0,0,0,0.1)` | Elevated cards, modals |
| lg | `0 10px 15px rgba(0,0,0,0.1)` | Popovers, dropdowns |
| glow | `0 0 20px rgba(45,106,79,0.3)` | Active states, highlights |

---

## 4. Component Design

### 4.1 Core Components

#### Button Variants

| Variant | Background | Text | Border | Usage |
|---------|------------|------|--------|-------|
| Primary | Forest Green | White | None | Main CTAs |
| Secondary | White | Forest Green | 1px Forest Green | Secondary actions |
| Ghost | Transparent | Forest Green | None | Tertiary, low emphasis |
| Destructive | Error Red | White | None | Delete, reset |
| Outline | White | Text Primary | 1px Border | Filters, toggles |

#### Button Sizes

| Size | Height | Padding | Font | Icon Size |
|------|--------|---------|------|-----------|
| sm | 36px | 12px 16px | 14px | 16px |
| md | 44px | 16px 24px | 16px | 20px |
| lg | 56px | 20px 32px | 18px | 24px |
| touch | 48px min | 16px | 16px | 20px | /* Mobile optimized */

#### Cards

**Farm Card**
- Background: White
- Border: 1px solid `#e5e5e5`
- Border Radius: 12px
- Padding: 16px
- Shadow: sm
- Hover: md shadow, subtle lift

**Stat Card**
- Background: Gradient (Light Green to Pale Green)
- Border Radius: 16px
- Padding: 20px
- Contains: Icon, Label, Value, Trend indicator

**Crop Card**
- Background: White
- Border: 2px solid (color indicates season match)
- Green border: Compatible season
- Yellow border: Off-season (reduced yield)
- Red border: Locked (insufficient level)
- Contains: Emoji, Name, Stats, Action button

#### Form Elements

**Text Input**
- Height: 56px (touch-friendly)
- Border: 1px solid `#d1d5db`
- Border Radius: 8px
- Focus: 2px Forest Green ring
- Error: 2px Error Red ring

**Slider (Allocation)**
- Track: 8px height, rounded
- Fill: Forest Green gradient
- Thumb: 24px circle, white with shadow
- Value tooltip: Follows thumb

**Select/Dropdown**
- Height: 56px
- Custom dropdown with icons
- Grouped options with headers

### 4.2 Game-Specific Components

#### Farm Canvas

**Specifications**
- Dimensions: Responsive (16:9 aspect ratio max)
- Background: Layered SVG farm scene
  - Sky gradient (time of day optional)
  - Farmland plots
  - Fence/boundary
  - Decorative elements (tree, well)
- Crop Layer: Dynamic SVG based on:
  - Crop type (different SVG for each crop)
  - Growth stage (4 visual stages)
  - Health status (color overlay)
- Overlay: Progress rings, status icons

**Growth Visualization**
```
Stage 0 (Seed):       Small dot/bare soil
Stage 1 (Sprout):     Tiny green shoots (2-3 blades)
Stage 2 (Grown):      Medium plant, developing
Stage 3 (Ready):      Full plant, harvest-ready appearance
```

#### KCDisplay (Currency)

**Design**
- Icon: Gold coin (animated on change)
- Amount: Bold, Harvest Gold color
- Animation: Bounce + scale on increase
- Format: Indian number format (₹ style for KC)

#### Health Score

**Visual Design**
- Circular progress indicator
- Color coding:
  - 80-100: Green (Healthy)
  - 50-79: Yellow (Caution)
  - 0-49: Red (Critical)
- Animated fill on change
- Tooltip explaining score factors

#### Season Indicator

**Design**
- Icon: Season-specific illustration
  - Monsoon: Cloud with rain
  - Winter: Snowflake
  - Summer: Sun
  - Harvest: Wheat sheaf
- Label: Season name (EN + HI)
- Date range subtitle
- Animated transition between seasons

#### Event Modal

**Layout**
- Centered card, max-width 400px
- Illustration: Event-specific SVG/emoji
- Title: Bold, Hindi + English
- Description: Contextual explanation
- Impact: Visual indicator (+/- KC or %)
- Actions: Primary + Secondary buttons
- Background: Semi-transparent overlay

#### Tutorial Overlay

**Structure**
- Dark overlay (70% opacity)
- Spotlight on highlighted element
- Tooltip card with:
  - Ramesh Uncle avatar/icon
  - Speech bubble style
  - Tip text
  - Navigation (dots + Skip)
  - "Got it!" button
- Step counter (1 of 5)

### 4.3 Layout Components

#### Bottom Navigation

**Design**
- Fixed bottom, height 64px
- Background: White with top border
- 4 items equally spaced
- Active state:
  - Icon: Filled variant
  - Color: Forest Green
  - Label: Bold
- Inactive state:
  - Icon: Outline variant
  - Color: Gray
  - Label: Normal weight

#### Game Header

**Layout**
- Fixed top, height 56px
- Left: Menu/back button (if applicable)
- Center: Page title or Season indicator
- Right: KC balance display
- Background: Forest Green or White (context-dependent)

#### Bottom Sheet

**Usage**: Notifications, transaction history, quick actions
- Swipe up to expand
- Drag handle indicator
- Max height: 70% viewport
- Backdrop blur

---

## 5. Screen Designs

### 5.1 Welcome Screen

**Layout**
- Full-screen gradient background
- Centered content, max-width 400px
- Vertical stack:
  1. App logo (🌾) + Name + Tagline
  2. Progress dots (for multi-step)
  3. Step content (language/avatar/name/bonus)
  4. Action buttons

**Animations**
- Fade in on load (0.3s)
- Slide transitions between steps (0.2s)
- Bounce on button press
- Coin animation on bonus step

### 5.2 Farm Screen

**Layout**
- Header: GameHeader component
- Main content (scrollable):
  1. Farm Canvas (hero section, ~40vh)
  2. Crop Status Card (if planted)
     - Crop emoji + name
     - Health score
     - Growth progress bar
     - Stage label
  3. Quick Actions Grid (2 columns)
     - Finance button
     - Planning button
  4. Level/Cycle indicator
- Bottom: BottomNav

**Empty State**
- Farm canvas shows empty plots
- "No crop planted" message
- Prominent "Start Planning" CTA

### 5.3 Planning Screen

**Layout**
- Header with back button
- Scrollable content:
  1. "Select Your Crop" heading
  2. Horizontal scroll or grid of Crop Cards
  3. Selected crop details (expandable)
  4. Budget breakdown table
  5. Remaining KC display
  6. Market forecast indicator
  7. "Start Cultivation" CTA (sticky bottom)

**Interactions**
- Crop card tap: Select + highlight
- Budget items: Expand for details
- Input quality toggle: Budget ↔ Premium

### 5.4 Finance Dashboard

**Layout**
- Header
- Scrollable cards:
  1. Net Worth Card (large, prominent)
  2. Financial Health Score (gauge visualization)
  3. Asset Breakdown (pie chart)
  4. Quick Actions Row:
     - Bank (loans)
     - Insurance
     - Savings
  5. Active Loans (if any)
  6. Recent Transactions list

**Data Visualization**
- Health Score: Circular gauge
- Assets: Donut chart
- Trends: Sparkline mini-charts

### 5.5 Market Screen

**Layout**
- Header with crop summary
- Content:
  1. "Sell Your Crop" heading
  2. Yield summary card
  3. Channel selection grid (2x2)
     - Each card: Icon, name, % price, payment timing
  4. Selected channel details
  5. Price calculation breakdown
  6. "Sell" or "Negotiate" CTA

**Negotiation Game**
- Overlay/modal
- AI buyer avatar
- Speech bubbles (offers)
- Response options: Accept / Counter / Reject
- 3-round limit
- Final price display

### 5.6 Allocation Screen

**Layout**
- Header
- Content:
  1. Total Profit display (large, animated)
  2. Allocation sliders (4 categories)
     - Visual bar showing distribution
     - Percentage labels
     - Validation (must sum to 100%)
  3. Ramesh Uncle tip card
  4. "Confirm Allocation" CTA

**Slider Design**
- Continuous drag interaction
- Real-time percentage update
- Color-coded categories
- Snap to common values (10%, 20%, 25%)

### 5.7 Summary Screen

**Layout**
- Celebration header (confetti animation)
- Scrollable content:
  1. "Cycle X Complete!" heading
  2. Performance grade (A/B/C/D)
  3. Stats grid (4-6 metrics)
  4. Comparison to "Model Farmer"
  5. Key Decisions list (helped vs hurt)
  6. Achievement unlocks (if any)
  7. Level progress bar
  8. "Start Next Cycle" CTA

---

## 6. Interaction Design

### 6.1 Micro-interactions

#### Button Press
```
Idle: scale(1), shadow(sm)
Press: scale(0.98), shadow(none)
Release: scale(1), shadow(sm)
Duration: 100ms
Easing: ease-out
```

#### Card Hover/Tap
```
Idle: translateY(0), shadow(sm)
Hover: translateY(-2px), shadow(md)
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

#### KC Transaction
```
On add: Coin bounce animation
- Scale: 1 → 1.3 → 1
- Y position: 0 → -10px → 0
- Duration: 400ms
- Easing: spring
```

#### Progress Bar
```
Fill animation:
- Width: 0% → target%
- Duration: 800ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Color pulse on completion
```

#### Page Transitions
```
Enter: fade + slide from right
- Opacity: 0 → 1
- X: 20px → 0
- Duration: 300ms

Exit: fade + slide to left
- Opacity: 1 → 0
- X: 0 → -20px
- Duration: 200ms
```

### 6.2 Gesture Support

| Gesture | Action | Context |
|---------|--------|---------|
| **Tap** | Select/Activate | Buttons, cards, list items |
| **Long Press** | Context menu | Crops, transactions |
| **Swipe Left** | Back/Delete | Cards, list items |
| **Swipe Right** | Complete/Approve | Tasks, notifications |
| **Pull Down** | Refresh | Dashboard |
| **Pinch** | Zoom | Farm canvas |
| **Pan** | Scroll | Maps, canvases |

### 6.3 Animation Guidelines

#### Duration Scale
| Speed | Duration | Usage |
|-------|----------|-------|
| Instant | 0-50ms | Color changes, opacity |
| Fast | 100-200ms | Hover, micro-interactions |
| Normal | 300-400ms | Page transitions, modals |
| Slow | 500-800ms | Celebrations, progress fills |
| Ambient | 2000-5000ms | Background animations |

#### Easing Functions
```css
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 6.4 Feedback Patterns

#### Success Feedback
- Green checkmark animation
- Haptic feedback (mobile)
- Success toast notification
- Brief celebration animation

#### Error Feedback
- Red error icon
- Shake animation on input
- Error toast with action
- Inline error messages

#### Loading States
- Skeleton screens (preferred)
- Spinner for actions < 1s
- Progress bar for longer operations
- Disabled button with loading text

---

## 7. State Management Design

### 7.1 Redux Store Structure

```
Store
├── game (gameSlice)
│   ├── player (name, avatar, level)
│   ├── currency (kc, savings, totalEarned)
│   ├── progress (cycle, season, day, phase)
│   ├── farm (crop, plots)
│   ├── financial (loans, insurance)
│   ├── events (active, resolved)
│   └── history (cycles, achievements)
│
└── settings (settingsSlice)
    ├── language
    ├── audio (narration, effects, volume)
    └── flags (tutorialCompleted)
```

### 7.2 State Flow

#### Game Loop State Machine
```
[PLANNING]
    ↓ plantCrop()
[CULTIVATION]
    ↓ advanceDay() × growthDays
[HARVEST]
    ↓ auto-transition
[MARKET]
    ↓ sellCrop()
[ALLOCATION]
    ↓ confirmAllocation()
[SUMMARY]
    ↓ startNextCycle()
[PLANNING] (repeat)
```

#### Season Cycle
```
Monsoon → Winter → Summer → Harvest → Monsoon
  ↓
Advance on cycle completion
```

### 7.3 Persistence Strategy

```
User Action
    ↓
Dispatch Redux Action
    ↓
Reducer Updates State
    ↓
Middleware: Debounced Save (500ms)
    ↓
Serialize State to JSON
    ↓
localStorage.setItem('kheti-khazana', state)
    ↓
On App Load: localStorage.getItem() → Hydrate Store
```

### 7.4 Selectors

| Selector | Purpose | Memoized |
|----------|---------|----------|
| selectNetWorth | Calculate total wealth | Yes |
| selectHealthScore | Compute financial health | Yes |
| selectAvailableCrops | Filter by season/level | Yes |
| selectActiveLoans | Get unpaid loans | No |
| selectUnlockedAchievements | Get completed achievements | Yes |

---

## 8. Technical Implementation

### 8.1 Component Architecture

#### File Organization
```
src/
├── components/
│   ├── ui/              # shadcn/ui base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── ...
│   │
│   └── game/            # Game-specific components
│       ├── FarmCanvas.tsx      # SVG visualization
│       ├── KCDisplay.tsx       # Currency display
│       ├── HealthScore.tsx     # Health indicator
│       ├── EventModal.tsx      # Event popup
│       ├── TutorialOverlay.tsx # Tutorial system
│       └── ...
│
├── pages/               # Route-level components
│   ├── Welcome.tsx
│   ├── Farm.tsx
│   ├── Planning.tsx
│   └── ...
│
├── hooks/               # Custom React hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── store/               # Redux store
│   ├── index.ts
│   ├── gameSlice.ts
│   └── settingsSlice.ts
│
└── i18n/                # Translations
    ├── en.ts
    ├── hi.ts
    └── index.ts
```

#### Component Patterns

**Container/Presentational Pattern**
```typescript
// Container (Page)
const Farm = () => {
  const { currentCrop } = useAppSelector(state => state.game);
  return <FarmView crop={currentCrop} />;
};

// Presentational (Component)
const FarmView = ({ crop }) => {
  return <div>{/* render logic */}</div>;
};
```

**Compound Component Pattern**
```typescript
// Card with sub-components
<CropCard>
  <CropCard.Image emoji="🌾" />
  <CropCard.Content>
    <CropCard.Title>Rice</CropCard.Title>
    <CropCard.Stats cost={2000} yield={4000} />
  </CropCard.Content>
  <CropCard.Action>Select</CropCard.Action>
</CropCard>
```

### 8.2 Performance Optimizations

#### Rendering
- Use `React.memo` for pure components
- Use `useMemo` for expensive calculations
- Use `useCallback` for stable callbacks
- Virtualize long lists (achievements, history)

#### Assets
- Lazy load route components
- Optimize SVGs (remove unnecessary paths)
- Use WebP images where applicable
- Implement skeleton loading states

#### State
- Normalize state shape
- Use selector memoization (createSelector)
- Batch state updates where possible
- Debounce frequent actions (allocation sliders)

### 8.3 Responsive Breakpoints

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| Mobile | < 640px | Single column, full-width, touch-optimized |
| Tablet | 640-1024px | 2-column grids, adjusted spacing |
| Desktop | > 1024px | Max-width container, larger visuals |

### 8.4 Error Boundaries

```typescript
// Error fallback UI
<GameErrorBoundary>
  <App />
</GameErrorBoundary>

// Fallback component shows:
// - Friendly error message
// - Reset game option
// - Contact support link
```

---

## 9. PWA Design Considerations

### 9.1 Offline Experience

**Offline Capabilities**
- View farm status (cached)
- Review financial history (cached)
- Read educational content (cached)
- Queue actions for sync (when online)

**Offline UI**
- Subtle offline indicator in header
- Disabled actions show "Offline" tooltip
- Cached data timestamp shown

### 9.2 Install Prompt

**Trigger**: After 2 visits, show custom install banner
**Design**:
- App icon
- "Add to Home Screen" CTA
- Benefits list (offline, quick access)
- Dismiss option ("Not now")

### 9.3 Push Notifications (Future)

**Use Cases**
- Daily reward reminder
- Harvest ready notification
- Streak about to break warning

**Design**
- Rich notifications with icons
- Action buttons ("Collect", "View")
- Deep link to relevant screen

---

## 10. Accessibility Design

### 10.1 Screen Reader Support

**ARIA Labels**
- All interactive elements have aria-label
- Icons have aria-hidden + descriptive text
- Dynamic content announces via live regions

**Focus Management**
- Visible focus indicators (2px Forest Green ring)
- Focus trap in modals
- Skip navigation link
- Logical tab order

### 10.2 Color Accessibility

**Contrast Ratios**
- Text/Background: ≥ 4.5:1 (AA)
- Large Text: ≥ 3:1
- UI Components: ≥ 3:1

**Color Independence**
- Never rely on color alone
- Icons + text for status
- Patterns/textures as backup

### 10.3 Motion Preferences

**Respect `prefers-reduced-motion`**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 11. Testing Strategy

### 11.1 Visual Regression

- Screenshot comparison for critical screens
- Chromatic or Storybook for component testing
- Device-specific screenshots (mobile/tablet)

### 11.2 Interaction Testing

| Flow | Test Coverage |
|------|---------------|
| Onboarding | All 4 steps, skip, replay |
| Full Cycle | Plant → Grow → Sell → Allocate |
| Financial | Loan, Insurance, Savings, Reset |
| Edge Cases | Insufficient funds, event handling |

### 11.3 Accessibility Testing

- Automated: axe-core or Lighthouse
- Manual: Screen reader navigation
- Keyboard-only operation test

---

## 12. Appendix

### 12.1 Design Resources

| Resource | Location |
|----------|----------|
| Figma File | [Design System](figma.com/file/...) |
| Icon Library | Lucide React |
| Color Tool | [coolors.co](https://coolors.co) |
| Font | Inter (Google Fonts) |

### 12.2 Reference Materials

- Material Design Guidelines
- iOS Human Interface Guidelines
- WCAG 2.1 Specification
- Redux Style Guide

### 12.3 Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 2026 | Initial design document |

---

**End of Design Document**
