# OpenFIT.care Website Design Specification

**Reference:** Various eHealth and other websites
**Purpose:** Marketing website to demonstrate enterprise readiness and market validation  
**Last Updated:** January 2026

---

## 1. Design Philosophy

### Core Principles (from Eleos)

1. **Generous Whitespace** — Don't cram content. Use `py-20` to `py-32` between sections. Let elements breathe.

2. **Soft, Approachable Aesthetic** — Consistent rounded corners (`rounded-2xl`, `rounded-3xl`). No sharp geometric shapes. No hexagons, pentagons, or decorative polygons.

3. **Illustrated, Not Photographic** — Use custom SVG illustrations, not stock photography. Photos only for testimonial headshots and team members.

4. **Clarity Over Decoration** — Every design element must serve the content. Don't add shapes/effects for visual filler.

5. **Bold Typography** — Very large headlines (`text-5xl` to `text-8xl`), tight letter-spacing, `font-black` weight for impact.

6. **Strategic Colour Restraint** — White space is the dominant "colour". Teal and navy for structure. Accent colours used sparingly.

---

## 2. Colour Palette

### Primary: Teal

| Token | Hex | Usage |
|-------|-----|-------|
| teal-50 | `#E0F2F1` | Light backgrounds, subtle tints |
| teal-100 | `#B2DFDB` | Hover states, secondary backgrounds |
| teal-200 | `#80CBC4` | Borders, dividers |
| teal-300 | `#4DB6AC` | Icons, highlights |
| teal-400 | `#26A69A` | Secondary buttons |
| teal-500 | `#009688` | **Primary brand colour** |
| teal-600 | `#00897B` | Primary button hover |
| teal-700 | `#00796B` | Links, emphasis |
| teal-800 | `#00695C` | Dark accents |
| teal-900 | `#004D40` | Darkest teal |

### Secondary: Navy

| Token | Hex | Usage |
|-------|-----|-------|
| navy-50 | `#ECEFF1` | Light grey backgrounds |
| navy-100 | `#CFD8DC` | Borders |
| navy-200 | `#B0BEC5` | Disabled states |
| navy-300 | `#90A4AE` | Placeholder text |
| navy-400 | `#78909C` | Secondary text |
| navy-500 | `#607D8B` | Body text (muted) |
| navy-600 | `#546E7A` | Body text |
| navy-700 | `#455A64` | Headings |
| navy-800 | `#37474F` | Dark sections |
| navy-900 | `#263238` | **Navigation, footer, dark hero sections** |

### Accent Colours

| Name | Hex | Usage |
|------|-----|-------|
| Butter/Cream | `#FFD966` | Warm accent, highlights, decorative dots |
| Blue | `#3B9BFF` | Links, interactive elements |
| Magenta | `#E91E8C` | Attention grabbers, badges |
| Purple | `#9C27B0` | Feature highlights (sparingly) |
| Orange | `#FF9800` | Warnings, CTAs (sparingly) |

### Background Treatments

```
White sections:        bg-white
Light teal wash:       bg-teal-50 or bg-gradient-to-b from-teal-50 to-white
Dark navy sections:    bg-navy-900 text-white
Light grey:            bg-gray-50 or bg-navy-50
```

---

## 3. Typography

### Font Stack

```css
font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

### Scale

| Element | Size | Weight | Letter Spacing | Tailwind |
|---------|------|--------|----------------|----------|
| Hero H1 | 72–96px | 900 (black) | -0.03em | `text-7xl font-black tracking-tight` |
| Section H2 | 48–60px | 900 (black) | -0.02em | `text-5xl font-black tracking-tight` |
| Card H3 | 30–36px | 700 (bold) | -0.01em | `text-3xl font-bold` |
| Subtitle H4 | 24px | 700 (bold) | normal | `text-2xl font-bold` |
| Lead text | 20–24px | 400 (normal) | normal | `text-xl` |
| Body | 18px | 400 (normal) | normal | `text-lg` |
| Small | 16px | 400 (normal) | normal | `text-base` |
| Caption | 14px | 500 (medium) | normal | `text-sm font-medium` |

### Text Colours

```
Primary text (dark bg):    text-white
Primary text (light bg):   text-navy-900 or text-gray-900
Secondary/muted:           text-navy-600 or text-gray-600
Links:                     text-teal-700 hover:text-teal-600
```

---

## 4. Spacing & Layout

### Container

```html
<div class="max-w-7xl mx-auto px-6 lg:px-8">
  <!-- Content here -->
