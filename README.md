# 💀 Bottleneck God

AI-powered PC bottleneck calculator that roasts your build before you wreck your wallet.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Features

- **AI Roasting**: Get brutally honest feedback on your PC build
- **19 CPUs + 19 GPUs**: Comprehensive hardware database
- **Bottleneck Analysis**: Smart algorithm with "Potato God" prevention
- **Cyberpunk UI**: Dark mode with terminal aesthetics
- **Affiliate Integration**: Dynamic Amazon affiliate links

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## 🔧 Configuration

### Affiliate Links

Update your Amazon Associates affiliate tag in `lib/bottleneckLogic.ts`:

```typescript
export function getAffiliateLink(hardwareName: string): string {
  const affiliateTag = "your-tag-20"; // ← Replace with your tag
  // ...
}
```

## 🎨 UI Design

- **Color Scheme**: Cyberpunk dark (#0a0a0a background, neon accents)
- **Fonts**: JetBrains Mono (terminal), Space Grotesk (headers)
- **Effects**: Scanline overlay, glow effects, glitch animations

## 📊 Bottleneck Logic

- **TRASH (>30%)**: Critical bottleneck, upgrade needed
- **ACCEPTABLE (10-30%)**: Minor bottleneck, passable
- **GODLIKE (<10%)**: Perfect balance
- **TRASH BUT BALANCED**: Low-end parts, perfectly balanced trash

## 🌍 Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

Deploy to Vercel, Netlify, or any Next.js-compatible platform.

## 📝 License

MIT - Feel free to use and modify!

---

Made with 💀 by Bottleneck God
