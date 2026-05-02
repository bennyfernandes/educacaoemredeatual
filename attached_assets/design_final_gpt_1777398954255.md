---
version: alpha
name: EduVet University
description: >
  Institutional landing page for EduVet, a prestigious university brand.
  Academic, trustworthy, and aspirational — built to inspire prospective students
  with warmth and credibility.

colors:
  primary: "#7B1D2E"
  primary-dark: "#5A1420"
  primary-light: "#FAE8EC"
  secondary: "#2D2D2D"
  neutral: "#F5F5F5"
  neutral-border: "#E5E5E5"
  text-body: "#444444"
  text-muted: "#888888"
  accent: "#F5C518"
  white: "#FFFFFF"
  black: "#111111"

typography:
  h1:
    fontFamily: Playfair Display
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  h2:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  h3:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: 600
    letterSpacing: 0.12em
  nav:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 500

rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  full: 9999px

spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
  section: 100px

components:
  topbar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    fontSize: 12px
    height: 36px
    paddingX: 40px

  navbar:
    backgroundColor: "{colors.white}"
    textColor: "{colors.secondary}"
    height: 70px
    borderBottom: "1px solid {colors.neutral-border}"
    shadow: "0 1px 8px rgba(0,0,0,0.06)"
    linkColor: "{colors.secondary}"
    linkHoverColor: "{colors.primary}"

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: 600
    letterSpacing: 0.08em
    rounded: "{rounded.sm}"
    padding: "12px 28px"

  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.white}"

  button-outline:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    border: "1.5px solid {colors.primary}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"

  button-outline-white:
    backgroundColor: transparent
    textColor: "{colors.white}"
    border: "1.5px solid {colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"

  section-label:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: 600
    letterSpacing: 0.12em
    textTransform: uppercase
    color: "{colors.primary}"
    marginBottom: 12px

  card-news:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    shadow: "0 2px 12px rgba(0,0,0,0.08)"
    shadow-hover: "0 6px 24px rgba(0,0,0,0.12)"
    overflow: hidden

  card-feature:
    backgroundColor: transparent
    textColor: "{colors.white}"
    iconColor: "{colors.white}"
    padding: "32px 24px"

  footer:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.white}"
    linkColor: "rgba(255,255,255,0.7)"
    linkHoverColor: "{colors.white}"
    borderTop: "1px solid rgba(255,255,255,0.12)"
---

# EduVet – DESIGN.md

## Overview

EduVet is a **prestigious university** brand with a warm, credible, and aspirational visual identity.
The design evokes **academic authority** blended with **human warmth** — never cold or corporate.

**Brand personality:** Trustworthy, accomplished, welcoming, diverse.
**Target audience:** Prospective university students, parents, academic partners.
**Emotional response:** The UI should feel polished and inspiring — like a beautifully printed university brochure come to life. Dense enough to communicate substance; airy enough to feel approachable.

The primary color is a deep **Bordeaux/Crimson** (`#7B1D2E`) — a classic, prestigious academic color used across top universities worldwide. It anchors all CTAs, accents, and key typographic highlights. The background counterbalance is a warm blush pink (`#FAE8EC`) used in the hero section only.

**Key typographic pattern:** Every H2 heading follows the format — plain text + **keyword in bordeaux** (often in italic). This is the single most distinctive visual signature of EduVet's content style and must be applied consistently across all sections.

---

## Colors

The palette is rooted in an academic Bordeaux as primary with warm neutrals and a clean white canvas.

- **Primary (`#7B1D2E`):** Deep Bordeaux — the soul of the EduVet brand. Used for: navbar CTA button, all H2 keyword highlights, section labels, feature card icons, numbered list indices, footer background tint, and any active/focus states.
- **Primary Dark (`#5A1420`):** Used exclusively for the footer background and button hover states.
- **Primary Light (`#FAE8EC`):** Warm blush pink — used exclusively as the hero section background. Creates contrast against the navbar white without using a harsh color.
- **Secondary (`#2D2D2D`):** Near-black for all body headlines, card titles, and primary text. Not pure black — maintains warmth.
- **Neutral (`#F5F5F5`):** Used for the partner logos bar background and alternating section backgrounds.
- **Neutral Border (`#E5E5E5`):** 1px divider lines between list items, between footer columns, and for card borders.
- **Text Body (`#444444`):** All paragraph and descriptive body text. Warm dark grey, never pure black.
- **Text Muted (`#888888`):** Dates, metadata, captions, secondary labels.
- **Accent (`#F5C518`):** Yellow — used only for decorative diagonal arrows/scroll indicators. Not used in main UI elements.
- **White (`#FFFFFF`):** Base background for most sections and all card surfaces.
- **Black (`#111111`):** Reserved for statistics numbers and high-emphasis numerical data.