</div>
```

- Max width: `1280px` (`max-w-7xl`)
- Horizontal padding: `24px` mobile, `32px` desktop
- Prose max width: `65ch` (`max-w-prose`)

### Section Spacing

| Context | Padding | Tailwind |
|---------|---------|----------|
| Hero section | 80–128px vertical | `py-20 lg:py-32` |
| Standard section | 80–96px vertical | `py-20 lg:py-24` |
| Compact section | 64px vertical | `py-16` |
| Between elements | 32–48px | `space-y-8` to `space-y-12` |

### Grid Gaps

```
Large (section grids):     gap-16 to gap-20
Medium (card grids):       gap-8 to gap-12
Small (inline elements):   gap-4 to gap-6
```

---

## 5. Components

### Buttons

**Primary Button**
```html
<a href="#" class="inline-flex items-center px-8 py-4 bg-teal-500 text-white font-semibold rounded-full hover:bg-teal-600 transition-colors">
  Get Started
</a>
```

**Secondary Button**
```html
<a href="#" class="inline-flex items-center px-8 py-4 bg-white text-navy-900 font-semibold rounded-full border-2 border-navy-200 hover:border-navy-300 transition-colors">
  Learn More
</a>
```

**Ghost Button (on dark backgrounds)**
```html
<a href="#" class="inline-flex items-center px-8 py-4 text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/10 transition-colors">
  Watch Demo
</a>
```

### Cards

```html
<div class="bg-white rounded-3xl p-8 lg:p-12 shadow-md hover:shadow-lg transition-shadow">
  <!-- Card content -->
</div>
```

- Border radius: `rounded-3xl` (24px) or `rounded-2xl` (16px)
- Padding: `p-8` to `p-12`
- Shadow: `shadow-md` default, `shadow-lg` on hover

### Navigation

- Background: `bg-navy-900`
- Height: `64–80px`
- Logo on left, links center, CTA button right
- Links: `text-white/80 hover:text-white`
- Mobile: hamburger menu with slide-out drawer

### Footer

- Background: `bg-navy-900`
- Multi-column layout with links
- Trust badges row
- Social links
- Copyright

---

## 6. Visual Content Strategy

### Illustrations (Critical)

Eleos uses **custom illustrated SVGs** throughout — not stock photos. OpenFIT should follow this approach:

**Style characteristics:**
- Flat design with subtle gradients
- Limited colour palette per illustration (2–4 colours from brand palette)
- Soft, rounded shapes
- Human figures are stylised/abstract, not realistic
- Consistent line weights and style across all illustrations

**Where to use illustrations:**
- Hero section main visual
- Feature section visuals
- Empty states
- Background decorative elements

**Placeholder approach for MVP:**
If custom illustrations aren't ready, use grey placeholder boxes with descriptive labels:
```html
<div class="bg-navy-100 rounded-2xl aspect-video flex items-center justify-center">
  <span class="text-navy-500 font-medium">Product Screenshot: Dashboard Overview</span>
</div>
```

### Product Screenshots

When showing the actual OpenFIT product:
- Use device mockups (laptop, tablet, phone frames)
- Apply subtle shadows (`shadow-lg` or `shadow-xl`)
- Slight rotation/angle for visual interest
- Rounded corners on the screenshot itself

### Testimonial Photos

- Real photos of real people (not stock)
- Circular crop (`rounded-full`)
- Consistent size (80–120px)
- Accompanied by: name, title, company, company logo

### Trust Badges & Logos

**Compliance/Certification badges:**
- Display in a horizontal row
- Greyscale or muted colour treatment
- Examples: GDPR, ISO 27001, HIPAA (if applicable), SOC 2

**Client logos:**
- Horizontal scrolling row or grid
- Monochrome treatment (all same colour, e.g., navy-400)
- "Trusted by" or "Used by organisations including" heading

---

## 7. Section Patterns

### Hero Section

```
┌─────────────────────────────────────────────────────────────┐
│  [Navigation - dark navy]                                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [Badge/announcement banner - optional]                     │
│                                                             │
│  # Big Bold Headline                                        │
│  ## Subtitle text that explains the value                   │
│                                                             │
│  [Primary CTA]  [Secondary CTA]                             │
│                                                             │
│                    [Hero Illustration/Screenshot]           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Background options:**
- Gradient: `bg-gradient-to-br from-teal-50 via-white to-white`
- Solid light: `bg-teal-50`
- Dark: `bg-navy-900` with light text

### Feature Section (Text + Visual)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [Illustration/Screenshot]     │  ## Feature Headline       │
│                                │                            │
│                                │  Body text explaining      │
│                                │  the feature benefit.      │
│                                │                            │
│                                │  [Learn more →]            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

Alternate image/text sides for visual rhythm.

### Stats/Metrics Section

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│    ┌─────────┐    ┌─────────┐    ┌─────────┐               │
│    │  70%+   │    │  300+   │    │  15+    │               │
│    │ metric  │    │ metric  │    │ metric  │               │
│    └─────────┘    └─────────┘    └─────────┘               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

- Large numbers: `text-5xl font-black text-teal-500`
- Labels below: `text-lg text-navy-600`

### Testimonial Section

