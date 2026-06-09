# Subir Goswami Portfolio Website

A premium, multi-page, fully responsive HTML portfolio website for Subir Goswami — AI-driven Growth Strategist, Chief Marketing Officer, Revenue Marketing Leader, and Founder of KaliNova AI Pvt Ltd.

## 🌐 Live Demo

The website is designed to be deployed to any static hosting provider (Netlify, Vercel, GitHub Pages, etc.) after configuration.

## 📋 Website Overview

**Purpose:** Personal authority building, thought leadership positioning, and lead generation for consulting, advisory, speaking, and partnership opportunities.

**Target Audience:** Founders, business leaders, institutions, marketing teams, and professionals seeking AI-powered growth strategy and revenue marketing guidance.

## 📁 File Structure

```
subir-goswami-portfolio/
├── index.html              # Home - Hero, value proposition, ventures overview
├── about.html              # About - Founder story, career journey, philosophy
├── services.html           # Services - AI growth, revenue marketing, branding, GTM
├── ventures.html           # Ventures - KaliNova AI, Tattvora Industries, Upnova
├── case-studies.html       # Case Studies - B2B, AI workflows, OOH campaigns
├── insights.html           # Blog/Insights - AI, revenue marketing, founder branding
├── speaking.html           # Speaking - Topics, media bio, invitations
├── contact.html            # Contact - Form, inquiry types, contact details
├── robots.txt              # Search engine directives
├── sitemap.xml             # XML sitemap for search engines
├── README.md               # This file
└── assets/
    ├── css/
    │   └── style.css       # Complete stylesheet (26KB, ~2000 lines)
    ├── js/
    │   └── main.js         # JavaScript interactions (7KB)
    └── images/
        ├── favicon.svg     # SVG favicon
        ├── og-image.webp   # Open Graph sharing image
        ├── subir-goswami-profile.webp  # Profile photo placeholder
        ├── kalinova-ai-logo.webp       # KaliNova AI logo placeholder
        ├── tattvora-industries-logo.webp # Tattvora Industries logo placeholder
        └── upnova-institute-logo.webp  # Upnova Institute logo placeholder
```

## ✨ Features

### Design & UX
- **Premium dark luxury theme** with deep navy/black backgrounds
- **Modern gradient accents** (electric blue, violet, cyan, gold)
- **Glassmorphism effects** on cards and panels
- **Responsive design** (375px to 1440px+ breakpoints)
- **44px+ touch targets** for accessibility
- **Smooth animations** with reduced-motion support
- **Sticky navigation** with scroll state changes
- **Mobile hamburger menu** with keyboard support

### SEO & Discoverability
- **Unique title tags** and meta descriptions per page
- **Open Graph tags** for social sharing
- **Twitter/X card metadata**
- **JSON-LD Schema markup:**
  - Person schema
  - Organization schema
  - WebSite schema
  - ProfessionalService schema
  - LocalBusiness schema
  - BreadcrumbList schema
  - FAQPage schema
  - BlogPosting schema (for insights)
- **Canonical URLs** for duplicate content prevention
- **XML sitemap** for search engine crawling
- **robots.txt** with appropriate directives

### AEO (Answer Engine Optimization) & GEO (Generative Engine Optimization)
- FAQ sections with clear, concise answers
- Definition-style explanations
- Structured data for AI extraction
- Entity-rich content
- Clear expertise signals

### Interactive Elements
- **Interactive diagnostic tool** (growth system readiness quiz)
- **Blog search and filtering** by category
- **Case study category filtering**
- **Speaking topics tab interface**
- **Form validation** with inline errors
- **Back-to-top button** with scroll progress indicator
- **Scroll-triggered reveal animations**

## 🎨 Pages

### 1. Home (index.html)
- Hero section with authority positioning
- Credibility snapshot (15+ years, B2B/FMCG/D2C/OOH)
- Growth framework bento grid
- Interactive diagnostic tool
- Featured ventures
- Experience timeline
- FAQ section
- Strong CTA

### 2. About (about.html)
- Founder story
- Career journey
- What makes the perspective different
- Leadership philosophy (Clarity → Accountability → Speed → Alignment)
- CTA to services

