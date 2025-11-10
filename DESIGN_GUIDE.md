# AMANAYA Design & UX Guide

## 🎨 Visual Identity

### Color Palette - Option A: Chaleur Désertique

```
Primary Colors:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ #F5EDE4  beige-100     Light, warm background
■ #E8D5C4  beige-200     Card surfaces, alternating sections
■ #D4876F  terracotta-400  Primary CTAs, accents
■ #B86F56  terracotta-500  Hover states, active elements
■ #C9A875  gold-400      Luxury details, focus rings

Text Colors:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
■ #3D2F28  text-primary   Headings, body copy
■ #6B5B52  text-secondary Captions, secondary text
■ #8F8179  text-light     Disabled, placeholder
```

### Typography Scale

**Latin Scripts (FR/EN/ES)**
```
Display:  56px / 1.1 / -0.02em  (Playfair Display)
H1:       48px / 1.15 / -0.015em
H2:       40px / 1.2 / -0.01em
H3:       28px / 1.3
Body LG:  18px / 1.7
Body:     16px / 1.7
Small:    14px / 1.6
```

**Arabic (AR) - Larger for readability**
```
Display:  60px / 1.3 (Noto Naskh Arabic)
H1:       52px / 1.35
H2:       44px / 1.4
H3:       32px / 1.5
Body LG:  20px / 1.9 (Cairo)
Body:     18px / 1.9
Small:    16px / 1.8
```

### Spacing System

```
Section Padding:
Mobile:   4rem (64px) vertical
Tablet:   6rem (96px) vertical
Desktop:  8rem (128px) vertical

Container:
Mobile:   1rem (16px) horizontal padding
Tablet:   2rem (32px) horizontal padding
Desktop:  3rem (48px) horizontal padding
Max:      1280px centered
```

## 📐 Wireframes & UX Rationales

### 1. Hero Section

```
┌─────────────────────────────────────────────────────────────┐
│                     AMANAYA (centered)                      │
│                                                             │
│                                                             │
│         Un refuge de sérénité au cœur de Marrakech         │
│                                                             │
│    Où l'artisanat marocain rencontre le luxe contemporain  │
│                                                             │
│     [ Réserver votre séjour ]  [ Découvrir les suites ]    │
│                                                             │
│                         ↓ (scroll)                          │
└─────────────────────────────────────────────────────────────┘
```

**UX Rationale:**
- **Full viewport height** - Immersive first impression
- **Centered content** - Focus on message, not distractions
- **Staggered animations** - Title → Subtitle → CTAs (0.1s delays)
- **Two CTAs** - Primary action (book) + exploratory (suites)
- **Scroll indicator** - Subtle animation guides user down
- **Background** - Gradient + zellige pattern (3% opacity) for texture
- **Parallax potential** - Hero content moves slower than scroll

**Copywriting Tone:**
- French: Évocateur, sensuel, sans clichés ("refuge de sérénité" vs "paradis")
- English: Sophisticated, concrete details
- Arabic: Poetic but clear
- Spanish: Warm, inviting

---

### 2. Suites Section

```
┌─────────────────────────────────────────────────────────────┐
│                        Les Suites                           │
│     Chaque suite raconte une histoire, tissée de...        │
│                                                             │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐               │
│  │ [Image] │    │ [Image] │    │ [Image] │               │
│  │         │    │         │    │         │               │
│  │ Zellige │    │Palmeraie│    │ Royale  │               │
│  │ Suite   │    │ Suite   │    │ Suite   │               │
│  │         │    │         │    │         │               │
│  │ Details │    │ Details │    │ Details │               │
│  └─────────┘    └─────────┘    └─────────┘               │
│                                                             │
│              [ Voir toutes les suites ]                     │
└─────────────────────────────────────────────────────────────┘
```

**UX Rationale:**
- **3-column grid** - Desktop (1024px+), stacks to 1-col on mobile
- **Card hover effect** - Lifts 8px, shadow increases (hoverLift variant)
- **Image aspect ratio** - 4:3 (800x600) for consistency
- **Hierarchy** - Name (serif, large) → Description → Features (small, metadata)
- **CTA placement** - Below grid, invites exploration
- **Reveal on scroll** - Cards fade+slide up sequentially (0.1s stagger)

**Content Structure per Suite:**
```
[Image - 256px height on card]
Name: Large serif (28px)
Description: 2 lines max, evocative
Features: Small caps, bullet separator (45m² · Terrasse · Vue)
```

**Hover Behavior:**
- Card lifts 8px (y: -8)
- Shadow: soft (8px blur) → soft-lg (40px blur)
- Image darkens slightly (overlay 10% → 0%)
- Cursor: pointer
- Duration: 0.3s ease

---

### 3. Experiences Section

```
┌─────────────────────────────────────────────────────────────┐
│                  Expériences Authentiques                   │
│         Des moments précieux, conçus pour éveiller...       │
│                                                             │
│     ◆                   ◆                   ◆              │
│  [Icon Culinary]     [Icon Hammam]      [Icon Souk]        │
│                                                             │
│  Voyage Culinaire   Rituel Hammam    Exploration Souks     │
│                                                             │
│  Cours de cuisine   Cérémonie de     Visite guidée...      │
│  privés avec...     purification...                         │
└─────────────────────────────────────────────────────────────┘
```