### Color Usage on Dark Backgrounds

When placed on the Bordeaux (`#7B1D2E`) dark section:
- All body text → `rgba(255,255,255,0.80)`
- H2 and H3 headings → `#FFFFFF`
- Icons → `#FFFFFF`
- Dividers → `rgba(255,255,255,0.20)`

---

## Typography

Two typefaces. One serif for authority; one sans-serif for clarity.

- **Playfair Display** (Google Fonts) — Elegant serif for all H1 and H2 headings. Conveys academic prestige and timelessness.
- **DM Sans** (Google Fonts) — Clean geometric sans-serif for all body text, labels, nav links, buttons, and captions. Modern and highly legible.

### Type Scale

| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| H1 Hero | Playfair Display | 52px | 700 | Letter-spacing -0.02em |
| H2 Section | Playfair Display | 36px | 600 | Keyword in `{colors.primary}`, often italic |
| H3 Card | DM Sans | 20px | 600 | Used for card and feature titles |
| Body Large | DM Sans | 16px | 400 | Hero description and founder message |
| Body Medium | DM Sans | 14px | 400 | General paragraphs and card descriptions |
| Section Label | DM Sans | 11px | 600 | ALL CAPS, letter-spacing 0.12em, bordeaux |
| Nav Links | DM Sans | 14px | 500 | Sentence case |
| Numbered Index | Playfair Display | 48px | 700 | Large background number in bordeaux 15% opacity |

### H2 Keyword Pattern

All section headings follow this visual signature:

```
Plain text in black + keyword in Bordeaux italic
```

Example: "Mensagem do **_fundador_** principal" — where "fundador" is rendered in `#7B1D2E` and italic weight.

---

## Layout

- **Max content width:** 1200px, horizontally centered with `margin: 0 auto`
- **Page horizontal padding:** 80px (desktop), 24px (mobile)
- **Section vertical spacing:** 100px top + 100px bottom by default
- **Column gutters:** 24px between grid columns
- **Standard grid:** 12-column grid, sections typically use 5+7 or 6+6 splits

### Section Layout Grid

| Section | Layout |
|---|---|
| Topbar | Full-width, flex row, space-between |
| Navbar | Full-width, flex row: logo | links | cta |
| Hero | 2-col: 60% text left / 40% image right |
| Founder Message | 2-col: 40% image collage left / 60% text right |
| Why EduVet (dark) | 1-col centered header + 3-col features below |
| Photo Gallery | 4-col horizontal image grid |
| Academics List | 1-col centered header + full-width numbered list |
| Partner Logos | 1-row horizontal, space-evenly |
| News Cards | 1-col header + 3-col cards row |
| Video | Full-width background image with centered play button |
| Impact Stats | 1-col centered text + 3-col stats row |
| Apply CTA | 2-col: 40% portrait image / 60% form content, bordeaux bg |
| Footer | 4-col grid on dark bordeaux background |

---

## Elevation & Depth

EduVet uses a restrained shadow system. Shadows are soft and warm, never dark or dramatic.

- **Level 0 (flat):** No shadow. Used on section backgrounds and topbar.
- **Level 1 (card resting):** `box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08)` — used on news cards and the navbar.
- **Level 2 (card hover):** `box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12)` — applied on card hover state with a smooth transition.
- **No dark dramatic shadows.** No `drop-shadow` filters. No colored shadows.

---

## Shapes

Corner radii are conservative and professional:

- **Buttons:** `4px` — slightly rounded, never pill-shaped (except the navbar CTA which uses `6px`)
- **Cards (news):** `8px`
- **Images (portrait/hero):** `12px` or square — never full circle
- **Badge circles (seal/award):** `50%` — only for decorative certification badges
- **Input fields:** `4px`
- **Avatar photos (founder):** `50%` — circular for small inline portraits only

---

## Components

### Topbar

