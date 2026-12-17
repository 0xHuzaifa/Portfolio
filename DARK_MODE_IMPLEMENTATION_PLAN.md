# DARK MODE CONVERSION IMPLEMENTATION PLAN — PORTFOLIO WEBSITE

**Target Visual Direction:** Premium Black + Yellow + Subtle Blue (60/30/10 Hierarchy)  
**Status:** Planning & Architectural Audit Phase  
**Version:** 1.0.0  

---

## 1. Executive Summary & Core Objectives

This plan details the systematic transformation of the portfolio website into a high-end, cinematic, technical, and developer-focused dark mode experience.

### Core Visual Principles:
- **Dominant Foundation (~60%):** Deep layered near-blacks (`#08090C`, `#0E1017`, `#141722`) providing depth without resorting to flat `#000000`.
- **Supporting Neutral Layer (~30%):** Muted light neutrals for crisp contrast (`#F3F4F6`, `#B0B5C4`, `#6B7285`, `#262A38`).
- **Accent Layer (~10%):**
  - **Yellow (Primary Accent — Attention & Action):** CTAs, active highlights, key metrics, brand accents (`#F6F23C` / `#FACC15`, hover `#EAB308`).
  - **Subtle Blue (Secondary Accent — Depth & Atmosphere):** Ambient depth lighting behind hero/cards, technical diagrams, subtle glows (`hsl(217, 91%, 60%)` / `rgba(59, 130, 246, 0.15)`).

### Functionality Requirement:
- Maintain full responsiveness, GSAP scrubbed/intro animations, accessibility, and form submissions.
- Implement a theme toggle button on the navbar (`SiteHeader`) with persistence via `next-themes`, defaulting to the new dark theme while supporting seamless toggle between Dark and Light modes.

---

## 2. Comprehensive Codebase Audit

### 2.1 Architecture & Stack
- **Framework:** Next.js 16.2.3 (App Router, Turbopack/Webpack) with React 19.1.0 & TypeScript.
- **Styling Architecture:** Tailwind CSS v4 (`@import "tailwindcss"; @import "tw-animate-css";`) + pure CSS custom properties in `src/app/globals.css`.
- **Motion & Sequence:** GSAP 3.15 + `@gsap/react` (`ScrollTrigger`, pinned timeline sequences, responsive scaling via CSS container query units `--s`).
- **Theme Support:** `next-themes` 0.4.6 is already present in `package.json` (used by `sonner.tsx`), but not yet initialized at the root layout with a toggle control.

### 2.2 Routes & Pages
1. `/` (Homepage) — `src/app/page.tsx` → `src/components/pages/HomePageContent.tsx`
   - Sections: `HeroTrustStage` (`Hero` + `Trust`), `FeaturedProjects`, `HowIThink`, `Capabilities`, `About`, `Quote`, `FinalCta`, `Footer`.
2. `/about` — `src/app/about/page.tsx` → `AboutPageContent.tsx`
   - Sections: `AboutHero`, `AboutExperience`, `AboutStack`, `AboutThinking`, `AboutFaq`, `AboutFocus`, `AboutHowIWork`, `AboutCaseNotes`, `AboutCta`.
3. `/systems` — `src/app/systems/page.tsx` → `SystemsPageContent.tsx`
   - Sections: `ProjectsHero`, `ProjectDeck`, `ProjectsGrid`, `ProjectsCta`, `Footer`.
4. `/systems/[slug]` — `src/app/systems/[slug]/page.tsx` → `SystemPageContent.tsx`
   - Sections: `SystemStage`, `SystemSectionNav`, `SystemShots`, feature deep-dives.
5. `/contact` — `src/app/contact/page.tsx` → `ContactPageContent.tsx`
   - Brief form with validation, status banners, direct links.
6. `/services` — `src/app/services/page.tsx` → `ServicesPageContent.tsx`.
7. `/experience` — `src/app/experience/page.tsx` → `ExperiencePageContent.tsx`.
8. `/how-i-build-systems` — `src/app/how-i-build-systems/page.tsx` → `HowIBuildSystemsPageContent.tsx`.
9. Assistant Chat: `ChatLauncher.tsx` + `PortfolioChat.tsx`.

