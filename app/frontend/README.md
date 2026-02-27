# Hazina Holding Website

A production-ready, bilingual (French/English) corporate website for Hazina Holding, a Pan-African private investment platform.

## Features

- **Bilingual Support**: Full French and English content with language toggle
- **Luxury Design**: Burgundy and gold color scheme with African geometric patterns
- **Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Meta tags, OpenGraph, sitemap, and robots.txt
- **Compliance-Focused**: Multi-step partner application form with KYC/AML confirmations
- **Performance**: Optimized images via CDN, fast loading times

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Routing**: React Router v6
- **Forms**: React Hook Form with validation
- **Icons**: Lucide React

## Brand Colors

- Burgundy: `#3A0D1B` (Primary)
- Dark Burgundy: `#5A0F20` (Secondary)
- Gold: `#CFA144` (Accent)
- Ivory: `#F1E9DC` (Background)
- Charcoal: `#111111` (Text)

## Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Header.tsx     # Navigation with language toggle
│   ├── Footer.tsx     # Footer with links and contact info
│   └── LanguageToggle.tsx
├── contexts/          # React contexts
│   └── LanguageContext.tsx
├── lib/               # Utilities
│   └── i18n.ts       # Translation system
├── pages/             # Page components
│   ├── Index.tsx     # Home page
│   ├── About.tsx     # About page
│   ├── WhatWeDo.tsx  # Services page
│   ├── Governance.tsx
│   ├── Operations.tsx
│   ├── Partners.tsx
│   ├── BecomePartner.tsx  # Partner application form
│   ├── Insights.tsx  # Blog index
│   ├── InsightPost.tsx    # Blog post template
│   ├── Contact.tsx
│   ├── Privacy.tsx
│   ├── Terms.tsx
│   └── Disclaimer.tsx
└── App.tsx           # Main app component with routing
```

## Pages

1. **Home** - Hero, mission, 3 pillars, why Hazina, partnerships, compliance
2. **About** - Story, values, team, advisory board
3. **What We Do** - Services and 8-step process
4. **Governance** - Structure, principles, reporting, code of conduct
5. **Operations** - Mining, real assets, risk management, safety
6. **Partners** - Partner types and benefits
7. **Become a Partner** - Multi-step application form with compliance
8. **Insights** - Blog with subscription form
9. **Contact** - Contact form and office information
10. **Legal Pages** - Privacy Policy, Terms, Disclaimer

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview

# Lint code
pnpm run lint
```

## Deployment to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

### Vercel Configuration

The project includes a `vercel.json` for optimal configuration:

```json
{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## Environment Variables

No environment variables are required for the basic website functionality.

## Key Features

### Language Toggle
- Persistent language selection throughout the site
- Seamless switching between French and English
- All content fully translated

### Partner Application Form
- Multi-step form with validation
- Compliance confirmations (anti-corruption, KYC/AML)
- File upload for company profile
- GDPR-compliant privacy notice

### Compliance & Legal
- Clear disclaimer: no public offering or solicitation
- Emphasis on partnerships, not fundraising
- KYC/AML cooperation requirements
- Comprehensive legal pages

### Design System
- Consistent use of brand colors
- African geometric pattern backgrounds
- Luxury serif headings + clean sans-serif body
- Generous whitespace and strong hierarchy

## Content Management

All bilingual content is centralized in:
- `src/lib/i18n.ts` - Navigation and common UI text
- Individual page components - Page-specific content

To update content, edit the `content` object in each page component.

## SEO

- Meta tags in `index.html`
- OpenGraph tags for social sharing
- Sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Hazina Holding. All rights reserved.

## Contact

For questions or support, contact: contact@hazinaholding.com