# 🌌 Premium 3D Developer Portfolio

An ultra-dark, futuristic 3D developer portfolio web app with cinematic animations, immersive interfaces, and premium design. Built with modern web technologies for an Awwwards-level experience.

## ✨ Features

### 🎨 Visual Design

- **Ultra Dark Theme**: Deep blacks and grays with neon accents
- **Cinematic Lighting**: Dynamic glow effects and layered shadows
- **Glassmorphism**: Modern frosted glass UI panels
- **Neon Aesthetics**: Cyan, pink, and purple gradient accents
- **3D Elements**: Interactive 3D scenes and geometric objects
- **Smooth Animations**: Premium transitions and motion effects

### 🎯 Core Sections

1. **Hero Section** - Cinematic landing with animated typography
2. **About Me** - Personal introduction with floating code snippets
3. **Tech Stack** - Interactive skill showcase with hover effects
4. **Projects** - Filtered project showcase with live previews
5. **Experience** - Timeline of professional journey
6. **Interactive Terminal** - Functional command-line interface
7. **Testimonials** - Client feedback carousel
8. **Contact** - Call-to-action with social links
9. **Footer** - Navigation and credits

### 🚀 Performance

- Optimized rendering for smooth 60 FPS
- Lazy loading for heavy components
- SEO optimized
- Mobile-responsive
- Production-ready code

### 🛠 Tech Stack

- **Framework**: Next.js 15 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animation**: Framer Motion + GSAP
- **3D Graphics**: Three.js + React Three Fiber
- **UI Components**: Lucide Icons + Radix UI

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Setup Steps

1. **Navigate to project directory**:

   ```bash
   cd Portofilio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

   Or with yarn:

   ```bash
   yarn install
   ```

3. **Run development server**:

   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:3000`

4. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

## 📂 Project Structure

```
Portofilio/
├── app/                     # Main application files
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/             # React components
│   ├── 3d/                 # 3D scenes (Three.js)
│   └── sections/           # Page sections
├── lib/                    # Utility functions
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript type definitions
├── public/                 # Static assets
├── portfolio.config.ts     # Portfolio content configuration
├── package.json            # Dependencies
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Customization

### Update Portfolio Content

Edit `portfolio.config.ts` to customize:

- Personal information (name, title, bio)
- Skills and technologies
- Projects showcase
- Experience timeline
- Testimonials
- Contact information

### Modify Colors

Update CSS variables in `app/globals.css`:

```css
:root {
  --bg-primary: #0a0a0a;
  --accent-primary: #00d9ff;
  --accent-secondary: #ff006e;
  /* ... */
}
```

### Add New Sections

1. Create component in `components/sections/`
2. Import in main layout
3. Add smooth scroll animations
4. Ensure mobile responsiveness

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

- **GitHub Pages**: Use `next export` (static export)
- **Netlify**: Connect GitHub repo and auto-deploy
- **AWS/Azure**: Build and host the `out` directory

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## ⚡ Performance Tips

- Use image optimization
- Enable compression
- Minimize JavaScript bundles
- Use CDN for static assets
- Consider service workers for offline support

## 🎯 Best Practices

- Keep animations smooth and purposeful
- Ensure accessibility (alt text, keyboard navigation)
- Test on multiple devices
- Monitor Core Web Vitals
- Optimize images and fonts

## 📝 License

Open source - feel free to use and modify

## 🤝 Contributing

Contributions welcome! Feel free to submit issues and pull requests.

## 📞 Support

For issues and questions, check the GitHub repository.

---

**Built with ❤️ using modern web technologies**

### Key Technologies

- ⚛️ React 19 - UI Library
- 🎬 Framer Motion - Animations
- 🎨 Tailwind CSS - Styling
- 🌐 Three.js - 3D Graphics
- 📦 Next.js 15 - Framework

### Performance Metrics

- Fully optimized for Lighthouse
- 90+ performance score
- Smooth 60 FPS animations
- Mobile-first responsive design

Enjoy your premium 3D portfolio! 🚀