**UX Rationale:**
- **Icon-first design** - Visual anchor, recognizable
- **3-column grid** - Equal weight, stacks on mobile
- **Center-aligned** - Symmetry conveys luxury
- **Icon animation** - Scales 110% on card hover
- **No images** - Icons keep focus on concept, not specific visuals
- **Short descriptions** - 1-2 lines, invites inquiry

**Icon Style:**
- Circular gradient background (terracotta-400 → gold-400)
- White outline icons (2px stroke)
- 80px circle, 40px icon
- Subtle shadow

---

### 4. Navigation (Fixed)

```
┌─────────────────────────────────────────────────────────────┐
│ AMANAYA    Home Suites Experiences Gallery Services  [Lang] [Réserver] │
└─────────────────────────────────────────────────────────────┘
```

**Desktop (1024px+)**
- Fixed position, top: 0
- Height: 80px (96px on scroll > 20px gives 80px)
- Logo left, nav center, CTA+Lang right
- Transparent initially, becomes `bg-beige-100/90` with backdrop-blur on scroll
- Active link: underline expands from center (w-0 → w-full)
- Hover: color shifts terracotta-500

**Mobile (< 1024px)**
```
┌────────────────────────────────────┐
│ AMANAYA          [Lang] [☰]       │
└────────────────────────────────────┘

[Side panel opens from right]
┌──────────────────────────┐
│          AMANAYA    [✕] │
│                          │
│  Home                    │
│  Suites                  │
│  Experiences             │
│  Gallery                 │
│  Services                │
│  Contact                 │
│                          │
│  [ Réserver ]            │
└──────────────────────────┘
```

**Mobile Menu Animation:**
- Slides from right (x: 100% → 0)
- Backdrop blur overlay
- Spring physics (damping: 25, stiffness: 200)
- Links stagger in (0.05s each)
- Close on route change

---

### 5. Footer

```
┌─────────────────────────────────────────────────────────────┐
│  AMANAYA          Navigation       Contact        Newsletter│
│  L'art de la      • Home           ☎ +212...      Subscribe │
│  hospitalité      • Suites         ✉ contact@     [Email]   │
│  marocaine        • Experiences    📍 Marrakech   [Button]  │
│                   • Contact                                  │
│  [IG] [FB]                                                   │
│                                                              │
│  ────────────────────────────────────────────────────────── │
│                                                              │
│  © 2025 AMANAYA          Legal | Privacy | Terms            │
└─────────────────────────────────────────────────────────────┘
```

**UX Rationale:**
- **4 columns desktop** - Brand, Nav, Contact, Newsletter
- **Stacks 1-col mobile** - Natural reading flow
- **Social media** - Icons only, opens in new tab
- **Newsletter** - Email input + submit, validation
- **Bottom bar** - Legal links + copyright
- **Background** - beige-200 (warmer than body)
- **Border top** - terracotta-200 (1px) for separation

---

## 🎭 Animation Timeline

### Door Intro (3.5s total)

```
0.0s  ─── Door panels closed, AMANAYA logo visible
0.5s  ─── Logo fades in (0.6s duration)
0.5s  ─── Auto-start door opening
      │
0.5s  ├── Door panels start rotating
1.6s  │   (perspective: 1200px, rotateY: ±105deg)
      │   Left: origin-left, rotateY(-105deg)
      │   Right: origin-right, rotateY(105deg)
      │
2.1s  ├── Door panels reach full rotation
2.2s  │
2.7s  ├── Panels fade out (opacity: 0)
      │
3.0s  ├── Full overlay fades out
3.5s  └── Component unmounts, site visible
```

**Easing:** `cubic-bezier(0.77, 0, 0.175, 1)` - Smooth acceleration, dramatic deceleration

**Skip Button:**
- Visible top-right from start
- Clicking skips to 2.7s mark (fade out)
- Saves to sessionStorage: `hasSeenDoorIntro: true`

**Accessibility:**
- Reads `prefers-reduced-motion` on mount
- If true, skips entire animation
- Skip button has focus-visible ring
- ARIA: `aria-label="Passer l'introduction"`

---

### Scroll Reveals (0.8s each)

```
Element enters viewport margin (-100px)
    ↓
0.0s  ─── opacity: 0, y: 20
      │   (hidden, below position)
      │
0.8s  └── opacity: 1, y: 0
          (visible, original position)
          easing: cubic-bezier(0.25, 0.1, 0.25, 1)
```

**Stagger Pattern (e.g., Suite Cards):**
```
Card 1: delay 0s
Card 2: delay 0.1s
Card 3: delay 0.2s
```

---

### Parallax (Continuous)

```
Scroll Progress: 0% ───────────────────────> 100%
                 │                             │
Image Position:  y: -50px ──────────────> y: +50px
                 (start end)        (end start)
```