A slim full-width bar in `{colors.primary}`. Height: 36px. White text at 12px.
Left: email address. Right: phone number + contact email. Both sides in DM Sans Regular.
No hover states. No interactive elements.

---

### Navbar

White background with a 1px bottom border in `{colors.neutral-border}`.
Soft shadow: `0 1px 8px rgba(0,0,0,0.06)`.

- **Logo:** Left-aligned. Icon (graduation cap, line-style) + "Eduvet" wordmark in DM Sans SemiBold 20px in `{colors.secondary}`.
- **Nav links (center):** `Home | Cursos | Campus | Programas | Preços ▾ | Contato` — DM Sans 14px Medium, `{colors.secondary}`. Active/hover color: `{colors.primary}`.
- **Right controls:** Search icon (20px, `{colors.text-muted}`) + `"Junte-se a nós"` button in `{colors.primary}` fill, white text, `4px` radius.

---

### Hero Section

**Background:** `{colors.primary-light}` (blush pink `#FAE8EC`).
**Min-height:** 520px. Padding: 80px top and bottom.

**Left column (60%):**
1. Section label: "MELHOR NA SUA CATEGORIA" in `{section-label}` style
2. H1: "A instituição educacional **mais renomada** em Boston"
   - "mais renomada" → Playfair Display italic, `{colors.primary}`
3. Body paragraph: 2 lines max, `{typography.body-lg}`, `{colors.text-body}`
4. CTA Button: `{button-primary}` — "INSCREVA-SE"
5. Award badges row: 3–4 circular badges (50px diameter), grey outline, small icon inside, tiny text below

**Right column (40%):**
- Photo of young woman smiling, holding books. Cropped at ~480px height.
- Rounded corners: `12px`. No border.

---

### Founder Message Section

**Background:** White `{colors.white}`. Padding: `{spacing.section}`.

**Left column (40%):**
- Collage of 3 editorial-style photos of people (students/faculty).
- Sizes: one large (220×280px), two smaller (~140×160px).
- Slight overlap with z-index stacking — not a flat grid.
- Circular badge overlay (80px): contains graduation cap icon + "Desde 1985" text in tiny DM Sans.

**Right column (60%):**
1. Section label: "DESDE 1985"
2. H2: "Mensagem do **_fundador_** principal" (keyword italic + bordeaux)
3. Two body paragraphs in `{typography.body-md}`, `{colors.text-body}`
4. Divider line: 1px `{colors.neutral-border}`
5. Founder signature row:
   - Circular avatar photo (48px)
   - Name in DM Sans SemiBold 14px
   - Handwritten/cursive signature as SVG or image, 120px wide

---

### Why EduVet Section (Dark)

**Background:** `{colors.primary}` (full-width Bordeaux).
**Text:** White. Padding: `{spacing.section}` top + bottom.

**Header (centered):**
1. Section label (white, opacity 0.7): "POR QUE ESCOLHER EDUVET"
2. H2: "Uma das universidades mais **_diversificadas_** e maiores de NYC" — white + italic keyword
3. Outline white button: `{button-outline-white}` — "Ver Site"

**Features row (3 columns equal width), below header:**
Each feature card (`{card-feature}`):
- Icon: 32px outline-style icon, white
- H3 white: feature name
- Body text: white, opacity 0.75, 14px

Features:
1. 🎓 **Acessibilidade Educacional** — description ~2 lines
2. 📚 **Soluções Acadêmicas Centrais** — description ~2 lines
3. ⭐ **Vida Estudantil Inspiradora** — description ~2 lines

---

### Photo Gallery Section

**Background:** White. No padding top (flush below dark section).

4 photos in a horizontal grid. No captions. No labels.
- Photo 1: ~320px wide, students walking (vertical crop)
- Photo 2: ~240px wide, student portrait
- Photo 3: ~280px wide, students on stairs (red pants subject)
- Photo 4: ~320px wide, campus trees/greenery

All photos: height 280px. `border-radius: 0` (square edges). `object-fit: cover`.

---

### Academies Expertise Section

**Background:** White. Padding: `{spacing.section}`.

**Header (centered):**
1. Section label: "ESPECIALIDADES"
2. H2: "Expertise das **_Academias_**" — keyword in bordeaux + underline decoration