```
┌─────────────────────────────────────────────────────────────┐
│  [Dark navy background]                                     │
│                                                             │
│  ★★★★★                                                      │
│                                                             │
│  "Quote from customer about how great OpenFIT is."          │
│                                                             │
│  [Photo]  Name, Title                                       │
│           Company Logo                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Logo Cloud

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  Trusted by leading organisations                           │
│                                                             │
│  [Logo] [Logo] [Logo] [Logo] [Logo] [Logo]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### CTA Section (Pre-Footer)

```
┌─────────────────────────────────────────────────────────────┐
│  [Teal gradient or navy background]                         │
│                                                             │
│  # Ready to transform your outcomes?                        │
│                                                             │
│  Supporting text about next steps.                          │
│                                                             │
│  [Primary CTA Button]                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 8. Motion & Interaction

### Transitions

All interactive elements should have smooth transitions:
```css
transition-colors duration-200
transition-shadow duration-200
transition-transform duration-200
```

### Hover States

- Buttons: colour shift
- Cards: subtle shadow increase (`shadow-md` → `shadow-lg`)
- Links: colour shift, optional underline
- Images: subtle scale (`hover:scale-105`)

### Scroll Animations (Optional Enhancement)

- Fade in on scroll for sections
- Subtle upward movement on appear
- Keep animations subtle and fast (200–400ms)

---

## 9. Responsive Behaviour

### Breakpoints (Tailwind defaults)

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

### Mobile Considerations

- Navigation collapses to hamburger menu
- Hero text sizes reduce (`text-4xl` instead of `text-7xl`)
- Two-column layouts stack to single column
- Padding reduces (`px-4` instead of `px-8`)
- Touch targets minimum 44×44px

---

## 10. Content Guidelines

### Voice & Tone

- Professional but approachable
- Confident without being arrogant
- Focus on outcomes and benefits, not just features
- Use "you/your" to address the reader directly

### Headlines

- Lead with the benefit or outcome
- Keep short and punchy (under 10 words ideal)
- Use sentence case, not Title Case

**Good:** "Measure what matters in therapy"  
**Avoid:** "Our Comprehensive Outcome Measurement Solution"

### Body Copy

- Short paragraphs (2–3 sentences max)
- Break up with subheadings in long sections
- Use bullet points sparingly and only when listing genuinely parallel items

### CTAs

Primary: Action-oriented, specific
- "Book a demo"
- "Start free trial"
- "See how it works"

Secondary: Lower commitment
- "Learn more"
- "Read the case study"
- "Watch video"

---

## 11. Page Structure (Homepage)

Recommended section order:

1. **Navigation** (sticky, navy)
2. **Hero** (headline, subtitle, CTAs, main visual)
3. **Logo cloud** (trust signals)
4. **Problem/Solution** (why FIT matters)
5. **Key features** (3–4 main capabilities)
6. **How it works** (simple steps or process)
7. **Metrics/Stats** (outcomes achieved)
8. **Testimonials** (customer quotes)
9. **Integration/Compatibility** (EHR agnostic, etc.)
10. **Trust & Security** (compliance badges, certifications)
11. **CTA section** (final conversion push)
12. **Footer** (links, contact, legal)

---

## 12. Technical Notes

### Tailwind Configuration

Extend the default Tailwind config with brand colours:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'openfit-teal': {
          50: '#E0F2F1',
          100: '#B2DFDB',
          200: '#80CBC4',
          300: '#4DB6AC',
          400: '#26A69A',
          500: '#009688',
          600: '#00897B',
          700: '#00796B',
          800: '#00695C',
          900: '#004D40',
        },
        'openfit-navy': {
          50: '#ECEFF1',
          100: '#CFD8DC',
          200: '#B0BEC5',
          300: '#90A4AE',
          400: '#78909C',
          500: '#607D8B',
          600: '#546E7A',
          700: '#455A64',
          800: '#37474F',
          900: '#263238',
        },
        'openfit-butter': '#FFD966',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
}
```

### Image Formats

- Illustrations: SVG (scalable, small file size)
- Photos: WebP with JPEG fallback
- Icons: SVG or icon font

### Performance

- Lazy load images below the fold
- Optimise images before upload
- Minimise JavaScript for fast initial load
- Consider critical CSS inlining for hero section

---

## 13. Asset Checklist

### Must Have (MVP)

- [ ] OpenFIT logo (SVG, light and dark versions)
- [ ] Hero illustration or product screenshot
- [ ] 3–4 feature illustrations OR placeholder boxes
- [ ] At least 2 testimonial photos with quotes
- [ ] Client logos (even if just 3–4)
- [ ] Compliance badges (GDPR, ISO if applicable)

### Nice to Have

- [ ] Custom illustrations for each feature
- [ ] Video demo embed
- [ ] Animated micro-interactions
- [ ] Case study PDFs
- [ ] Team photos

---

## 14. Reference Links

- **Primary inspiration:** https://eleos.health
- **Tailwind CSS docs:** https://tailwindcss.com/docs
- **Heroicons (for icons):** https://heroicons.com

---

*This document should be referenced by Claude Code when building or iterating on the OpenFIT website. Update as design decisions evolve.*