### 3. Services (services.html)
Six service offerings:
1. AI-Powered Growth Strategy
2. Revenue Marketing Consulting
3. Founder Personal Branding
4. Marketing System Design
5. Go-to-Market Strategy
6. Fractional CMO / Strategic Advisory

Each includes: target audience, problem solved, what Subir helps with, expected outcomes.

### 4. Ventures (ventures.html)
- **KaliNova AI Pvt Ltd** — AI transformation and automation
- **Tattvora Industries Pvt. Ltd.** — Education, technology, skill development
- **Upnova Institute** — India's AI-powered career accelerator

### 5. Case Studies (case-studies.html)
Filterable case studies across:
- B2B Revenue Campaigns
- AI Workflow Transformation
- OOH & FMCG Media Planning
- Integrated B2B + B2C Growth

### 6. Insights (insights.html)
Blog with categories:
- AI for Business Growth
- Revenue Marketing
- Founder Branding
- Marketing Automation
- AI Education
- Indian Market Strategy

### 7. Speaking (speaking.html)
Seven speaking topics with tabbed interface, media bio, and invitation CTA.

### 8. Contact (contact.html)
- Premium contact form with inquiry types
- Email, phone, LinkedIn, location
- Form validation and feedback

## 🔧 Customization

### Before Launch

1. **Replace placeholder images:**
   - `subir-goswami-profile.webp` → Actual profile photo (recommended: 400x500px)
   - `kalinova-ai-logo.webp` → KaliNova AI logo
   - `tattvora-industries-logo.webp` → Tattvora Industries logo
   - `upnova-institute-logo.webp` → Upnova Institute logo
   - `og-image.webp` → Optimized OG image (1200x630px recommended)

2. **Connect contact form:**
   - Options: Netlify Forms, Formspree, HubSpot, WordPress Contact Form 7, custom CRM
   - Update form `action` attribute and method

3. **Update canonical URLs:**
   - Change `https://subirgoswami.com` to actual domain

4. **Update contact information:**
   - Email: `subirgoswami2009@gmail.com`
   - Phone: `+91 93305 93753`
   - LinkedIn: `https://www.linkedin.com/in/subirgoswami`

5. **Add Google Analytics/Meta Pixel** (optional, before `</head>`):
   ```html
   <!-- Google tag (gtag.js) -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

## 🚀 Deployment

### Option 1: Netlify (Recommended)
1. Push to GitHub/GitLab/Bitbucket
2. Connect repository to Netlify
3. Deploy with default settings

### Option 2: Vercel
1. Import from GitHub
2. Framework Preset: "Other"
3. Deploy

### Option 3: GitHub Pages
1. Enable GitHub Pages in repository settings
2. Select `main` branch as source

### Option 4: Traditional Hosting
Upload all files via FTP/SFTP to public_html or www directory.

## 📊 SEO Keywords

### Personal Brand Keywords
- Subir Goswami
- Subir Goswami marketing strategist
- Subir Goswami AI strategist
- Subir Goswami CMO
- Subir Goswami Kolkata

### Service Keywords
- AI growth strategist India
- Revenue marketing consultant India
- Fractional CMO India
- AI marketing consultant Kolkata
- Personal branding consultant India
- Marketing automation consultant India
- Business growth strategist India
- Go-to-market consultant India

### Thought Leadership Keywords
- AI-powered growth strategy
- Revenue marketing system
- AI for business growth India
- AI education India
- Founder personal branding India
- Marketing strategy for Indian businesses
- AI transformation for small business

## 🔐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome for Android)

## ♿ Accessibility

- Skip link for keyboard navigation
- ARIA labels on interactive elements
- Focus-visible states
- Reduced-motion support
- Semantic HTML structure
- 44px+ touch targets
- High contrast ratios

## 📝 Content License

This website is created for Subir Goswami. All content, design, and code are proprietary.

## 🤝 Contact

For inquiries about the website, consulting, speaking, or partnerships:
- Email: subirgoswami2009@gmail.com
- Phone: +91 93305 93753
- LinkedIn: https://www.linkedin.com/in/subirgoswami
- Location: Kolkata, India