### 2.3 Current Design Audit & Hardcoded Color Patterns
1. **Light Canvas Assumption:**
   - `:root` declares warm beige palette: `--beige-1: 40 27% 85%` (`#E3DCCE`), `--beige-2: 41 26% 81%`, `--beige-3: 41 24% 77%`, `--ink-1: 0 0% 7%`, `--ink-2: 0 0% 33%`, `--paper: 0 0% 100%`.
   - `html` has `color-scheme: light;`.
   - Sections in `stage.ts` and `aboutStage.ts` hardcode `bg-[hsl(var(--beige-1))] text-[hsl(var(--ink-1))]`.
2. **Hardcoded Inks & Alphas in Components:**
   - Multiple components use `rgba(17,17,17, 0.12)`, `rgba(17,17,17, 0.05)` for ghost text, rules, and borders (e.g. `HowIThink.tsx`, `AboutHero.tsx`, `AboutThinking.tsx`, `Footer.tsx`). In dark mode, dark ink strokes vanish against black.
3. **Hardcoded Light Glasses & Backgrounds:**
   - `ContactPageContent.tsx` uses `bg-white/70`, `bg-white/30`, `border-white/45`.
   - `SystemPageContent.tsx` uses `BAND = "bg-white/[0.30] border-white/45"`.
   - `Hero.tsx` uses `border-white/[0.35] bg-white/[0.20]`.
4. **SVG Stroke Colors in Diagram (`HowIThink.tsx`):**
   - Connector paths hardcode `stroke="rgba(17,17,17,0.34)"` and diamond bus fills `fill="#ffffff"`.
5. **Laptop Sequence Pre-rendered Frames (`public/laptop/`):**
   - 36 frames (`frame_0001.jpg` to `frame_0036.jpg`) were rendered as JPEGs flattened against `#E3DCCE` (beige-1). In dark mode, without special framing or theme adaptation, a light beige rectangle would sit behind the laptop.

---

## 3. Proposed Dark Design Token System

We will implement a clean, class-based theme system using Tailwind CSS v4 and CSS variables. By updating the semantic tokens and mapping them in `:root` (light mode) and `.dark` (dark mode), all components automatically adapt.

### 3.1 Design Tokens (CSS Variables)

