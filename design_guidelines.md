# Design Guidelines: Checkers Pro Mobile Application

## Design Approach
**Reference-Based Approach**: Directly inspired by Chess.com mobile app v4 aesthetic
- Primary reference: Chess.com mobile (iOS/Android)
- Dark-first design with sophisticated gaming UI
- Mobile-optimized touch interactions
- Premium feel with gaming platform credibility

## Core Design Principles
1. **Mobile-First Excellence**: Every interface optimized for thumb-friendly interactions
2. **Gaming Focus**: Immediate access to gameplay with minimal friction
3. **Visual Hierarchy**: Clear distinction between primary actions and supporting features
4. **Performance Feel**: Smooth transitions and responsive feedback

## Color Palette

### Dark Mode (Primary)
- **Background Primary**: 22 15% 12% (deep charcoal)
- **Background Secondary**: 22 12% 18% (card surfaces)
- **Background Tertiary**: 22 10% 22% (elevated elements)
- **Primary Brand**: 142 76% 36% (signature green - matching Chess.com)
- **Primary Hover**: 142 76% 42%
- **Text Primary**: 0 0% 98% (high contrast white)
- **Text Secondary**: 0 0% 65% (muted gray)
- **Text Tertiary**: 0 0% 45% (subtle gray)
- **Success**: 142 76% 36% (wins, correct moves)
- **Warning**: 38 92% 50% (time warnings)
- **Error**: 0 72% 51% (losses, mistakes)
- **Info**: 210 100% 56% (neutral information)
- **Board Dark Squares**: 30 25% 25% (warm brown)
- **Board Light Squares**: 35 40% 65% (cream)

### Light Mode (Secondary)
- **Background Primary**: 0 0% 98%
- **Background Secondary**: 0 0% 100%
- **Text Primary**: 22 15% 12%
- **Maintain same accent colors for consistency**

## Typography

**Primary Font**: 'Inter' (Google Fonts) - excellent readability on mobile
**Secondary Font**: 'Roboto Mono' (Google Fonts) - for timers, ratings, statistics

### Type Scale
- **Display**: 32px/40px, bold (page headers)
- **H1**: 28px/36px, bold (section titles)
- **H2**: 24px/32px, semibold (card headers)
- **H3**: 20px/28px, semibold (subsections)
- **Body Large**: 16px/24px, regular (primary content)
- **Body**: 14px/20px, regular (standard text)
- **Body Small**: 12px/18px, regular (metadata, captions)
- **Button Text**: 15px/20px, medium (CTAs)
- **Timer/Rating**: 18px/24px, mono medium (game stats)

## Layout System

### Spacing Primitives
**Consistent units**: Use Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20
- **Micro spacing** (gaps, padding): p-2, p-3, p-4
- **Component spacing**: p-4, p-6, m-4, m-6
- **Section spacing**: py-8, py-12, py-16
- **Screen margins**: px-4 (mobile), px-6 (tablet)

### Grid System
- **Mobile**: Single column, full-width cards with px-4 gutters
- **Tablet (md:)**: 2-column grids where appropriate
- **Touch targets**: Minimum 44px height for all interactive elements
- **Bottom navigation**: Fixed 64px height, always visible
- **Safe areas**: Account for iOS notch/home indicator (pb-safe)

## Component Library

### Navigation
**Bottom Navigation Bar** (persistent)
- 5 tabs: Home, Play, Puzzles, Learn, Watch
- Icon + label for each tab
- Active state: Primary green with icon fill
- Height: 64px with safe area padding
- Subtle shadow/border separator

**Top Navigation**
- Left: Back button or menu icon
- Center: Page title
- Right: Profile avatar or action buttons
- Height: 56px, sticky on scroll

### Buttons
**Primary CTA**: bg-primary green, white text, rounded-lg (12px), h-12
**Secondary**: border-2 with outline, transparent bg
**Tertiary**: Text-only with hover background
**Icon buttons**: 44px x 44px minimum, rounded-full for circular
**Pill buttons**: Full rounded-full for tag-like actions

### Cards
**Game Cards**: 
- Rounded-xl (16px)
- p-4 internal padding
- Subtle shadow or border
- Hover: lift effect (scale-105 or shadow increase)

**Stat Cards**:
- Compact, rounded-lg
- Dark background with lighter border
- Icon + number + label layout

### Game Board
**Checkers Board**:
- 8x8 grid, square aspect ratio
- Alternating dark/light squares (defined in colors)
- Touch-friendly piece size (minimum 40px)
- Valid move indicators: subtle glow/border on squares
- Piece shadows for depth
- King crown overlay with gold accent
- Captured pieces: mini display below board

