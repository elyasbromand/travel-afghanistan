# 🚀 MASTER PROMPT — Migrate Afghan Travel to Next.js
## For: Cursor AI / Claude Code / IDE Agent

---

## 🎯 YOUR MISSION

Migrate the existing `afghan-travel` static HTML/CSS/JS website into the `my-app` Next.js project.
The source and destination folders are siblings:

```
[parent folder]/
├── afghan-travel/       ← SOURCE (read-only reference)
│   ├── index.html
│   ├── guidebook.html
│   ├── contact.html
│   ├── css/
│   │   ├── style.css
│   │   ├── nav.css
│   │   └── animations.css
│   ├── js/
│   │   ├── main.js
│   │   └── menu.js
│   └── assets/
│       ├── video/
│       └── images/
└── my-app/              ← DESTINATION (your Next.js project)
```

**Do NOT modify anything in `afghan-travel/`. Only write inside `my-app/`.**

---

## 📋 RULES & CONSTRAINTS

1. Use **Next.js App Router** (`app/` directory, not `pages/`)
2. Use **CSS Modules** for all styles — one `.module.css` per component
3. All Google Fonts loaded via `next/font/google` in `app/layout.jsx`
4. All images use `next/image` with `fill` or explicit `width`/`height`
5. All links use `next/link`
6. Mark every component that uses `useState`, `useEffect`, browser APIs, or event listeners with `'use client'` at the top
7. Server Components by default — only add `'use client'` where truly needed
8. Javascript throughout (`.jsx` / `.js`)
9. Copy `afghan-travel/assets/` into `my-app/public/assets/` — preserve the folder structure
10. Preserve **every visual detail, animation, color, font, spacing, and interaction** exactly as in the original

---

## 🗂️ TARGET FILE STRUCTURE

Build this exact structure inside `my-app/`:

```
my-app/
├── app/
│   ├── layout.jsx              ← Root layout: fonts, metadata, global CSS
│   ├── globals.css             ← CSS variables + base reset
│   ├── page.jsx                ← Home page (index.html)
│   ├── guidebook/
│   │   └── page.jsx            ← Guidebook product page
│   └── contact/
│       └── page.jsx            ← Contact page
│
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx          ← 'use client' — scroll + hamburger logic
│   │   └── Navbar.module.css
│   ├── MobileMenu/
│   │   ├── MobileMenu.jsx      ← 'use client'
│   │   └── MobileMenu.module.css
│   ├── Footer/
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   ├── Hero/
│   │   ├── Hero.jsx            ← 'use client' — video element
│   │   └── Hero.module.css
│   ├── StorySection/
│   │   ├── StorySection.jsx
│   │   └── StorySection.module.css
│   ├── QuoteSection/
│   │   ├── QuoteSection.jsx
│   │   └── QuoteSection.module.css
│   ├── ExploreSection/
│   │   ├── ExploreSection.jsx  ← 'use client' — drag scroll
│   │   └── ExploreSection.module.css
│   ├── TripCard/
│   │   ├── TripCard.jsx
│   │   └── TripCard.module.css
│   ├── GuidebookTeaser/
│   │   ├── GuidebookTeaser.jsx
│   │   └── GuidebookTeaser.module.css
│   ├── CtaBanner/
│   │   ├── CtaBanner.jsx
│   │   └── CtaBanner.module.css
│   ├── ScrollReveal/
│   │   ├── ScrollReveal.jsx    ← 'use client' — IntersectionObserver wrapper
│   │   └── ScrollReveal.module.css
│   ├── ProductGallery/
│   │   ├── ProductGallery.jsx  ← 'use client' — thumbnail switching
│   │   └── ProductGallery.module.css
│   ├── Accordion/
│   │   ├── Accordion.jsx       ← 'use client'
│   │   └── Accordion.module.css
│   └── ContactForm/
│       ├── ContactForm.jsx     ← 'use client'
│       └── ContactForm.module.css
│
└── public/
    └── assets/
        ├── video/
        │   └── hero-video.mp4  ← (placeholder — user adds)
        └── images/             ← (placeholder — user adds)
```

---

## ⚙️ STEP 1 — Root Layout (`app/layout.jsx`)

```jsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Afghan Travel — Discover Afghanistan',
  description: 'Expert-guided journeys through the heart of Central Asia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
```

---

## ⚙️ STEP 2 — Global CSS (`app/globals.css`)

Copy ALL CSS custom properties and base reset from `afghan-travel/css/style.css`. This file should contain:

```css
:root {
  --color-bg:       #0a0a0a;
  --color-surface:  #111111;
  --color-surface2: #161616;
  --color-text:     #f5f0eb;
  --color-muted:    #8a8a8a;
  --color-accent:   #c8a97e;
  --color-accent2:  #e8d5b7;
  --color-white:    #ffffff;
  --color-overlay:  rgba(0,0,0,0.48);
  --font-serif:     var(--font-serif);   /* injected by next/font */
  --font-sans:      var(--font-sans);    /* injected by next/font */
  --max-w: 1380px;
  --pad-x: clamp(20px, 5vw, 80px);
  --section-pad: clamp(80px, 10vw, 160px);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans), sans-serif;
  font-weight: 300;
  font-size: 16px;
  line-height: 1.7;
  overflow-x: hidden;
}
img { display: block; }
a { color: inherit; text-decoration: none; }
```

Also include the **animation keyframes** from `animations.css` — `heroFadeUp`, `scrollPulse`, `menuSlideUp` — as global keyframes since they're used via CSS Modules `animation` properties.

---

## ⚙️ STEP 3 — Navbar Component

**`components/Navbar/Navbar.jsx`** — `'use client'`

Logic to implement (from `afghan-travel/js/main.js` and `nav.css`):
- `useEffect` → attach `scroll` listener → add/remove `.scrolled` class (or state) when `window.scrollY > 80`
- Import `MobileMenu` component and manage `isOpen` state
- Pass `isOpen` and `setIsOpen` as props to `MobileMenu`
- Use `next/link` for all nav links

**Nav links:**
```
Home        → /
Our Story   → /#story
The Guidebook → /guidebook
Instagram   → /#explore
Contact     → /contact
```

**Styles** (`Navbar.module.css`): Port ALL styles from `afghan-travel/css/nav.css` for:
- `.navbar` (fixed, transparent → scrolled state)
- `.navLogo` + logo link
- `.navLinks` (centered absolute, uppercase, 11px, letter-spacing, gold underline slide-in `::after`)
- `.navRight` (WhatsApp)
- `.hamburger` (3 lines → X animation using `.open` class)

---

## ⚙️ STEP 4 — MobileMenu Component

**`components/MobileMenu/MobileMenu.jsx`** — `'use client'`

Props:
```jsx
interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}
```

Logic:
- When `isOpen === true` → lock `document.body.style.overflow = 'hidden'`
- When closed → restore overflow
- Close on ESC keydown
- Staggered link animation — each `<li>` has `animationDelay` inline style

**Styles**: Port from `nav.css` — `.mobileMenu`, `.open`, `.mobileClose`, staggered `menuSlideUp` animation per list item, `.mobileMenuFooter`

---

## ⚙️ STEP 5 — ScrollReveal Wrapper

**`components/ScrollReveal/ScrollReveal.jsx`** — `'use client'`

```jsx
'use client'
import { useEffect, useRef } from 'react'
import styles from './ScrollReveal.module.css'

type Direction = 'up' | 'left' | 'right' | 'default'

interface Props {
  children: React.ReactNode
  direction?: Direction
  delay?: number
  className?: string
}

export default function ScrollReveal({ children, direction = 'default', delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add(styles.visible); observer.unobserve(el) } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const dirClass = {
    default: styles.revealDefault,
    left: styles.revealLeft,
    right: styles.revealRight,
    up: styles.revealUp,
  }[direction]

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${dirClass} ${className ?? ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
```

**CSS Module**: Translate the `.reveal`, `.reveal-left`, `.reveal-right`, `.reveal-up`, and `.visible` classes exactly from `animations.css`.

---

## ⚙️ STEP 6 — Hero Component

**`components/Hero/Hero.jsx`** — `'use client'`

- Uses `<video autoPlay muted loop playsInline>` with `src="/assets/video/hero-video.mp4"`
- Fallback gradient div shown behind video
- Scroll indicator animation
- Hero label, title, subtitle, CTA button — all content from `index.html` hero section

**Styles**: Port all `.hero*` rules from `style.css`.

---

## ⚙️ STEP 7 — ExploreSection (Instagram Cards)

**`components/ExploreSection/ExploreSection.jsx`** — `'use client'`

Drag-to-scroll logic (from `main.js`):
```jsx
const trackRef = useRef<HTMLDivElement>(null)
// mousedown, mousemove, mouseup, mouseleave handlers
// isDown state, startX, scrollLeft ref values
```