```css
/* Light Mode Foundation (Preserved for toggle) */
:root {
  --background-primary: 40 27% 85%;    /* #E3DCCE */
  --background-secondary: 41 26% 81%;  /* #DBD3C2 */
  --background-elevated: 0 0% 100%;    /* #FFFFFF */
  --surface-card: 0 0% 100%;
  --surface-glass: rgba(255, 255, 255, 0.25);
  --surface-glass-border: rgba(255, 255, 255, 0.35);

  --text-primary: 0 0% 7%;             /* #111111 */
  --text-secondary: 0 0% 33%;          /* #555555 */
  --text-muted: 37 7% 51%;             /* #8A8378 */

  --accent-yellow: 59 91% 60%;         /* #F6F23C */
  --accent-yellow-hover: 59 72% 50%;   /* #DCD824 */
  --accent-yellow-text: 0 0% 7%;       /* #111111 on yellow */

  --accent-blue: 217 91% 60%;          /* #3B82F6 */
  --accent-blue-subtle: rgba(59, 130, 246, 0.12);
  --glow-blue: rgba(59, 130, 246, 0.15);

  --border-subtle: 41 24% 77%;         /* #D2C9B5 */
  --border-hairline: rgba(17, 17, 17, 0.12);
  --ghost-numeral: rgba(17, 17, 17, 0.05);
}

/* Dark Mode Foundation (Active by default, 60/30/10) */
.dark {
  /* 60% Foundation — Deep Black & Near-Black layers */
  --background-primary: 232 15% 5%;    /* #08090D - Deepest canvas */
  --background-secondary: 230 14% 8%;  /* #0E1017 - Layered sections / plinth */
  --background-elevated: 228 12% 11%;  /* #151822 - Cards / raised containers */
  --surface-card: 228 13% 9%;          /* #12141D - Card surface */
  --surface-glass: rgba(21, 24, 34, 0.65);
  --surface-glass-strong: rgba(26, 30, 44, 0.85);
  --surface-glass-border: rgba(255, 255, 255, 0.09);

  /* 30% Supporting Neutral Layer */
  --text-primary: 220 15% 96%;         /* #F3F4F7 - Clean near-white */
  --text-secondary: 222 12% 70%;       /* #A4ABC0 - Soft slate grey */
  --text-muted: 220 10% 48%;           /* #6F7587 - Medium muted grey */

  /* 10% Accents */
  /* Primary Accent: Yellow */
  --accent-yellow: 54 98% 54%;         /* #FCEE0A / #F6F23C - Vibrant energetic yellow */
  --accent-yellow-hover: 50 100% 46%;  /* #EAB308 - Deepened hover */
  --accent-yellow-text: 0 0% 7%;       /* Black text on yellow for maximum WCAG AAA legibility */
  --glow-yellow: rgba(252, 238, 10, 0.25);

  /* Secondary Accent: Subtle Blue (Atmospheric & Technical) */
  --accent-blue: 217 91% 60%;          /* #3B82F6 - Electric technical blue */
  --accent-blue-subtle: rgba(59, 130, 246, 0.14);
  --glow-blue: rgba(59, 130, 246, 0.18);
  --border-accent-blue: rgba(59, 130, 246, 0.28);

  /* Borders, Lines & Ghost Numerals */
  --border-subtle: 228 10% 16%;        /* #222634 */
  --border-hairline: rgba(255, 255, 255, 0.08);
  --ghost-numeral: rgba(255, 255, 255, 0.035);

  /* Shadows for dark elevation */
  --shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
  --shadow-hover: 0 38px 90px rgba(0, 0, 0, 0.65);
  --shadow-sm: 0 12px 34px rgba(0, 0, 0, 0.4);
}
```

### 3.2 Semantic Variable Bridges
To ensure existing code works seamlessly across light and dark:
- `--beige-1` → `var(--background-primary)`
- `--beige-2` → `var(--background-secondary)`
- `--beige-3` → `var(--border-subtle)`
- `--ink-1` → `var(--text-primary)`
- `--ink-2` → `var(--text-secondary)`
- `--ink-3` → `var(--text-muted)`
- `--paper` → `var(--surface-card)`
- `--yellow` → `var(--accent-yellow)`
- `--yellow-deep` → `var(--accent-yellow-hover)`
- `--glass-fill` → `var(--surface-glass)`
- `--glass-border` → `var(--surface-glass-border)`
- `--ink-a12` → `var(--border-hairline)`
- `--bg-type` → `var(--ghost-numeral)`

This ensures backwards compatibility with any existing class referencing `hsl(var(--beige-1))` or `var(--ink-a12)`.

---

## 4. Visual Hierarchy Rules

### 4.1 When Yellow is Used (Primary Action & Brand)
- **Buttons:** Primary "Book a Call", "LET'S TALK", "Send your project brief", submit action buttons.
- **Active Navigation:** Active tab underline / dot indicators.
- **Hero Title Accents:** Full stops (`.`), key wordmark "HUZAIFA" background mask, highlighted verbs ("Build.", "Ship.", "Scale.").
- **Key Numeric Anchors:** "01", "36K+", "8,000+", current job badge "Current".
- **Primary Micro-Accents:** Origin dot on footer rule, active milestone nodes.
- **NEVER:** As broad section backgrounds or full-card fills (avoids eye fatigue).