### Forms & Inputs
**Text Inputs**:
- h-12, rounded-lg
- Dark background (bg-tertiary)
- Border on focus (primary green)
- Placeholder: text-tertiary color
- Label above input, 12px, semibold

**Dropdowns/Selects**:
- Match input styling
- Chevron icon on right
- Smooth dropdown animation

### Game Interface Elements
**Timer Display**:
- Large mono font (24px+)
- Color changes: white -> yellow (30s warning) -> red (10s critical)
- Circular progress indicator around timer

**Move Notation**:
- Scrollable list, mono font
- Alternating row colors for readability
- Highlight current move

**Player Info Cards**:
- Avatar (48px rounded-full)
- Name + rating
- Captured pieces count
- Active player: green border highlight

### Modal/Dialog
- Dark overlay (bg-black/60)
- Centered card with rounded-2xl
- p-6 padding
- Clear dismiss option (X button or tap outside)

### Lists
**Game History**:
- Row height: 72px minimum
- Avatar + opponent name + result badge + time
- Swipe actions for mobile (delete, rematch)

**Leaderboard**:
- Rank number + avatar + name + rating/score
- Highlight user's position with subtle background

## Animations

**Use Sparingly - Only for Feedback**:
- **Piece movement**: Smooth translate (300ms ease-out)
- **Capture**: Scale down and fade out (250ms)
- **King crowning**: Scale up crown with sparkle effect (400ms)
- **Button press**: Slight scale (0.95) on tap
- **Card hover**: Subtle lift (2px translate-y)
- **Page transitions**: Slide or fade (200ms)
- **Timer pulse**: Subtle scale pulse when low time
- **NO decorative animations or auto-playing effects**

## Screen Specifications

### 1. Onboarding/Auth
- Full-screen gradient background (dark charcoal to slightly lighter)
- Large app logo/title centered
- Tagline below
- Two prominent CTAs: "Sign Up" (primary) and "Log In" (secondary)
- Skip option for guest play

### 2. Home Dashboard
- Welcome header with user avatar and name
- Quick stats grid (2x2): Bullet/Blitz/Rapid ratings, Win rate
- "Quick Play" large CTA button
- Recent games list (3-4 games)
- Daily puzzle preview card
- Players League rank widget

### 3. Play Screen
- Game mode selection cards (grid layout)
- Each card: Icon + Mode name + Time control + description
- Modes: Quick Play, Bullet (1min), Blitz (5min), Rapid (15min), Daily, vs Computer, Tournaments
- "Custom Game" option at bottom

### 4. Active Game Screen
- Top: Opponent info card with timer
- Center: Checkers board (max width with padding)
- Bottom: Player info card with timer
- Right side panel (landscape): Move notation, captured pieces
- Floating action buttons: Resign, Offer Draw, Menu
- Full-screen board option

### 5. Puzzles Screen
- Daily puzzle hero card (large)
- Puzzle streak counter
- Mode selection: Tactics Trainer, Puzzle Rush, Puzzle Battle
- Difficulty filter
- Recent puzzle results

### 6. Learn Screen
- Video course cards (thumbnail + title + duration)
- Topic categories: Basics, Strategy, Endgames, Famous Games
- Progress indicators on started courses
- Recommended lessons based on rating

### 7. Watch Screen
- Live games carousel (horizontal scroll)
- Featured match of the day (large card)
- Filter: Rating range, game type
- "Follow" option for favorite players

### 8. Profile Screen
- Large avatar with edit option
- Username + title/badge
- Rating chart (line graph)
- Statistics grid: Games played, Win/Loss/Draw, Best rating
- Achievement badges
- Game history tab
- Settings access

### 9. Settings
- Grouped sections: Account, Board & Pieces, Notifications, About
- Toggle switches for preferences
- Theme selector (Dark/Light/Auto)
- Board style preview thumbnails
- Sound effects toggle
- Haptic feedback toggle

## Images

**Hero Images**: Not applicable for gaming app - use board/piece illustrations instead

**App Icon/Logo**:
- Stylized checkers piece (king) with modern geometric design
- Primary green and dark background
- Placement: Onboarding, top of home screen, about section

**Board Themes** (selectable):
- Classic wood texture
- Modern flat colors
- Marble effect
- Each preview: 120x120px thumbnail in settings

**Bot Avatars**:
- Unique illustrated characters for each difficulty level
- Placement: vs Computer selection, active game opponent card

**Achievement Badges**:
- Icon-based illustrations (trophy, star, crown variations)
- Placement: Profile screen achievements section

**Empty States**:
- Friendly illustration for no recent games: Simple line art of checkers pieces
- No puzzle attempts: Puzzle piece icon with encouraging text