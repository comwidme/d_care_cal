---
name: Warm Care System
colors:
  surface: '#faf9f6'
  surface-dim: '#dbdad7'
  surface-bright: '#faf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f1'
  surface-container: '#efeeeb'
  surface-container-high: '#e9e8e5'
  surface-container-highest: '#e3e2e0'
  on-surface: '#1a1c1a'
  on-surface-variant: '#43483d'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f2f1ee'
  outline: '#74796c'
  outline-variant: '#c4c8ba'
  surface-tint: '#486730'
  primary: '#486730'
  on-primary: '#ffffff'
  primary-container: '#87a96b'
  on-primary-container: '#213d0b'
  inverse-primary: '#aed18f'
  secondary: '#5e604d'
  on-secondary: '#ffffff'
  secondary-container: '#e1e1c9'
  on-secondary-container: '#636451'
  tertiary: '#a43c12'
  on-tertiary: '#ffffff'
  tertiary-container: '#f97a4c'
  on-tertiary-container: '#651d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9eea9'
  primary-fixed-dim: '#aed18f'
  on-primary-fixed: '#0b2000'
  on-primary-fixed-variant: '#314e1b'
  secondary-fixed: '#e4e4cc'
  secondary-fixed-dim: '#c8c8b0'
  on-secondary-fixed: '#1b1d0e'
  on-secondary-fixed-variant: '#474836'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59c'
  on-tertiary-fixed: '#380c00'
  on-tertiary-fixed-variant: '#822800'
  background: '#faf9f6'
  on-background: '#1a1c1a'
  surface-variant: '#e3e2e0'
  mint-soft: '#D0E8D5'
  sage-deep: '#6B8E51'
  coral-muted: '#FF9F80'
  text-main: '#3D4238'
  text-secondary: '#7A7E74'
  success-green: '#87A96B'
  missed-alert: '#FF7F50'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Noto Sans KR
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Noto Sans KR
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-md:
    fontFamily: Noto Sans KR
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 20px
  card-gap: 12px
---

## Brand & Style

The design system is built on a foundation of **"Reliable Gentleness."** It bridges the gap between a playful pet app and a professional care-taking tool. The brand personality is empathetic, organized, and encouraging, aimed at pet owners who view their dogs as family members and seek a stress-free way to manage health routines.

The visual style is **Soft-Modernism**. It utilizes organic shapes and a warm, low-contrast palette to reduce cognitive load. Key characteristics include:
- **Tactile Softness:** Elements feel touchable through generous rounding and soft, diffused shadows.
- **Purposeful Minimalism:** High whitespace to ensure that care schedules and medical alerts remain the focus.
- **Friendly Professionalism:** Clean layouts that evoke trust, avoiding overly childish graphics in favor of sophisticated, illustrative accents.

## Colors

The palette is inspired by nature and home comfort. 

- **Primary (Sage Green):** Symbolizes health, growth, and calm. It is used for primary actions, progress indicators, and "Completed" states.
- **Secondary & Neutral (Cream & Ivory):** These form the "Paper" of the UI, creating a warm, non-clinical background that is easier on the eyes than pure white.
- **Point Color (Coral):** Used sparingly to draw attention to "Missed Schedules" or high-priority alerts. It provides a warm contrast to the green tones without feeling aggressive.
- **Mint Soft:** Used for subtle backgrounds, secondary tags, or large decorative surfaces to maintain a fresh, airy feel.

## Typography

This design system uses a dual-font approach to balance personality with legibility.

- **Plus Jakarta Sans** is used for headlines and English numerals. Its soft, rounded geometric forms echo the "rounded card" UI style and feel welcoming.
- **Noto Sans KR** is the workhorse for all Korean body text and labels. It is selected for its exceptional clarity and neutral professional tone, ensuring that health records and care instructions are easily digestible.

**Scaling Rules:**
- Titles should use a tighter letter-spacing for a more "designed" feel.
- Body text maintains standard tracking to ensure accessibility for a wide range of age groups.
- Mobile views should prioritize `headline-lg-mobile` to prevent text wrapping issues on smaller devices.

## Layout & Spacing

The layout follows a **Fluid-Responsive Card** model optimized for mobile-first usage.

- **Rhythm:** A 4px baseline grid ensures consistent vertical rhythm.
- **Margins:** Screens use a 20px side margin to provide breathing room and prevent the "cramped" feeling often found in data-heavy calendar apps.
- **Grid:** A standard 12-column fluid grid is used for desktop/tablet, but on mobile, elements typically span the full width (minus margins) or are arranged in 2-column "Mini Cards" for quick stats.
- **Safe Areas:** Interactive elements like the Bottom Navigation and the Floating Action Button (+) adhere to strict safe-area heights to ensure thumb-reachability.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering and Soft Shadows** rather than harsh lines.

- **Surface Strategy:** The primary background uses `warm-ivory`. Cards use `white` or `cream-beige` to create a tiered stacking effect.
- **Shadows:** Use "Ambient Shadows"—very low opacity (8-10%) with a hint of the primary green or coral tint. These should have a large blur radius (12px+) to make cards feel like they are gently floating.
- **Contextual Elevation:**
    - **Level 0 (Background):** Ivory base.
    - **Level 1 (Cards):** White surfaces with soft shadows.
    - **Level 2 (Active/Selected):** Sage Green borders or slight elevation increase.
    - **Level 3 (Navigation/Overlays):** Fixed elements with a backdrop blur (glassmorphism) of 10px to maintain context of the content underneath.

## Shapes

The shape language is **Organic and Friendly**. Sharp corners are avoided to maintain the "caring" brand personality.

- **Standard Cards:** Use `rounded-lg` (16px) as the default for a friendly, modern look.
- **Buttons & Chips:** Use `rounded-xl` or full "Pill" shapes for action-oriented elements to distinguish them from informational cards.
- **Input Fields:** Should mirror the card roundedness (16px) to maintain a cohesive visual language within forms.

## Components

### Buttons
- **Primary:** Sage Green background, white text, 16px corner radius. Used for "Save" or "Complete."
- **Secondary:** Cream Beige background with a subtle Sage Green outline. Used for "Cancel" or "Edit."
- **Floating Action Button (+):** A perfect circle or soft-square with a strong Sage Green background and a subtle elevation shadow.

### Cards (Dog Summary & Schedule)
- Cards are the core container. They should have a 16px corner radius and 16px internal padding.
- **Missed Task Card:** Uses a thin Coral border or a small Coral indicator dot to signify urgency.

### Chips & Tags
- Use for "Schedule Type" (e.g., Hospital, Walk). 
- Pill-shaped with a low-opacity version of the category color and high-contrast text.

### Input Fields
- Soft, off-white background with a 1px Sage-tinted border. 
- Focused state should use a 2px Sage Green border with a soft outer glow.

### Iconography
- **Style:** Linear, 2px stroke width, rounded terminals.
- **Metaphors:** Use a "Paw" for general dog care, a "Stethoscope" for hospital visits, and a "Heart" for health logs. Icons should be encased in a soft-colored circle when used as category markers.

### Bottom Navigation
- Fixed height (approx 80px including safe area).
- Active state indicated by the icon changing to the Primary Sage color and a small dot appearing underneath.