### 4.2 When Subtle Blue is Used (Atmospheric & Technical Depth)
- **Hero Ambient Glow:** Soft radial gradient behind the cutout portrait (`no-bg-profile.png`), creating high-end separation between the subject and the deep black backdrop.
- **Architecture Diagram Connectors:** In `HowIThink.tsx`, connectors and bus routes tinted with subtle blue-slate (`rgba(96, 165, 250, 0.35)`), transforming the diagram into a sleek illuminated blueprint.
- **Technical Chip Borders & Subtle Hover states:** Cloud, AI, and DevOps tech indicators.
- **Ambient Floor Lighting:** Behind case study screenshots on `SystemStage.tsx` and `ProjectsHero.tsx`.

### 4.3 Neutral Foundation (Deep Black & Near-Black)
- **Page Foundation:** Dark obsidian (`#08090D`) creates cinematic presence.
- **Cards & Surfaces:** Slightly raised dark navy/charcoal (`#12141D`) with 1px subtle borders (`rgba(255,255,255,0.08)`).
- **Text:** Crisp near-white headings (`#F3F4F7`) and soft slate body text (`#A4ABC0`) for optimal reading comfort.

---

## 5. Component-by-Component Dark Mode Plan

### 5.1 Navigation (`SiteHeader.tsx`)
- **Background:** Dark translucent glass (`rgba(8, 9, 13, 0.8)` with backdrop blur).
- **Branding:** `0x` in vibrant yellow, `HUZAIFA` in crisp white.
- **Links:** Near-white for active, muted slate for inactive with yellow hover glow.
- **Theme Toggle Button:** Add a polished icon button (Sun/Moon) using `next-themes` next to "LET'S TALK" CTA.
  - Smooth 360° icon rotation on click.
  - Accessible tooltip and `aria-label="Toggle theme"`.
  - Available on both desktop navigation bar and mobile drawer.
- **Mobile Menu:** Dark glass dropdown sheet with subtle border.

### 5.2 Hero Section (`Hero.tsx`)
- **Background:** Deep dark canvas.
- **Wordmark:** Massive "HUZAIFA" rendered in luminous yellow with subtle clip reveal.
- **Portrait Lighting:** Behind `no-bg-profile.png`, add a subtle atmospheric blue radial light (`radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 65%)`).
- **Floating Glass Panels:** Redesigned dark glassmorphism (dark surface fill, 1px luminous edge, subtle yellow/blue micro-glows).
- **CTA Group:**
  - Primary button: Solid yellow pill with black bold text.
  - Secondary button: Dark glass pill with subtle white border and hover lift.
- **Capability Strip:** Dark glass segment at the bottom with dark divider hairlines and glowing yellow iconography.

### 5.3 Trust Section (`Trust.tsx` & `.trust-card` in `globals.css`)
- **Water Drop Animation:** Adapt drop gradients and gloss highlight for dark mode backdrop so the water droplet remains crystalline and refractive.
- **Stat Cards (`.trust-card`):**
  - Dark glass surface (`rgba(18, 20, 29, 0.75)`).
  - Rim highlight using dark-mode gradient (subtle white catchlight through yellow sheen).
  - Oversized numerals in crisp white with subtle yellow reflection text-shadow.
- **"Trusted For" Strip:** Frosted dark pill with subtle hairlines.

### 5.4 Featured Projects (`FeaturedProjects.tsx` & `ProjectDeck.tsx`)
- **Headline & Narrative:** Near-white typography with yellow accent periods.
- **Laptop Sequence:** Add a subtle dark container frame or canvas color filter so the 36 pre-rendered beige frames blend naturally into dark mode without visual jarring.
- **Project Detail:** Dark frosted card with yellow stats and interactive link pills.

### 5.5 How I Think (`HowIThink.tsx`)
- **Architecture Diagram:**
  - Replace dark ink SVG strokes (`stroke="rgba(17,17,17,0.34)"`) with theme-aware blue-gray (`rgba(96, 165, 250, 0.35)` or `var(--border)`).
  - Bus diamond: Dark fill with glowing yellow/blue rim.
  - Nodes: Dark glass floating badges with yellow numeric indicators ("01", "02", "03").
- **Quote Callout:** Dark frosted panel with glowing yellow quotation glyph.