**List (full-width, 5 items):**
Each row:
- Separated by 1px `{colors.neutral-border}` divider
- Padding: 28px vertical per row
- Layout: `[Large Number] [Course Name + Description]` — left to right

```
[  01  ]  Psicologia          Brief 1-line description in {colors.text-muted}
[  02  ]  Sociologia          Brief 1-line description
[  03  ]  Ciência Política    Brief 1-line description
[  04  ]  Antropologia        Brief 1-line description
[  05  ]  Economia            Brief 1-line description
```

- Numbers: Playfair Display 48px, `{colors.primary}`, opacity 0.18, displayed behind/left
- Course name: DM Sans 18px SemiBold, `{colors.secondary}`
- Description: DM Sans 13px, `{colors.text-muted}`
- Hover row: light background `{colors.neutral}` transition

---

### Partner Logos Bar

**Background:** `{colors.neutral}` (`#F5F5F5`). Height: 80px.
Single row of 6–8 partner/accreditation logos. All in `grayscale(100%)`, opacity 0.5.
Spaced with `justify-content: space-evenly`. No labels.

---

### Announcements & News Section

**Background:** White. Padding: `{spacing.section}`.

**Header (left-aligned):**
1. Section label: "FIQUE POR DENTRO"
2. H2: "Anúncios & **_feeds de notícias_**"

**3 cards in a row** (`{card-news}`):
Each card:
- **Image top:** 220px tall, `object-fit: cover`, full-width of card, `border-radius: 8px 8px 0 0`
- **Category badge:** positioned top-left on image. Small pill, `{colors.primary}` bg, white text, 10px DM Sans Bold
- **Card body:** padding 20px
  - Title: DM Sans 16px SemiBold, `{colors.secondary}`, max 2 lines
  - Date: DM Sans 12px, `{colors.text-muted}`, margin-top 8px

Card width: ~370px. Gap between cards: 24px.

---

### Video Section

**Full-width.** Height: 400px.
Background: campus panorama photo (classical building, blue sky, green trees).
Overlay: `rgba(0, 0, 0, 0.45)` — dark semi-transparent layer.

Center: circular play button
- Size: 72px diameter
- Background: white
- Icon: triangle play icon in `{colors.primary}`
- Shadow: `0 4px 24px rgba(0,0,0,0.30)`

No text. No labels. No padding.

---

### Impact Stats Section

**Background:** White. Padding: `{spacing.section}`.

**Header (centered):**
1. Section label: "POR QUE ESCOLHER EDUVET"
2. H2 (max 480px wide, centered): "Educação, capacitando-os a se tornarem **_líderes_** bem completos que causam um impacto positivo no mundo."

**3 statistics in a row (centered):**

| Stat | Label |
|---|---|
| `100+` | Cursos Disponíveis |
| `25%` | Taxa de Aprovação |
| `20` | Anos de Experiência |

- Numbers: Playfair Display 56px, `{colors.black}`, Bold
- Labels: DM Sans 13px, `{colors.text-muted}`, margin-top 6px
- Separated by vertical dividers `{colors.neutral-border}`

---

### Apply for Admission Section

**Background:** `{colors.primary}`. Padding: 80px.

**Left column (40%):**
Portrait photo of smiling woman, ~400px tall. `border-radius: 8px`. Positioned to bleed slightly upward.

**Right column (60%):**
1. H2 white: "Candidate-se para admissão?"
2. Body paragraph: white, opacity 0.80, 14px
3. Email input field:
   - White background, border: none, `border-radius: 4px`, padding 14px 20px
   - Placeholder: "Seu e-mail" in `{colors.text-muted}`
   - Full width of column
4. CTA Button: `{button-primary}` with `{colors.black}` background overriding primary — "INSCREVA-SE AGORA"
   - Full width, margin-top 12px

---

### Footer

**Background:** `{colors.primary-dark}` (`#5A1420`). Padding: 64px top, 32px bottom.

**4-column grid** (equal widths, 24px gap):

**Column 1 – Brand:**
- EduVet logo (white version)
- Body text description (~3 lines), white opacity 0.65, 13px
- Social icons row (Facebook, Instagram, Twitter, LinkedIn): white, 20px, margin-top 20px

**Column 2 – Essencial:**
- Heading: "ESSENCIAL" — DM Sans 11px, uppercase, letter-spacing 0.12em, white opacity 0.50
- Links: Sobre, Notícias, Carreira, Contato — white opacity 0.75, 13px, line-height 2.2
- Link hover: white opacity 1.0

