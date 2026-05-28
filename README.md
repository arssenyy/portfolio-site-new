# Interactive Portfolio — Arseny

An experimental interactive portfolio. No scrolling. Three interactive objects. One composition.

## Setup

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

Deploy to Vercel:
- Push to GitHub → import repo in Vercel → zero-config deploy

---

## Customization

### Content → `lib/data.ts`

Every piece of content lives here:

```ts
// Edit your projects
export const projects = [
  {
    id: 1,
    title: 'Your Project',
    subtitle: 'Short tagline',
    tag: 'Web',          // badge label
    year: '2024',
    color1: '#4f46e5',   // gradient start (project mockup)
    color2: '#7c3aed',   // gradient end
    description: '...',  // hover tooltip (future use)
  },
  // ...
]

// Edit bio paragraphs
export const bio = [
  { text: "Hello, I'm You...", primary: true },   // primary = larger, white
  { text: "I worked on...", primary: false },      // secondary = muted
]

// Edit skills
export const skills = ['Figma', 'UX Research', ...]

// Edit social links
export const socials = [
  { label: 'in', href: 'https://linkedin.com/...', bg: '#0a66c2' },
  // ...
]
```

### Layout flex values → `components/Portfolio.tsx`

The `getFlex()` function drives all layout proportions. Adjust values to change how much each card takes up:

```ts
// Desktop default
leftCol:  1.35   // left column width share
rightCol: 1      // right (about) column width share
showreel: 1.6    // showreel height share within left col
works:    1      // works height share within left col

// Desktop with Works expanded
leftCol:  1.35
rightCol: 0.58   // about compresses
showreel: 0.36   // showreel squishes to give works room
works:    3.6    // works dominates

// Desktop with About expanded
leftCol:  0.72   // left compresses
rightCol: 2.1    // about expands wide
showreel: 1.6
works:    1
```

### Typography sizes → `getTextSize()` in `Portfolio.tsx`

Font sizes for the outlined display text per breakpoint:
```ts
// works text (left col)
mobile:  'clamp(70px, 22vw, 140px)'
tablet:  'clamp(70px, 18vw, 160px)'
desktop: 'clamp(80px, 18vw, 220px)'

// about text (right col)
mobile:  'clamp(70px, 22vw, 140px)'
tablet:  'clamp(60px, 13vw, 120px)'
desktop: 'clamp(70px, 12vw, 180px)'
```

### Project mockups

Replace `AppMockup` with real screenshots:
```tsx
// In WorksCard.tsx, swap <AppMockup> with:
<Image
  src={p.image}
  alt={p.title}
  width={800}
  height={450}
  style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }}
/>
```

### Video showreel

Replace the phone mockups in `ShowreelCard.tsx` with a real video:
```tsx
<video
  autoPlay muted loop playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="/showreel.mp4" type="video/mp4" />
</video>
```

### CV download

Place your PDF at `public/cv.pdf` — the download link in `AboutCard.tsx` already points there.

### Avatar

Replace the emoji in `AboutCard.tsx` with an `<Image>` component:
```tsx
<Image
  src="/avatar.jpg"
  alt="Arseny"
  width={62}
  height={62}
  style={{ borderRadius: '50%', objectFit: 'cover' }}
/>
```

---

## Animation tuning

The layout spring in `Portfolio.tsx`:

```ts
const LAYOUT_SPRING = {
  type: 'spring',
  stiffness: 280,  // higher = snappier
  damping: 34,     // higher = less bouncy
  mass: 1.0,       // higher = heavier feel
}
```

Content fade-in delay in each card:
```ts
transition={{ duration: 0.5, delay: 0.05 + i * 0.07 }}
// i * 0.07 = 70ms stagger between items
```

---

## Project Structure

```
portfolio-interactive/
├── app/
│   ├── globals.css           Design tokens, typography, animations
│   ├── layout.tsx            Root layout + metadata
│   └── page.tsx              Entry point
├── components/
│   ├── Portfolio.tsx         Main composition + layout state
│   ├── cards/
│   │   ├── ShowreelCard.tsx  Warm beige card + phone mockups
│   │   ├── WorksCard.tsx     Collapsed label → scrollable projects
│   │   └── AboutCard.tsx     Collapsed label → bio + socials
│   └── ui/
│       ├── BigText.tsx       Outlined display typography
│       ├── Phone.tsx         Phone frame mockup
│       └── AppMockup.tsx     Desktop app preview
├── lib/
│   ├── data.ts               All content (projects, bio, socials)
│   └── useBreakpoint.ts      Responsive breakpoint hook
├── public/                   Place cv.pdf, avatar.jpg, showreel.mp4 here
└── README.md
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14 | App Router + SSR |
| React | 18 | UI components |
| Framer Motion | 11 | Layout animations + transitions |
| Tailwind CSS | 3.4 | Utility classes + design tokens |
| TypeScript | 5 | Type safety |
| Unbounded | 900 | Display typography (Google Fonts) |
| Inter | 300–500 | Body text (Google Fonts) |
