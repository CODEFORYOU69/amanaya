# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AMANAYA** is a luxury guesthouse website for Marrakech. Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4. The project features:
- Multilingual support (FR/EN/AR/ES) with RTL for Arabic
- Premium beige & terracotta design system
- High-end animations (Framer Motion, GSAP, Lenis)
- Moroccan door opening intro animation
- Fully responsive and accessible

## Development Commands

```bash
# Start development server (http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Run production server
pnpm start

# Run ESLint
pnpm lint
```

## Architecture

### Internationalization (i18n)
- **Framework**: next-intl 4 with App Router
- **Locales**: French (default), English, Arabic (RTL), Spanish
- **Middleware**: `src/middleware.ts` - Auto-detects locale via cookie/path/Accept-Language
- **Messages**: `messages/{locale}.json` - Translations for each language
- **RTL Support**: Automatic direction switching for Arabic with `dir="rtl"` on `<html>`

### Route Structure
```
src/app/[locale]/
  ├── layout.tsx          # Root layout with fonts (Playfair, Inter, Noto Arabic, Cairo)
  ├── page.tsx            # Home page with Hero, Suites, Experiences sections
  ├── suites/page.tsx     # Suites listing
  ├── experiences/page.tsx
  ├── galerie/page.tsx
  ├── services/page.tsx
  └── contact/page.tsx
```

### Component Architecture
- **Core Components**: `src/components/`
  - `DoorIntro.tsx` - 3D Moroccan door opening animation (skippable, respects prefers-reduced-motion)
  - `LenisProvider.tsx` - Smooth scroll wrapper
  - `Navbar.tsx` - Fixed navigation with LocaleSwitcher
  - `Footer.tsx` - Multi-column footer with newsletter
  - `LocaleSwitcher.tsx` - Language dropdown with cookie persistence

- **Animation Components**:
  - `ParallaxImage.tsx` - Scroll-based parallax images
  - `SectionTitle.tsx` - Animated section headers
  - `RevealOnScroll.tsx` - Fade-in-up on scroll wrapper

- **Section Components**: `src/components/sections/`
  - `HeroSection.tsx` - Full-screen hero with CTA buttons
  - `SuitesSection.tsx` - 3-col grid of suite cards
  - `ExperiencesSection.tsx` - Icon-based experience cards

### Design System

**Color Palette** (Beige & Terracotta):
```
beige-100: #F5EDE4 (backgrounds)
beige-200: #E8D5C4 (surfaces)
terracotta-400: #D4876F (primary)
terracotta-500: #B86F56 (hover)
gold-400: #C9A875 (accents)
text-primary: #3D2F28
text-secondary: #6B5B52
```

**Typography**:
- Headings: Playfair Display (Latin), Noto Naskh Arabic (AR)
- Body: Inter (Latin), Cairo (AR)
- Arabic gets larger font sizes for readability (see `tailwind.config.ts`)

**Custom Utilities**:
- `.section` - Standard section padding
- `.container` - Responsive container
- `.bg-zellige` - Moroccan zellige pattern overlay
- `.glass` - Glass morphism effect
- `.image-overlay` - Gradient overlay for images

### Animation System

**Framer Motion Variants** (`src/lib/motion/variants.ts`):
- `fadeIn`, `fadeInUp`, `fadeInDown`, `scaleIn`
- `staggerContainer`, `staggerItem` (for sequential animations)
- `doorLeft`, `doorRight` (3D door opening)
- `hoverLift` (card hover effects)

**Performance**:
- All animations respect `prefers-reduced-motion`
- GPU-accelerated transforms (translateZ(0), will-change)
- Parallax disabled on mobile for performance

### State Management
- Minimal client state (mostly UI state in components)
- Session storage for door intro (show once per session)
- Cookies for locale persistence (`NEXT_LOCALE`)

### TypeScript Configuration
- Path alias `@/*` maps to `./src/*`
- Strict mode enabled
- All components are fully typed

### Styling Approach
- Tailwind CSS v4 with custom theme
- Utility-first with some custom CSS in `globals.css`
- RTL-aware utilities for Arabic layout
- Mobile-first responsive design

## Common Tasks

### Adding a New Section
1. Create component in `src/components/sections/YourSection.tsx`
2. Add translations to all 4 locale files in `messages/`
3. Import and render in `src/app/[locale]/page.tsx`

### Adding a New Page
1. Create `src/app/[locale]/your-page/page.tsx`
2. Use `setRequestLocale(locale)` for static generation
3. Wrap in `LenisProvider` > `Navbar` > content > `Footer`
4. Add nav link to `Navbar.tsx` and `Footer.tsx`

### Updating Translations
Edit JSON files in `messages/`:
- `fr.json` - French
- `en.json` - English
- `ar.json` - Arabic (use RTL-friendly copy)
- `es.json` - Spanish

### Customizing Colors
Edit `tailwind.config.ts` color tokens. Update CSS variables in `globals.css` if needed.

### Adding Animations
Use existing variants from `src/lib/motion/variants.ts` or create new ones. Wrap content in `RevealOnScroll` for scroll-triggered animations.

## Testing & Build

```bash
# Test production build locally
pnpm build && pnpm start

# Check for TypeScript errors
npx tsc --noEmit

# Check for linting issues
pnpm lint
```

## Deployment (Vercel)

The site is optimized for Vercel deployment:
- Automatic locale routing via middleware
- Image optimization with `next/image`
- Static generation where possible
- No environment variables required for basic setup

## Performance Targets
- LCP < 2.5s
- CLS < 0.1
- FID < 100ms
- All images WebP/AVIF with proper sizes
- Fonts preloaded and swapped

## Accessibility
- Semantic HTML5
- ARIA labels on interactive elements
- Focus-visible indicators (gold ring)
- Skip intro button
- Respects prefers-reduced-motion
- Keyboard navigation
- High contrast (WCAG AA+)

## Important Notes
- Door animation shows once per session (sessionStorage)
- Lenis smooth scroll auto-disabled if prefers-reduced-motion
- Arabic uses separate font stack (Noto Naskh Arabic, Cairo)
- All locale routes require `setRequestLocale(locale)` for static generation
- Images in `public/` should be WebP/AVIF, compressed < 300KB