**Implementation:**
- Uses Framer Motion `useScroll` + `useTransform`
- Offset: `["start end", "end start"]` (viewport tracking)
- Speed adjustable via `parallaxSpeed` prop
- GPU layer: `translateZ(0)`, `will-change: transform`
- Disabled on mobile (< 768px)

---

## 🔤 Copy Guidelines

### Tone of Voice

**French (Primary)**
- Évocateur mais pas cliché
- Concret + sensoriel
- "Refuge" > "Paradis"
- "Artisanat ancestral" > "Traditions"

**English**
- Sophisticated, not stuffy
- Active voice
- Concrete details (dimensions, materials)

**Arabic**
- Poetic but clear
- Respect cultural context
- Longer line-heights for readability

**Spanish**
- Warm, inviting
- Similar to French register

### Content Length Targets

```
Hero Title:     8-12 words (40-60 chars)
Hero Subtitle:  12-18 words (60-100 chars)
Section Title:  2-4 words
Section Subtitle: 10-15 words
Card Description: 15-25 words (2 lines max)
CTA Button:     2-4 words
```

---

## 📱 Responsive Behavior

### Breakpoint Strategy

**Mobile First Approach:**
```css
/* Base styles: Mobile (< 640px) */
.hero { font-size: 2.5rem; }

/* Tablet (≥ 640px) */
@media (min-width: 640px) {
  .hero { font-size: 3rem; }
}

/* Desktop (≥ 1024px) */
@media (min-width: 1024px) {
  .hero { font-size: 3.5rem; }
}
```

### Grid Transforms

**Suites Section:**
- Mobile: `grid-cols-1` (full width cards)
- Tablet: `md:grid-cols-2` (2 columns)
- Desktop: `lg:grid-cols-3` (3 columns)
- Gap: 32px (2rem)

**Experiences Section:**
- Mobile: `grid-cols-1` (stacked)
- Tablet+: `md:grid-cols-3` (3 columns from 768px)

### Navigation Transform

- Desktop: Horizontal inline nav
- Mobile: Hamburger → slide-in panel
- Switch point: 1024px (lg breakpoint)

---

## ⚡ Performance Checklist

### Images
- [ ] Format: WebP primary, JPEG fallback
- [ ] Compression: < 300KB per image
- [ ] Dimensions: 2x display size (e.g., 1600px for 800px card)
- [ ] Alt text in all 4 languages
- [ ] Lazy loading (native `loading="lazy"` + next/image)

### Fonts
- [ ] Subsets: `latin` for FR/EN/ES, `arabic` for AR
- [ ] Display: `swap` (avoid FOIT)
- [ ] Preload: Critical fonts in layout
- [ ] Variable fonts if available

### Animations
- [ ] `will-change` only during animation
- [ ] GPU layers: `translateZ(0)`
- [ ] `requestAnimationFrame` for Lenis
- [ ] Intersection Observer for scroll reveals (Framer handles this)

### Bundle
- [ ] Code splitting: Dynamic imports for heavy components
- [ ] Tree shaking: Import only needed lodash/framer methods
- [ ] SVGs inlined: Small icons as data URIs

---

## 🎯 Accessibility Checklist

### Keyboard Navigation
- [ ] Tab order logical (visual order = DOM order)
- [ ] All interactive elements focusable
- [ ] Skip links (skip intro, skip to main)
- [ ] Escape closes modals/menus

### Screen Readers
- [ ] Alt text on all images (descriptive, not repetitive)
- [ ] ARIA labels on icon buttons
- [ ] `aria-expanded` on dropdowns
- [ ] `aria-current="page"` on active nav

### Visual
- [ ] Contrast ≥ 4.5:1 for body text (18px)
- [ ] Contrast ≥ 3:1 for large text (24px+)
- [ ] Focus indicators visible (2px gold ring)
- [ ] Touch targets ≥ 44x44px

### Motion
- [ ] Respect `prefers-reduced-motion`
- [ ] All animations skippable/dismissible
- [ ] No infinite loops without pause

---

## 🚀 Deployment Checklist

### Pre-Deploy
- [ ] `pnpm build` succeeds
- [ ] All 21 pages generate (4 locales × 5 pages + root)
- [ ] Test each locale route
- [ ] Check mobile viewport
- [ ] Verify door animation on fresh session

### Vercel Settings
- [ ] Framework: Next.js
- [ ] Build command: `pnpm build`
- [ ] Output directory: `.next` (default)
- [ ] Node version: 18.x or 20.x
- [ ] No env vars needed for basic deploy

### Post-Deploy
- [ ] Test all 4 locales live
- [ ] Verify hreflang tags (View Source)
- [ ] Check Lighthouse scores (target: 90+)
- [ ] Test locale switcher (cookie persistence)
- [ ] Verify Open Graph previews (Facebook Debugger, Twitter Card Validator)

---

**Design System Complete** ✨

All visual specifications, wireframes, and UX rationales documented for AMANAYA luxury guesthouse website.
