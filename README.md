# AMANAYA - Luxury Guesthouse Website

A premium Next.js website for AMANAYA, a luxury guesthouse in Marrakech. Features include multilingual support (FR/EN/AR/ES), RTL for Arabic, premium animations, and a sophisticated beige & terracotta design system.

## ✨ Features

- 🌍 **Multilingual (i18n)**: French, English, Arabic (RTL), Spanish
- 🎨 **Premium Design**: Beige & terracotta color palette with zellige patterns
- 🚪 **Moroccan Door Animation**: Stunning 3D door opening intro
- 🔄 **Smooth Scrolling**: Lenis smooth scroll implementation
- 📱 **Fully Responsive**: Mobile-first design approach
- ♿ **Accessible**: WCAG compliant with `prefers-reduced-motion` support
- ⚡ **Performance Optimized**: Next.js 15 with image optimization
- 🎭 **Premium Animations**: Framer Motion & GSAP parallax effects
- 🔤 **Custom Typography**: Playfair Display, Inter, Noto Naskh Arabic, Cairo
- 🎯 **SEO Ready**: Multi-locale metadata, hreflang tags, Open Graph

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20+
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The default locale is French (`/fr`).

### Available Scripts

```bash
# Development
pnpm dev          # Start dev server on localhost:3000

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run ESLint
```

## 🏗️ Project Structure

```
amanaya/
├── src/
│   ├── app/
│   │   ├── [locale]/          # Localized routes
│   │   │   ├── layout.tsx     # Root layout with fonts & RTL
│   │   │   ├── page.tsx       # Home page
│   │   │   ├── suites/        # Suites page
│   │   │   ├── experiences/   # Experiences page
│   │   │   ├── galerie/       # Gallery page
│   │   │   ├── services/      # Services page
│   │   │   └── contact/       # Contact page
│   │   └── globals.css        # Global styles with RTL support
│   ├── components/
│   │   ├── DoorIntro.tsx      # Moroccan door animation
│   │   ├── LenisProvider.tsx  # Smooth scroll provider
│   │   ├── Navbar.tsx         # Navigation with locale switcher
│   │   ├── Footer.tsx         # Footer with newsletter
│   │   ├── LocaleSwitcher.tsx # Language selector
│   │   ├── ParallaxImage.tsx  # Parallax image component
│   │   ├── SectionTitle.tsx   # Animated section titles
│   │   ├── RevealOnScroll.tsx # Scroll reveal wrapper
│   │   └── sections/          # Page sections
│   │       ├── HeroSection.tsx
│   │       ├── SuitesSection.tsx
│   │       └── ExperiencesSection.tsx
│   ├── lib/
│   │   ├── i18n/
│   │   │   ├── locales.ts     # Locale configuration
│   │   │   ├── isRTL.ts       # RTL detection
│   │   │   └── request.ts     # next-intl config
│   │   ├── motion/
│   │   │   └── variants.ts    # Framer Motion variants
│   │   └── utils/
│   │       └── format.ts      # Intl formatters
│   └── middleware.ts          # Locale detection middleware
├── messages/                  # i18n message files
│   ├── fr.json
│   ├── en.json
│   ├── ar.json
│   └── es.json
├── public/                    # Static assets
├── tailwind.config.ts         # Tailwind theme configuration
├── next.config.ts             # Next.js config with next-intl
└── package.json
```

## 🌍 Internationalization (i18n)

### Supported Locales

- **French** (`fr`) - Default
- **English** (`en`)
- **Arabic** (`ar`) - RTL support
- **Spanish** (`es`)

### Adding Translations

Edit the message files in `messages/`:

```json
// messages/fr.json
{
  "hero": {
    "title": "Un refuge de sérénité au cœur de Marrakech"
  }
}
```

### RTL Support

Arabic automatically uses RTL layout. The system:
- Applies `dir="rtl"` to `<html>` tag
- Uses Arabic-specific fonts (Noto Naskh Arabic, Cairo)
- Adjusts typography sizing for better Arabic readability
- Mirrors directional UI elements

### Using Translations in Components

```tsx
import { useTranslations } from 'next-intl';

export function MyComponent() {
  const t = useTranslations('hero');
  return <h1>{t('title')}</h1>;
}
```

## 🎨 Design System

### Color Palette (Beige & Terracotta)

