# Royal York Property Management Foundation Website

A premium foundation website built with Next.js 14, featuring a sophisticated design with a navy and gold color palette.

## About

The Royal York Property Management Foundation invests in youth entrepreneurship, education, and community development — creating pathways for ambitious young people to achieve their potential.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Fonts**: Cormorant Garamond (headlines), Source Sans 3 (body)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

The site runs at `http://localhost:3000` by default.

## Project Structure

```
nathan-levinson-foundation/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Homepage
│   └── sitemap.ts       # Dynamic sitemap generation
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About Nathan section
│   ├── Pillars.tsx      # Three pillars of impact
│   ├── Impact.tsx       # Impact statistics
│   ├── Programs.tsx     # Foundation programs
│   ├── CTA.tsx          # Call to action section
│   └── Footer.tsx       # Site footer
├── public/
│   ├── images/          # Static images
│   ├── robots.txt       # SEO robots file
│   └── site.webmanifest # PWA manifest
└── ...config files
```

## Design System

### Colors

- **Navy Dark**: #0f1923
- **Navy Medium**: #1a2a3a
- **Navy Light**: #243447
- **Gold**: #c9a227
- **Gold Light**: #d4b44a

### Typography

- **Headlines**: Cormorant Garamond (serif)
- **Body**: Source Sans 3 (sans-serif)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project to Vercel
3. Deploy automatically

### Static Export

```bash
npm run build
```

The static files will be in the `out/` directory.

## Contact

- Email: info@nathanlevinsonfoundation.com
- Location: Toronto, Ontario, Canada

## License

© 2024 Royal York Property Management Foundation. All rights reserved.
