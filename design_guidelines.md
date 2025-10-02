# RBS Systems - Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from leading tech companies (Vercel, Linear, Stripe) with emphasis on credibility, technical sophistication, and modern professionalism for B2B enterprise clients.

**Core Principles:**
- Establish immediate trust and technical credibility
- Sophisticated minimalism with purposeful color accents
- Strong typographic hierarchy
- Strategic use of data visualization and technical elements
- Clear service differentiation and value communication

---

## Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 10%
- Surface: 222 15% 15%
- Primary Brand: 217 91% 60% (sophisticated blue)
- Accent: 142 76% 45% (tech green for success states, CTAs)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%

**Light Mode:**
- Background: 0 0% 99%
- Surface: 0 0% 100%
- Primary Brand: 217 91% 50%
- Accent: 142 76% 40%
- Text Primary: 222 15% 15%
- Text Secondary: 222 10% 45%

---

## Typography

**Font Families:**
- Primary: 'Inter' (via Google Fonts) - headings, UI elements
- Secondary: 'JetBrains Mono' (via Google Fonts) - code snippets, technical details

**Scale:**
- Hero Headline: text-5xl to text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl to text-4xl, font-semibold
- Subsection Headers: text-xl to text-2xl, font-semibold
- Body: text-base to text-lg, font-normal
- Captions: text-sm, font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 20, 24 (p-4, gap-8, mb-12, py-20, etc.)

**Container Strategy:**
- Full-width sections with inner max-w-7xl mx-auto px-6
- Content-focused sections: max-w-6xl
- Text content: max-w-3xl

**Vertical Rhythm:**
- Section spacing: py-16 (mobile) to py-24 (desktop)
- Component spacing: gap-12 to gap-16
- Card padding: p-6 to p-8

---

## Page Structure

### Hero Section (100vh)
Large, impactful hero image showing modern office environment or abstract tech visualization. Overlay with gradient (from 222 15% 10% / 90% to transparent) for text readability.

**Content:**
- Bold headline: "Custom Software Solutions for Tomorrow's Challenges"
- Subheading highlighting core services
- Dual CTAs: "Start Your Project" (primary) + "View Our Work" (outline with backdrop-blur-md)
- Trust indicators: "Trusted by 50+ enterprises across US & Europe"

### Services Section (3-column grid)
**Cards for:**
1. Custom Software Development (icon: code brackets)
2. Mobile Applications (icon: smartphone)
3. AI & Machine Learning (icon: brain/neural network)

Each card includes icon, title, 2-3 line description, "Learn more →" link

### Expertise Showcase (asymmetric 2-column layout)
**Left:** Large technical visualization or code editor mockup
**Right:** Stacked list of technologies/frameworks with brief expertise statements

### Case Studies (2-column masonry grid)
4-6 project cards with:
- Project image/screenshot
- Client industry tag
- Project title and 2-line description
- Technology badges
- Results metric (e.g., "40% efficiency gain")

### Why RBS (4-column stats grid)
- Years of Experience
- Projects Delivered
- Client Satisfaction
- Team Size

Followed by 2-column feature list (Quality, Speed, Support, Innovation)

### Client Testimonials (3-column)
Cards with client photo, quote, name, company, role

### CTA Section (centered, gradient background)
Strong call-to-action with contact form or meeting scheduler

### Footer (4-column)
- Company info & description
- Services links
- Resources/case studies
- Contact info with social links
- Newsletter signup: "Get insights on software development trends"

---

## Component Library

**Navigation:**
- Fixed/sticky header with backdrop-blur-md
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with slide-in panel

**Buttons:**
- Primary: bg-accent with hover:brightness-110
- Outline: border-2 with hover:bg-accent/10, use backdrop-blur-md on images
- Large: px-8 py-4 text-lg
- Standard: px-6 py-3 text-base

**Cards:**
- Rounded corners: rounded-xl
- Subtle border: border border-white/10 (dark) or border-gray-200 (light)
- Hover: subtle scale-105 transform and shadow-lg transition
- Padding: p-6 to p-8

**Icons:**
- Use Heroicons via CDN
- Size: w-6 h-6 (standard), w-12 h-12 (feature icons)
- Color: text-accent for primary actions

---

## Images

**Hero Image:**
Large, high-quality image (suggested: modern collaborative workspace, abstract technology visualization, or futuristic digital interface). Position: background with overlay gradient.

**Service Section Icons:**
Use Heroicons for service representations - keep consistent sizing (w-12 h-12)

**Case Study Images:**
Portfolio project screenshots, product interfaces, or abstract project representations. Maintain 16:9 aspect ratio.

**Team/About (if included):**
Professional team photos or office environment shots

---

## Animations

Use sparingly and purposefully:
- Fade-in on scroll for sections (intersection observer)
- Subtle hover transforms on cards (scale-105)
- Smooth page transitions
- Loading states for dynamic content
- NO complex scroll-triggered animations or parallax effects

---

## Accessibility

- Consistent dark mode across all inputs and components
- Minimum contrast ratio 4.5:1 for all text
- Focus states with visible outline rings
- ARIA labels for interactive elements
- Semantic HTML structure