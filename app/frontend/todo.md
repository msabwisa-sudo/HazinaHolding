# Hazina Holding Website - Development Plan

## Design Guidelines

### Design References (Primary Inspiration)
- **Luxury Corporate**: BlackRock, Goldman Sachs - professional, trust-building
- **African Elegance**: Subtle geometric patterns, no clichés
- **Style**: Modern Luxury + Minimal Corporate + Pan-African Sophistication

### Color Palette
- Primary: #3A0D1B (Hazina Burgundy - backgrounds, headers)
- Secondary: #5A0F20 (Deep Burgundy - accents, hover states)
- Accent: #CFA144 (Hazina Gold - CTAs, highlights)
- Background: #F1E9DC (Ivory - light sections)
- Text: #111111 (Charcoal - primary text), #FFFFFF (White - on dark)

### Typography
- **Headings**: Playfair Display (serif) - font-weight 700 (48px H1, 36px H2, 28px H3)
- **Subheadings**: Playfair Display - font-weight 600 (24px H4, 20px H5)
- **Body**: Inter (sans-serif) - font-weight 400 (16px normal, 14px small)
- **Navigation**: Inter - font-weight 600 (16px)
- **Buttons**: Inter - font-weight 600 (16px)

### Key Component Styles
- **Buttons Primary**: Gold background (#CFA144), charcoal text, 8px rounded, hover: darken 10%
- **Buttons Secondary**: Transparent with gold border, gold text, hover: gold background
- **Cards**: Ivory background (#F1E9DC), 1px border (#CFA144), 12px rounded, subtle shadow
- **Forms**: White inputs with burgundy focus border, 8px rounded
- **African Pattern**: Subtle tone-on-tone geometric pattern (Kuba-inspired) in headers/footers

### Layout & Spacing
- Hero section: Full viewport height, centered content
- Section padding: 80px vertical desktop, 48px mobile
- Container max-width: 1280px
- Grid gaps: 32px desktop, 24px tablet, 16px mobile
- Card hover: Lift 4px with shadow transition, 300ms ease

### Images to Generate
1. **hero-governance-structure.jpg** - Abstract visualization of corporate governance structure, geometric shapes, burgundy and gold tones (Style: minimalist, professional)
2. **african-pattern-texture.jpg** - Subtle Kuba/Kente-inspired geometric textile pattern, tone-on-tone burgundy (Style: photorealistic, elegant)
3. **mining-operations-abstract.jpg** - Abstract representation of mining operations, professional, no specific locations (Style: photorealistic, corporate)
4. **partnership-handshake-abstract.jpg** - Abstract business partnership concept, gold and burgundy accents (Style: minimalist, professional)
5. **transparency-light-geometric.jpg** - Light rays through geometric shapes representing transparency, ivory and gold (Style: minimalist, elegant)
6. **logo-icon-placeholder.svg** - Hazina diamond geometric icon mark (Style: vector, minimal)

---

## Development Tasks

### Phase 1: Foundation
1. **Setup & Configuration** - Configure Next.js, TypeScript, Tailwind with custom colors
2. **Copy Logo Assets** - Move uploaded logo files to public/assets/
3. **Generate Images** - Create all 6 images using ImageCreator.generate_images
4. **Brand Tokens** - Create lib/brand.ts with colors, typography, spacing
5. **i18n Setup** - Create bilingual content structure (FR/EN)

### Phase 2: Core Components
6. **Layout Components** - Header with language toggle, Footer with legal links
7. **UI Components** - Hero sections, Cards, Buttons, Forms
8. **Pattern Background** - African geometric pattern component

### Phase 3: Pages (Bilingual FR/EN)
9. **Home** - Hero, mission, 3 pillars, why Hazina, partnerships, compliance, testimonials, insights
10. **About** - Story, values, team (8 roles), advisory board
11. **What We Do** - Services, process steps
12. **Governance** - Flow diagram, principles, code of conduct
13. **Operations** - Mining, real assets, risk, safety
14. **Partners** - Types, benefits
15. **Become a Partner** - Multi-step form with compliance
16. **Insights** - Blog index, categories, single post template
17. **Contact** - Form, locations, schedule call
18. **Legal** - Privacy, Terms, Disclaimer (FR/EN)

### Phase 4: Content & SEO
19. **Bilingual Content** - Create content/locales/fr.json and en.json
20. **Blog Posts** - 5 sample articles (Markdown)
21. **SEO** - Meta tags, OpenGraph, sitemap, robots.txt

### Phase 5: Final
22. **Testing** - Responsive, forms, navigation, language toggle
23. **Deployment** - Vercel config, README with instructions