Cards data — define as a typed array in the component or a separate `data/trips.js` file:
```ts
export const trips = [
  { id: 1, title: 'Kabul Old City',      sub: 'Ancient Streets & Living History',     instagramUrl: '#', imageSrc: '/assets/images/kabul.jpg' },
  { id: 2, title: 'Band-e-Amir Lakes',   sub: "Afghanistan's Hidden Jewels",           instagramUrl: '#', imageSrc: '/assets/images/bandamir.jpg' },
  { id: 3, title: 'Panjshir Valley',     sub: 'The Emerald Valley of the North',       instagramUrl: '#', imageSrc: '/assets/images/panjshir.jpg' },
  { id: 4, title: 'Bamyan',              sub: 'The Giant Buddhas & Highlands',         instagramUrl: '#', imageSrc: '/assets/images/bamyan.jpg' },
  { id: 5, title: 'Herat Ancient Bazaar',sub: 'Silk Road Spice & Craft',               instagramUrl: '#', imageSrc: '/assets/images/herat.jpg' },
  { id: 6, title: 'Wakhan Corridor',     sub: 'Where the Roof of the World Begins',   instagramUrl: '#', imageSrc: '/assets/images/wakhan.jpg' },
]
```

Render a `TripCard` for each item.

---

## ⚙️ STEP 8 — TripCard Component

**`components/TripCard/TripCard.jsx`**

Props:
```jsx
interface TripCardProps {
  title: string
  sub: string
  instagramUrl: string
  imageSrc: string
  delay?: number
}
```

- Use `next/image` with `fill` inside a positioned wrapper div
- Show placeholder div (styled with background color + centered text) when `imageSrc` is a placeholder path
- Arrow SVG overlay on hover (CSS transition)

---

## ⚙️ STEP 9 — ProductGallery Component

**`components/ProductGallery/ProductGallery.jsx`** — `'use client'`

```jsx
const [activeIndex, setActiveIndex] = useState(0)
const images = [
  { label: 'Book Cover',       src: '/assets/images/book-cover.jpg' },
  { label: 'Interior Pages',   src: '/assets/images/book-interior.jpg' },
  { label: 'Welcome Card',     src: '/assets/images/welcome-card.jpg' },
  { label: 'Airport Handover', src: '/assets/images/airport.jpg' },
]
```

- Main large image area shows `images[activeIndex]`
- Thumbnails grid — clicking sets `activeIndex`
- Active thumbnail has gold border

---

## ⚙️ STEP 10 — Accordion Component

**`components/Accordion/Accordion.jsx`** — `'use client'`

```jsx
const chapters = [
  { title: 'Chapter 1 — Before You Go',          body: '...' },
  { title: 'Chapter 2 — Kabul & Surrounds',      body: '...' },
  { title: 'Chapter 3 — Northern Wonders',        body: '...' },
  { title: 'Chapter 4 — Western Afghanistan',     body: '...' },
  { title: 'Appendix — Safety & Etiquette Guide', body: '...' },
]
const [openIndex, setOpenIndex] = useState<number | null>(null)
```

- Toggle open/close — only one open at a time
- Animated max-height expand via CSS transition
- Chevron SVG rotates 180° when open

---

## ⚙️ STEP 11 — ContactForm Component

**`components/ContactForm/ContactForm.jsx`** — `'use client'`

```jsx
const [submitted, setSubmitted] = useState(false)
const [form, setForm] = useState({ name: '', email: '', country: '', message: '' })
```

- Controlled inputs
- Validation: name, email, message required
- On submit: show success state (SVG checkmark + confirmation message)
- No actual backend needed — success state is UI only

---

## ⚙️ STEP 12 — Page Files

### `app/page.jsx` (Home)
```jsx
import Hero from '@/components/Hero/Hero'
import StorySection from '@/components/StorySection/StorySection'
import QuoteSection from '@/components/QuoteSection/QuoteSection'
import ExploreSection from '@/components/ExploreSection/ExploreSection'
import GuidebookTeaser from '@/components/GuidebookTeaser/GuidebookTeaser'
import CtaBanner from '@/components/CtaBanner/CtaBanner'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StorySection />
      <QuoteSection />
      <ExploreSection />
      <GuidebookTeaser />
      <CtaBanner
        headline="So Ready to Start?"
        subtext="Let's plan your Afghanistan journey together."
        ctaLabel="Contact Us"
        ctaHref="/contact"
      />
    </main>
  )
}
```

### `app/guidebook/page.jsx`
```jsx
import PageHero from '@/components/PageHero/PageHero'
import ProductGallery from '@/components/ProductGallery/ProductGallery'
import Accordion from '@/components/Accordion/Accordion'
import Testimonials from '@/components/Testimonials/Testimonials'
import CtaBanner from '@/components/CtaBanner/CtaBanner'

export const metadata = { title: 'The Guidebook — Afghan Travel' }

export default function GuidebookPage() { ... }
```