### 5.6 Capabilities (`Capabilities.tsx`)
- **6-Slot Grid:** Dark frosted panels with subtle borders.
- **Hover Micro-Interactions:** Subtle border illumination (yellow-gold or technical blue) on mouse hover.
- **Audience Pills:** Dark glass badges with subtle icons.

### 5.7 About Section (`About.tsx` & `/about` page)
- **Portrait Plate:** Dark charcoal backing with subtle gradient edge.
- **Ghost Numerals ("01", "02"):** Very subtle light alpha (`rgba(255,255,255,0.035)`), creating scale without distraction.
- **Experience Timeline:** Dark vertical rail with illuminated yellow dot for "Current" role and muted rings for past roles.

### 5.8 Forms & Contact (`ContactPageContent.tsx`)
- **Inputs & Textareas:** Dark surface (`#12141D`), subtle border (`rgba(255,255,255,0.12)`), focused with yellow glow ring (`rgba(246,242,60,0.35)`).
- **Text Contrast:** Form labels in muted light gray, active input text in clean near-white.
- **Success & Error States:** High-contrast banners styled with dark emerald and crimson tones.

### 5.9 Footer (`Footer.tsx` & `SiteFooter.tsx`)
- **Origin Dot & Rule:** Dark hairline divider extending from glowing yellow origin dot.
- **Social Links:** Crisp white on hover with subtle lift.

### 5.10 AI Assistant Chat (`PortfolioChat.tsx` & `ChatLauncher.tsx`)
- **Chat Launcher:** Floating yellow circular button with crisp black icon.
- **Chat Dialog:** Dark elevated sheet (`#12141D`), dark message bubbles with yellow user bubbles, styled suggestion chips.

---

## 6. Phase-by-Phase Implementation Plan

### Phase 0 — Audit and Preparation (COMPLETED)
- Inspect complete project structure, components, styles, and animation dependencies.
- Verify TypeScript compilation and identify styling conventions.
- Formulate token system and write `DARK_MODE_IMPLEMENTATION_PLAN.md`.

### Phase 1 — Theme Foundation & Theme Toggle Integration
- **Files Affected:**
  - `src/app/globals.css`: Add dark mode variables in `.dark`, configure dark variant in Tailwind v4, update base rules, scrollbars, selection colors.
  - `src/components/theme/ThemeProvider.tsx`: Create NextThemes wrapper client component.
  - `src/components/theme/ThemeToggle.tsx`: Create accessible theme switch button with Sun/Moon icons.
  - `src/app/layout.tsx`: Wrap application in `ThemeProvider` (`attribute="class"`, `defaultTheme="dark"`).
  - `src/components/layout/SiteHeader.tsx`: Place `ThemeToggle` into desktop navbar and mobile drawer.
- **Validation:** Verify toggle adds/removes `.dark` on `<html>`, test persistence across reloads, verify navbar responsiveness.

### Phase 2 — Core Layout & Stage Utilities
- **Files Affected:**
  - `src/components/portfolio/stage.ts`: Update `sectionClass`, `halfSectionClass` to use `bg-[hsl(var(--background-primary))] text-[hsl(var(--text-primary))]`.
  - `src/components/about/aboutStage.ts`: Update `flowSectionClass`.
  - `src/app/globals.css`: Adapt `.glass-card`, `.pd-card`, `.glass-sheet`, `.plinth-*` for dark mode.
- **Validation:** Verify full-screen container query layout preserves identical geometry on desktop and mobile.

### Phase 3 — Hero Section & Trust Transition
- **Files Affected:**
  - `src/components/portfolio/Hero.tsx`: Dark background, yellow wordmark, blue ambient lighting behind portrait, dark glass float panels, primary/secondary buttons.
  - `src/components/portfolio/Trust.tsx`: Dark glass surface, `.trust-card` 5-layer styling in `globals.css` with yellow/blue catchlight, stat cards.
  - `src/app/globals.css`: Tune `.trust-drop`, `.trust-card`, `.trust-surface`.
