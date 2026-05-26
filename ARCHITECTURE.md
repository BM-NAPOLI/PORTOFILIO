"""
PREMIUM 3D PORTFOLIO ARCHITECTURE
================================

# Application Flow:

┌─────────────────────────────────────────────────────────────┐
│ Browser │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Loading Screen (2.5s) with animated spinner │ │
│ │ - Neon gradient border │ │
│ │ - Pulsing center glow │ │
│ │ - Smooth fade-out transition │ │
│ └──────────────────────────────────────────────────────┘ │
│ ↓ │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Main Layout │ │
│ │ ┌────────────────────────────────────────────────┐ │ │
│ │ │ Navigation Bar (Sticky) │ │ │
│ │ │ - Logo │ │ │
│ │ │ - Menu Links │ │ │
│ │ │ - Mobile Hamburger │ │ │
│ │ └────────────────────────────────────────────────┘ │ │
│ │ │ │
│ │ ┌────────────────────────────────────────────────┐ │ │
│ │ │ Mouse Glow Tracker (Fixed) │ │ │
│ │ │ - Cyan radial gradient following cursor │ │ │
│ │ │ - Blend mode for light effect │ │ │
│ │ └────────────────────────────────────────────────┘ │ │
│ │ │ │
│ │ ┌────────────────────────────────────────────────┐ │ │
│ │ │ Sections (Scrollable) │ │ │
│ │ │ │ │ │
│ │ │ 1. HERO │ │ │
│ │ │ - Full-screen landing │ │ │
│ │ │ - Animated title & subtitle │ │ │
│ │ │ - Floating code snippets │ │ │
│ │ │ - CTA buttons │ │ │
│ │ │ │ │ │
│ │ │ 2. ABOUT │ │ │
│ │ │ - Bio text │ │ │
│ │ │ - Stats (projects, clients, years) │ │ │
│ │ │ - Code preview box │ │ │
│ │ │ │ │ │
│ │ │ 3. TECH STACK │ │ │
│ │ │ - Skill cards (Frontend, Backend, Tools) │ │ │
│ │ │ - Hover animations │ │ │
│ │ │ │ │ │
│ │ │ 4. PROJECTS │ │ │
│ │ │ - Filter buttons │ │ │
│ │ │ - Project cards with images │ │ │
│ │ │ - Tags, live link, GitHub link │ │ │
│ │ │ │ │ │
│ │ │ 5. EXPERIENCE │ │ │
│ │ │ - Timeline with animated connectors │ │ │
│ │ │ - Job cards │ │ │
│ │ │ │ │ │
│ │ │ 6. INTERACTIVE TERMINAL │ │ │
│ │ │ - Command input │ │ │
│ │ │ - Output display │ │ │
│ │ │ - Quick command buttons │ │ │
│ │ │ │ │ │
│ │ │ 7. TESTIMONIALS │ │ │
│ │ │ - Client quote cards │ │ │
│ │ │ - Avatar images │ │ │
│ │ │ │ │ │
│ │ │ 8. CONTACT │ │ │
│ │ │ - Email showcase │ │ │
│ │ │ - CTA buttons │ │ │
│ │ │ - Social links │ │ │
│ │ │ │ │ │
│ │ │ 9. FOOTER │ │ │
│ │ │ - Navigation │ │ │
│ │ │ - Credits │ │ │
│ │ │ │ │ │
│ │ └────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

# Component Hierarchy:

App (Home)
├── LoadingScreen
│ └── Animated Spinner
├── Navigation
│ ├── Logo
│ ├── Desktop Menu
│ └── Mobile Menu
├── MouseGlow (Fixed)
├── Hero
│ ├── Background Elements
│ ├── Floating Code Cards
│ ├── Title Animation
│ ├── Subtitle
│ ├── CTA Buttons
│ └── Scroll Indicator
├── About
│ ├── Section Title
│ ├── Left: Text Content
│ ├── Right: Code Preview
│ └── Stats Cards
├── TechStack
│ ├── Section Title
│ ├── Skill Cards (Grid)
│ └── Specializations Note
├── Projects
│ ├── Section Title
│ ├── Filter Buttons
│ └── Project Cards (Grid, Filtered)
│ └── Each Card:
│ ├── Image
│ ├── Title
│ ├── Description
│ ├── Tags
│ └── Links (Live, GitHub)
├── Experience
│ ├── Section Title
│ └── Experience Items (Timeline)
│ └── Each Item:
│ ├── Timeline Dot
│ ├── Timeline Line
│ ├── Job Title
│ ├── Company
│ ├── Period
│ ├── Description
│ └── Tech Tags
├── Terminal
│ ├── Section Title
│ ├── Terminal Container
│ │ ├── Header (with dots)
│ │ ├── Output Display
│ │ └── Input Line
│ └── Quick Command Buttons
├── Testimonials
│ ├── Section Title
│ └── Testimonial Cards (Grid)
│ └── Each Card:
│ ├── Quote Mark
│ ├── Text
│ ├── Avatar
│ ├── Name
│ └── Role
├── Contact
│ ├── Section Title
│ ├── Contact Card
│ │ ├── Email
│ │ └── CTA Buttons
│ └── Social Links
└── Footer
├── Brand Section
├── Quick Links
├── Social Links
├── Divider
└── Bottom Info

# Animation Strategy:

1. ENTRANCE ANIMATIONS (Framer Motion)
   - Initial: opacity 0, y +20
   - Animate: opacity 1, y 0
   - Transition: delay-based stagger
   - Trigger: whileInView (once)

2. HOVER EFFECTS
   - Scale: 1 → 1.05
   - Shadow: Add glow
   - Color: Gradient shifts
   - Transition: 0.3s

3. SCROLL ANIMATIONS
   - Parallax on background elements
   - Fade-in on section entry
   - Counter animations on scroll

4. BACKGROUND EFFECTS
   - Rotating borders
   - Floating elements
   - Pulsing glows
   - Grid backgrounds

5. INTERACTIVE ANIMATIONS
   - Button press feedback
   - Terminal text appearance
   - Filter transitions
   - Modal animations

# Styling Approach:

Colors:

- Primary BG: #0a0a0a (black)
- Secondary BG: #1a1a2e (dark blue)
- Tertiary BG: #16213e (darker blue)
- Accent Cyan: #00d9ff
- Accent Pink: #ff006e
- Accent Purple: #8338ec
- Text Primary: #ffffff
- Text Secondary: #a0a0a0

Effects:

- Glassmorphism: backdrop-blur + semi-transparent
- Neon Border: glowing border with box-shadow
- Neon Glow: text-shadow or box-shadow
- Gradient Text: background-clip + text-fill

Responsive Breakpoints:

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

# Performance Optimizations:

✅ Code Splitting

- Each section is a separate component
- Lazy loaded on scroll (whileInView)

✅ Image Optimization

- External images via URLs
- CSS background gradients
- SVG icons (Lucide)

✅ Animation Performance

- GPU-accelerated (transform, opacity)
- useCallback for event handlers
- Debounced scroll events

✅ Rendering

- Client-side for interactions
- Memoization where needed
- Conditional rendering

✅ Bundle Size

- Tree-shaking
- CSS purging (Tailwind)
- Minification (SWC)

# File Organization:

.
├── Configuration Files
│ ├── package.json (dependencies)
│ ├── next.config.js (Next.js settings)
│ ├── tsconfig.json (TypeScript)
│ ├── tailwind.config.js (Tailwind)
│ └── postcss.config.js (PostCSS)
│
├── Data Files
│ └── portfolio.config.ts (all content data)
│
├── Layout & Styling
│ ├── layout.tsx (root HTML)
│ ├── page.tsx (main page)
│ └── globals.css (global styles)
│
├── Components
│ ├── LoadingScreen.tsx
│ ├── Navigation.tsx
│ ├── MouseGlow.tsx
│ ├── Hero.tsx
│ ├── About.tsx
│ ├── TechStack.tsx
│ ├── Projects.tsx
│ ├── Experience.tsx
│ ├── Terminal.tsx
│ ├── Testimonials.tsx
│ ├── Contact.tsx
│ └── Footer.tsx
│
└── Documentation
├── README.md (full guide)
├── SETUP_INSTRUCTIONS.md (setup guide)
└── ARCHITECTURE.txt (this file)

# Deployment:

Vercel (Recommended):
npm install -g vercel
vercel

Netlify:

- Connect GitHub repo
- Auto-deploy on push

GitHub Pages:
npm run build

# Upload out/ folder

Self-Hosted:
npm run build
npm run start

# Host on any Node.js server

# SEO & Accessibility:

✅ SEO

- Meta tags in layout
- Semantic HTML
- Open Graph support
- Sitemap support

✅ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast
- Alt text on images

✅ Performance

- Lighthouse score: 90+
- Core Web Vitals optimized
- 60 FPS animations

# Browser Support:

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+

"""