### `app/contact/page.jsx`
```jsx
import ContactForm from '@/components/ContactForm/ContactForm'

export const metadata = { title: 'Contact — Afghan Travel' }

export default function ContactPage() { ... }
```

---

## ⚙️ STEP 13 — Assets Migration

Run this command (or do it manually):
```bash
cp -r ../afghan-travel/assets/* ./public/assets/
```

This copies video and image placeholder folders into Next.js `public/` so they are served at `/assets/...`.

---

## 🎨 CSS MODULES TRANSLATION RULES

When porting CSS from the static files into `.module.css` files:

| Original CSS class | Module CSS | Usage in JSX |
|---|---|---|
| `.navbar` | `.navbar` | `className={styles.navbar}` |
| `.navbar.scrolled` | `.scrolled` (combined in JS) | `className={isScrolled ? \`${styles.navbar} ${styles.scrolled}\` : styles.navbar}` |
| `.btn.btn-gold` | Use separate classes + combine | `className={`${styles.btn} ${styles.btnGold}`}` |
| `::after` pseudo | Works normally in CSS Modules | `.navLink::after { ... }` |
| `:hover` | Works normally | `.card:hover .overlay { ... }` |
| CSS variables | Keep in `globals.css` | `var(--color-accent)` works everywhere |
| `@keyframes` | Define in same module file | Local keyframes work in modules |
| `clamp()` | Works as-is | No change needed |

---

## ✅ FINAL CHECKLIST FOR THE AGENT

Before finishing, verify:

- [ ] `npm run dev` starts without errors
- [ ] Home page (`/`) renders all 7 sections visually identical to `index.html`
- [ ] Guidebook page (`/guidebook`) renders product details, accordion, testimonials
- [ ] Contact page (`/contact`) renders split layout with working form + success state
- [ ] Navbar is fixed, transparent → dark on scroll
- [ ] Nav links have gold underline hover animation
- [ ] Hamburger menu opens full-screen overlay with staggered link animation
- [ ] Hamburger icon animates to X when menu is open
- [ ] All scroll-reveal animations fire correctly on scroll
- [ ] Hero video element is present (gracefully shows fallback gradient if no video file)
- [ ] Horizontal drag-to-scroll works on cards section
- [ ] All `next/link` used (no `<a href>` for internal links)
- [ ] All `next/image` used (no raw `<img>` for actual images)
- [ ] Mobile layout is responsive and hamburger menu works on small screens

---

## 📌 PLACEHOLDERS TO LEAVE FOR THE USER

Leave these as clearly labeled placeholder values — do NOT hardcode dummy data as if it's real:

```jsx
// PLACEHOLDERS — user updates these:
const GUIDE_NAME = 'Ahmad Karimi'               // ← Replace with real name
const WHATSAPP_NUMBER = '+93 700 000 000'       // ← Replace with real number
const INSTAGRAM_HANDLE = '@travelafghanistan'   // ← Replace with real handle
const INSTAGRAM_URL = 'https://instagram.com/travelafghanistan'
const EMAIL = 'hello@afghantravel.com'          // ← Replace with real email
const GUIDEBOOK_PRICE = '$49'                   // ← Replace with real price

// Images: place real photos in public/assets/images/
// Video:  place hero video at public/assets/video/hero-video.mp4
```

Ideally put these in a single file: `lib/config.js` so the user can update everything in one place.

---

## 🚦 EXECUTION ORDER FOR THE AGENT

1. Read all files in `../afghan-travel/` first to understand the source
2. Create `my-app/lib/config.js` with all placeholder values
3. Create `my-app/app/globals.css`
4. Create `my-app/app/layout.jsx`
5. Build shared components first: `ScrollReveal`, `Navbar`, `MobileMenu`, `Footer`
6. Build page-specific components: `Hero`, `StorySection`, `QuoteSection`, `ExploreSection`, `TripCard`, `GuidebookTeaser`, `CtaBanner`
7. Build guidebook components: `ProductGallery`, `Accordion`, `Testimonials`
8. Build contact components: `ContactForm`
9. Build page files: `app/page.jsx`, `app/guidebook/page.jsx`, `app/contact/page.jsx`
10. Copy assets: `cp -r ../afghan-travel/assets ./public/`
11. Run `npm run dev` and fix any errors

---

*Migration Master Prompt — Afghan Travel → Next.js App Router v1.0*