```css
/* Primary Colors */
--beige-100: #F5EDE4      /* Light background */
--beige-200: #E8D5C4      /* Surfaces */
--terracotta-400: #D4876F /* Primary accent */
--terracotta-500: #B86F56 /* Hover/Active */
--gold-400: #C9A875       /* Luxury details */

/* Text */
--text-primary: #3D2F28   /* Headings & body */
--text-secondary: #6B5B52 /* Captions */
```

### Typography

**Serif (Headings)**
- Playfair Display (Latin)
- Noto Naskh Arabic (Arabic)

**Sans-Serif (Body)**
- Inter (Latin)
- Cairo (Arabic)

### Custom Utilities

```css
.section        /* Standard section padding */
.container      /* Responsive container */
.bg-zellige     /* Zellige pattern overlay */
.glass          /* Glass morphism effect */
.image-overlay  /* Image gradient overlay */
```

## 🎭 Animations

### Door Intro Animation

The Moroccan door opening animation:
- 3D CSS transforms with perspective
- Skippable with button
- Respects `prefers-reduced-motion`
- Cached in sessionStorage (shows once per session)

```tsx
<DoorIntro />
```

### Parallax Effects

```tsx
<ParallaxImage
  src="/image.jpg"
  alt="Description"
  parallaxSpeed={50}  // Adjust speed
/>
```

### Scroll Animations

```tsx
<RevealOnScroll delay={0.2}>
  <YourContent />
</RevealOnScroll>
```

### Motion Variants

Pre-built variants in `src/lib/motion/variants.ts`:
- `fadeIn`, `fadeInUp`, `fadeInDown`
- `scaleIn`
- `staggerContainer`, `staggerItem`
- `doorLeft`, `doorRight`
- `hoverLift`

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1023px
- **Desktop**: 1024px+

All components are mobile-first and fully responsive.

## ♿ Accessibility

- Semantic HTML5
- ARIA labels on interactive elements
- Focus-visible indicators
- Skip intro button
- Respects `prefers-reduced-motion`
- Keyboard navigation support
- High contrast ratios (WCAG AA+)

## 🚀 Deployment (Vercel)

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/amanaya)

### Manual Deploy

```bash
# Build the project
pnpm build

# Deploy to Vercel
vercel --prod
```

### Environment Variables

No environment variables required for basic deployment.

For production:
- Ensure domain is configured
- Add custom domain in Vercel settings
- Configure sitemap.xml and robots.txt

## 📦 Assets Requirements

### Images

Place assets in `public/`:

```
public/
├── hero-bg.jpg          # Hero background (1920x1080, < 500KB)
├── suite-1.jpg          # Suite images (1200x800, < 300KB)
├── suite-2.jpg
├── suite-3.jpg
├── og-image.jpg         # Open Graph (1200x630)
└── favicon.ico
```

**Image Guidelines:**
- Format: WebP/AVIF preferred, JPEG fallback
- Hero images: 1920x1080px
- Suite cards: 1200x800px
- Thumbnails: 600x400px
- Compress before upload (< 300KB per image)
- Use descriptive alt text in all locales

## 🔧 Customization

### Adding a New Locale

1. Add locale to `src/lib/i18n/locales.ts`:
```ts
export const locales = ["fr", "en", "ar", "es", "de"] as const;
```

2. Create `messages/de.json`

3. Update `localeNames` and `localeFlags`

4. Update middleware matchers in `src/middleware.ts`

### Adding a New Page

1. Create `src/app/[locale]/your-page/page.tsx`
2. Add translations to all message files
3. Add navigation link to `Navbar.tsx`
4. Add link to `Footer.tsx`

### Customizing Colors

Edit `tailwind.config.ts` color palette:

```ts
colors: {
  beige: { /* your values */ },
  terracotta: { /* your values */ },
}
```

## 🐛 Troubleshooting

### Animations not working
- Check browser supports CSS transforms
- Verify `prefers-reduced-motion` is not enabled
- Clear browser cache

### Locale not switching
- Clear cookies
- Check middleware configuration
- Verify locale exists in `locales` array

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
pnpm build
```

## 📚 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **React**: 19.1.0
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12, GSAP 3
- **i18n**: next-intl 4
- **Smooth Scroll**: Lenis 1.3
- **Fonts**: Google Fonts (next/font)
- **Language**: TypeScript 5

## 📄 License

© 2025 AMANAYA. All rights reserved.

## 🤝 Contributing

This is a private project for AMANAYA. For inquiries, contact: contact@amanaya.ma

---

Built with ❤️ for AMANAYA - L'art de l'hospitalité marocaine