- **Validation:** Test intro timeline, pinned ScrollTrigger scrub, water drop expansion, and portrait contrast.

### Phase 4 — Main Homepage Sections
- **Files Affected:**
  - `src/components/portfolio/FeaturedProjects.tsx`: High-contrast typography, stats, laptop sequence harmony.
  - `src/components/portfolio/LaptopSequence.tsx`: Dark mode integration.
  - `src/components/portfolio/HowIThink.tsx`: SVG connector strokes adapted to technical blue-gray, junction dots, quote card.
  - `src/components/portfolio/Capabilities.tsx`: Card grid surfaces, icons, hover borders.
  - `src/components/portfolio/About.tsx`: Editorial portrait framing, stats, typography.
  - `src/components/portfolio/Quote.tsx`: Large typography, yellow quote mark, dark glass card.
  - `src/components/portfolio/FinalCta.tsx`: Large yellow CTA button, availability card, assurances.
  - `src/components/portfolio/Footer.tsx`: Glowing origin dot, divider rule, social icon hover states.
- **Validation:** Scroll through the entire homepage; verify every GSAP animation scrub plays smoothly without color flashing.

### Phase 5 — Inner Pages & Sub-routes
- **Files Affected:**
  - `/systems` & `/systems/[slug]`: `ProjectsHero.tsx`, `ProjectDeck.tsx`, `ProjectCard.tsx`, `ProjectsGrid.tsx`, `SystemStage.tsx`, `SystemShots.tsx`, `SystemPageContent.tsx`.
  - `/about`: `AboutHero.tsx`, `AboutExperience.tsx`, `AboutStack.tsx`, `AboutThinking.tsx`, `AboutFaq.tsx`, `AboutFocus.tsx`, `AboutHowIWork.tsx`, `AboutCta.tsx`.
  - `/contact`: `ContactPageContent.tsx` (inputs, focus rings, steps, cards).
  - `/services`: `ServicesPageContent.tsx`.
  - `/experience`: `ExperiencePageContent.tsx`.
  - `/how-i-build-systems`: `HowIBuildSystemsPageContent.tsx`.
- **Validation:** Navigate to each page; verify text readability, form inputs, sticky nav rails, and lightboxes.

### Phase 6 — Interactive Polish, Micro-Interactions & Assistant
- **Files Affected:**
  - `src/components/assistant/PortfolioChat.tsx` & `ChatLauncher.tsx`: Dark theme styling.
  - Focus rings, hover states, scrollbars across all viewports.
- **Validation:** Test chat modal opening/closing, messaging interaction, keyboard tab order, and focus rings.

### Phase 7 — Accessibility, Contrast & Responsive Review
- **Testing Areas:**
  - WCAG AA/AAA contrast checks for body text, muted labels, and buttons.
  - Verify mobile viewports (320px, 375px, 768px, 1024px, 1440px+).
  - Verify reduced motion preferences (`prefers-reduced-motion`).
  - Run build verification (`npm run build`).

---

## 7. Major Files Expected to Change