**Column 3 – Programas:**
- Heading: "PROGRAMAS"
- Links: Psicologia, Sociologia, Ciência Política, Antropologia, Economia

**Column 4 – Entre em Contato:**
- Heading: "ENTRE EM CONTATO"
- Phone: +1 (234) 765-00-00
- Email: contact@gmail.com
- Address: New York, US (2 lines)

**Footer base:**
- 1px top divider: `rgba(255,255,255,0.12)`
- Copyright: "© EduVet. Todos os direitos reservados." — centered or left, white opacity 0.45, 12px

---

## Do's and Don'ts

### ✅ Do's

- **Do** use `Playfair Display` for every H1 and H2 heading — no exceptions.
- **Do** apply the section label style (11px, uppercase, letter-spacing, bordeaux) above every section H2.
- **Do** highlight exactly one keyword per H2 in `{colors.primary}` italic — the "signature" typographic pattern.
- **Do** keep the Bordeaux used consistently: buttons, labels, highlights, numbered indices. It's the brand's single accent.
- **Do** maintain generous section spacing (100px). The layout breathes — don't compress it.
- **Do** use `grayscale` on all partner logos.
- **Do** ensure all button text is uppercase or capitalized with tracked letter-spacing.
- **Do** apply hover transitions on cards: `box-shadow` elevation increase + subtle `translateY(-2px)`.

### ❌ Don'ts

- **Don't** use Inter, Roboto, or Arial — these are explicitly forbidden.
- **Don't** use the bordeaux color as a background for anything other than the "Why EduVet" section, the CTA section, and the footer.
- **Don't** use the blush pink (`#FAE8EC`) anywhere except the hero section background.
- **Don't** use rounded corners above `8px` on cards or buttons — this is not a playful SaaS brand.
- **Don't** stack two CTAs next to each other in any section.
- **Don't** use `drop-shadow` filters — use `box-shadow` only.
- **Don't** use colored shadows. All shadows must be `rgba(0, 0, 0, X)`.
- **Don't** put section labels below the H2 — they always come above.
- **Don't** omit the 1px divider lines in the Academies list — they provide essential visual structure.
- **Don't** use the accent yellow (`#F5C518`) on any interactive UI element — it is decorative only.
- **Don't** use full-width buttons outside of the Apply section — everywhere else, buttons are inline/auto-width.
- **Don't** center-align body paragraph text — only headings and stats are centered in their respective sections.


---

# CONTENT (EXTRACTED FROM LAYOUT)

## HERO

label: "MEET WITH #01 UNIVERSITY"

headline: "Most reputed educational institution in Boston"

cta: "APPLY NOW"

badges:
- "Hyper Best Award Winner"
- "Ultra Prestigious Winner"

---

## FOUNDER SECTION

label: "MEET US"

title: "Message from the main founder"

description:
"Our mission is to provide high-quality education and empower students globally through structured academic systems and international exposure."

author:
name: "JAMES ROBERT"
role: "Founder"

---

## WHY SECTION

label: "WHY CHOOSE US"

title: "One of the largest, most diverse universities in NYC"

features:
- title: "Education Affordability"
- title: "Core academics solutions"
- title: "Inspiring Student Life"

---

## GALLERY

description: "Student life and campus experiences"

---

## ACADEMIES

title: "Academies expertise"

items:
- "Psychology"
- "Sociology"
- "Political Science"
- "Anthropology"
- "Economics"

---

## NEWS

label: "NEWS FEED"

title: "Announcements & news feeds"

posts:
- "Program for summer 2024 graduation"
- "Award winning recognition event"
- "International partnerships expansion"

---

## VIDEO

title: "Campus overview"

---

## IMPACT

title: "Education, empowering them to become well-rounded leaders who make a positive impact on the world."

stats:
- "10K+ students"
- "25% growth"
- "250 programs"

---

## APPLY

title: "Apply for admission?"

description:
"Start your journey today by applying to our programs and become part of a global academic community."

button: "APPLY NOW"

---

## FOOTER CONTENT

brand: "Eduvet"

description:
"Providing world-class education with global standards and academic excellence."

links:
- "About"
- "Programs"
- "Events"
- "Contact"

