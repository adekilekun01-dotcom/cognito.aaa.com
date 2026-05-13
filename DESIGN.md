# Design Brief

**App**: Cognito — Universal Basic Income platform where users are shareholders of their data contributions. Includes Data Leasing Marketplace, ZKP Credential Layer, and On-Device AI quality feedback.

**Theme**: Dark mode (deep navy primary, gold & electric blue accents). All backgrounds are solid dark navy — no white surfaces anywhere.

**Tone**: Premium, trustworthy, innovation-forward. Fintech/SaaS quality comparable to Stripe or Revolut.

## Palette

| Role | OKLCH | Use Case |
|------|-------|----------|
| Primary (Deep Navy) | 0.12 0.01 260 | All backgrounds, card surfaces, text hierarchy |
| Primary Foreground (Navy) | 0.12 0.01 260 | Text on secondary/accent buttons |
| Secondary (Gold) | 0.70 0.15 60 | Shareholder value, tier badges, earnings, lease approvals |
| Secondary Foreground (Navy) | 0.12 0.01 260 | Text on gold buttons |
| Accent (Electric Blue) | 0.70 0.20 190 | CTAs, active states, interactive focus, progress |
| Accent Foreground (Navy) | 0.12 0.01 260 | Text on accent buttons |
| Foreground (Off-white) | 0.95 0.01 260 | Text on primary (light text on dark) |
| Muted | 0.28 0.01 260 | Subtle text, disabled states, secondary info |
| Border | 0.22 0.01 260 | Dividers, input borders, subtle separation |
| Destructive | 0.60 0.25 20 | Warnings, delete actions, rejected status, low AI quality (F) |
| Chart colors | 0.7 0.15 60 / 0.7 0.2 190 / 0.6 0.25 20 / 0.5 0.08 120 / 0.55 0.12 280 | Grade badges (A/B=green, C=yellow, D=orange, F=red) |
## Typography

| Layer | Font | Size | Use |
|-------|------|------|-----|
| Display | General Sans | 2.5rem (hero), 2rem (section heads) | Headlines, premium branding |
| Body | Figtree | 1rem (base), 0.875rem (ui labels) | Content, UI text, readable warm tone |
| Mono | Geist Mono | 0.75rem, 0.875rem | Data values, contribution IDs, code-like elements, metrics |

## Structural Zones

| Zone | Background | Details |
|------|-----------|----------|
| Header/Nav | Primary (0.12) | Logo + nav links, gradient accent underline on active route, data lease notification badge |
| Hero Section | Primary (0.12) | Headline, subheading, CTA button (electric blue), hero illustration |
| Card Grid (Dashboard) | Card (0.16) | Elevated cards with shadow-premium, rounded (8-12px), gold accents on metrics |
| Footer | Muted (0.28) | Secondary nav, legal links, subtle border-top |
| Input Fields | Input (0.22) | Rounded (8px), border=border (0.22), focus-ring=accent (electric blue) |
| Buttons | Secondary/Accent | Primary CTA: gold (0.70 60) with navy text. Secondary: navy border. Hover: +10% brightness |
| Data Lease Cards | Card (0.16) + gold left border (active) or muted (pending) | Shadow-premium, lease duration badge, monthly price in gold, company name, data types |
| Credential Cards | Card (0.16) + gold border/glow if verified | Credential type, issuer, status chip (pending/verified/rejected), verified shield badge |
| AI Quality Feedback | Card (0.16) + shimmer while loading | Grade badge (A-F color-coded), sentiment chip, word count, improvement tip (if F) |

## Component Patterns

- **Shareholder Badge**: Gold bg, navy text, rounded-full (24px), font-display bold. Tiers: Diamond, Platinum, Gold, Silver, Bronze
- **Contribution Card**: Navy bg, white text, gold stripe (4px left), shadow-premium on hover, transition-gold 250ms
- **Progress Ring**: Electric blue stroke, navy bg circle, smooth animation. Label: gold metric value
- **Metric Tile**: Large number (font-display, gold or electric blue), label (body, muted), delta arrow (green/red)
- **Leaderboard Row**: Alternating navy/muted (0.28) backgrounds, gold rank badge, user name, count, tier
- **Data Lease Card**: Offer grid item with company avatar, data type icons, monthly price (gold text), duration badge, accept/decline buttons, active accent border (gold) or pending (muted)
- **Credential Card**: Credential type headline, issuer name, status chip (pending: muted, approved: green-700 border, rejected: destructive), verified badge (gold shield icon with glow)
- **Status Chip**: Inline badge with semantic colors (pending=muted, approved=green/20%, rejected=destructive/20%, verified=secondary/20%) and borders
- **AI Grade Badge**: Circular badge with single letter (A–F), background color by grade (A/B=green, C=yellow, D=orange, F=destructive)
- **Shimmer Skeleton**: Placeholder card during AI inference with animated gradient sweep (card → muted → card) over 2s

## Motion & Animation

- **Transition base**: transition-smooth (0.3s cubic-bezier(0.4, 0, 0.2, 1))
- **Interactive**: transition-accent (0.25s ease) on hover for buttons, cards
- **Entrance**: float-up (0.4s) for card reveals, progressive load
- **Pulse**: pulse-gold (2s infinite) on active tier badges, credential verified badges
- **Emphasis**: Counter animations on earnings/contribution updates (number tween + float-up)
- **Page transitions**: Fade in + slight scale (1.02 → 1.0) over 300ms
- **Credential verification**: Border and shadow transition (0.25s) from pending to verified (gold glow)
- **Lease card hover**: Lift 2px + shadow-elevated (0.25s), border-l accent maintains
- **Shimmer**: Infinite sweep 2s for loading skeleton (background-position -1000 → 1000)

## Signature Detail

**Shareholder Value Visualization**: Golden accent stripe (left border) on contribution cards + animated metric counters. Earnings display uses gold text that pulses subtly on update. Tier advancement triggers celebration: gold confetti animation + electric blue flash on dashboard header. Users visually "feel" their stake growing. **Data Lease Marketplace**: Gold accent left border on active/approved lease offers; notification badge on sidebar nav. **ZKP Credential Layer**: Verified credentials display gold shield badge with subtle glow; verified badge pulses gold continuously. **On-Device AI Feedback**: Grade badges provide immediate, color-coded feedback (A/B green, C yellow, D orange, F red); shimmer loading animation during inference conveys processing.

## Constraints

- No static borders except subtle dividers (border-color only, not full box-shadow)
- All surfaces use elevation + color depth, not decorative gradients
- No neon or glow shadows — premium shadow hierarchy (subtle, premium, elevated) + gold-glow for credentials only
- Animations orchestrated: never >3 simultaneous on-load; stagger via animation-delay
- Dark mode only — no light mode toggle
- Mobile-first responsive; test at 375px, 768px, 1280px
- Input validation: real-time feedback (red destructive color), clear error messages
- Grade badges semantic: A/B green (0.5 0.08 120), C yellow (warm chartreuse), D orange (0.5 0.15 30), F red (destructive 0.6 0.25 20)
- Credential verified state: gold border (secondary), gold glow shadow, verified shield icon (filled, small)
- Data lease cards: compact, scannable offer structure (company name, data type tags, $/month, days left), clear CTA buttons
- Status chips: always include 0.5 border opacity for subtle containment; text semantic to role