| Category | File Path | Scope of Changes |
| :--- | :--- | :--- |
| **Theme & Styles** | `src/app/globals.css` | Define `.dark` tokens, semantic variable bridges, dark glass classes, scrollbar styles |
| **Theme System** | `src/app/layout.tsx` | Wrap in `ThemeProvider` (`next-themes`) |
| **Theme System** | `src/components/theme/ThemeToggle.tsx` (New) | Interactive Sun/Moon theme toggle button |
| **Theme System** | `src/components/theme/ThemeProvider.tsx` (New) | Client-side provider wrapper |
| **Navigation** | `src/components/layout/SiteHeader.tsx` | Add `ThemeToggle`, dark glass styling, active link states |
| **Layout Stage** | `src/components/portfolio/stage.ts` | Theme-aware `sectionClass` and `stageClass` |
| **Layout Stage** | `src/components/about/aboutStage.ts` | Theme-aware `flowSectionClass` |
| **Hero** | `src/components/portfolio/Hero.tsx` | Dark canvas, blue glow behind portrait, yellow wordmark, dark glass panels |
| **Trust** | `src/components/portfolio/Trust.tsx` | Dark stat cards, drop gloss, glowing numerals |
| **Showcase** | `src/components/portfolio/FeaturedProjects.tsx` | Card contrast, stats, laptop sequence harmony |
| **Showcase** | `src/components/portfolio/LaptopSequence.tsx` | Background harmony for dark canvas |
| **Diagram** | `src/components/portfolio/HowIThink.tsx` | SVG connector stroke color update, diamond bus, quote card |
| **Capabilities** | `src/components/portfolio/Capabilities.tsx` | Card surfaces, hover illumination, icon styling |
| **About** | `src/components/portfolio/About.tsx` | Dark plate container, typography, stats |
| **Quote** | `src/components/portfolio/Quote.tsx` | Dark frosted card, yellow quotation mark |
| **CTA** | `src/components/portfolio/FinalCta.tsx` | Yellow primary CTA, availability card, assurances |
| **Footer** | `src/components/portfolio/Footer.tsx` | Glowing origin dot, divider rule, social links |
| **Systems Pages** | `src/components/projects/*.tsx`, `src/components/systems/*.tsx` | Filter chips, deck cards, case study stage, shots |
| **About Page** | `src/components/about/*.tsx` | Hero plate, ghost numerals, timeline rail, FAQ |
| **Contact Page** | `src/components/pages/ContactPageContent.tsx` | Dark inputs, focus glow rings, steps, badges |
| **Services & Exp** | `src/components/pages/ServicesPageContent.tsx`, `ExperiencePageContent.tsx` | Cards, metrics, process steps |
| **Assistant** | `src/components/assistant/PortfolioChat.tsx`, `ChatLauncher.tsx` | Launcher button, modal sheet, bubbles |

---

## 8. Identified Risks & Design Decisions

1. **Laptop Pre-Rendered Blender Frames (`public/laptop/`):**
   - *Risk:* 36 JPEGs are flattened against `#E3DCCE`. On dark background, a beige rectangle will show around the laptop if rendered raw.
   - *Design Decision:* In dark mode, wrap the laptop element in a sleek dark hardware frame / bezel with a subtle ambient blue glow, and apply a subtle blend-mode or dark card backing that seamlessly transitions it into the dark section.
2. **Hardcoded Inks & Ghost Numerals in SVG / CSS:**
   - *Risk:* Multiple places use `rgba(17,17,17,...)` for ghost numbers, divider rules, and diagram lines. On dark backgrounds, these become invisible.
   - *Design Decision:* Centralize these to CSS custom properties (`--border-hairline`, `--ghost-numeral`, `--diagram-connector`) so both light and dark modes render with calibrated opacities.
3. **Yellow Overuse Prevention:**
   - *Risk:* Overusing yellow causes visual fatigue and cheapens the design.
   - *Design Decision:* Strictly adhere to the 10% accent rule — yellow is reserved for key actions, active states, and primary focal highlights. The dominant visual tone remains deep black and dark charcoal.
4. **Hydration Mismatch with Theme Toggle:**
   - *Risk:* Flickering from light to dark on page load.
   - *Design Decision:* `next-themes` with `attribute="class"`, `defaultTheme="dark"`, `enableSystem={false}` and `suppressHydrationWarning` on `<html>` eliminates any flicker or mismatch.

---

## 9. Verification & Quality Gates

- **Visual QA:** Cross-browser check (Chrome, Safari, Firefox, Edge) in both Dark and Light modes.
- **GSAP Continuity:** Ensure pinned ScrollTrigger sequences (`HeroTrustStage`, `FeaturedProjects`, `HowIThink`, `Capabilities`, `About`, `Quote`, `FinalCta`) play smoothly without jitter or color pop.
- **TypeScript:** Pass `npx tsc --noEmit` with 0 errors.
- **Build Verification:** Successful `npm run build`.
- **Contrast Check:** WCAG 2.1 AA compliance across all text tiers.
