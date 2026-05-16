---
name: Warm Editorial
colors:
  surface: '#fff8f5'
  surface-dim: '#e6d7ce'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e9'
  surface-container: '#fbebe1'
  surface-container-high: '#f5e5dc'
  surface-container-highest: '#efe0d6'
  on-surface: '#221a14'
  on-surface-variant: '#534438'
  inverse-surface: '#372f28'
  inverse-on-surface: '#fdeee4'
  outline: '#867466'
  outline-variant: '#d9c2b3'
  surface-tint: '#904d00'
  primary: '#8c4b00'
  on-primary: '#ffffff'
  primary-container: '#ac6217'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb77c'
  secondary: '#6b5b4e'
  on-secondary: '#ffffff'
  secondary-container: '#f5dfcd'
  on-secondary-container: '#726153'
  tertiary: '#006579'
  on-tertiary: '#ffffff'
  tertiary-container: '#007f99'
  on-tertiary-container: '#f9fdff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc2'
  primary-fixed-dim: '#ffb77c'
  on-primary-fixed: '#2e1500'
  on-primary-fixed-variant: '#6d3900'
  secondary-fixed: '#f5dfcd'
  secondary-fixed-dim: '#d8c3b2'
  on-secondary-fixed: '#24190f'
  on-secondary-fixed-variant: '#524437'
  tertiary-fixed: '#b1ebff'
  tertiary-fixed-dim: '#64d5f4'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5e'
  background: '#fff8f5'
  on-background: '#221a14'
  surface-variant: '#efe0d6'
typography:
  display-lg:
    fontFamily: Newsreader
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Literata
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style
This design system is built on a narrative of timelessness and warmth, drawing heavily from **Minimalism** and **Modern Editorial** movements. It is designed for high-end publishing, boutique lifestyle brands, or thoughtful long-form media. 

The aesthetic prioritizes legibility and a tactile, paper-like quality. By eschewing the sterile blues and purples of traditional SaaS, it fosters a sense of heritage and permanence. The emotional response should be one of calm, focus, and intellectual engagement. The UI feels like a physical object—substantial, curated, and quiet.

## Colors
The palette is strictly warm and organic, completely removing any cool-toned or synthetic purple hues.

- **Background (#F5EEDC):** A rich cream that reduces eye strain and mimics high-quality paper. Use this for the base surface of all layouts.
- **Primary Accent (#C97A2F):** A burnt orange used sparingly for call-to-actions, highlights, and active states. It provides warmth without the aggression of pure red.
- **Text Primary (#1A130B):** An "ink" black with a slight brown undertone. Used for headlines and body copy to maintain high contrast against the cream base.
- **Text Soft (#3D3024):** A muted earthy brown for secondary information, metadata, and borders.

## Typography
The typography system pairs two sophisticated serifs with a grounding sans-serif to create an editorial hierarchy.

- **Headlines (Newsreader):** Use for all large titles and display text. Its variable weights and elegant terminals provide an authoritative, literary feel.
- **Body (Literata):** Optimized for long-form reading. The slightly wider apertures and warm rhythm ensure comfort during extended sessions.
- **Labels (Work Sans):** Used for navigation, buttons, and utility text. It is set in uppercase with increased letter spacing to provide a modern, structural contrast to the serif-heavy layout.

## Layout & Spacing
The system utilizes a **Fixed Grid** philosophy for desktop to maintain the integrity of an editorial "canvas," while transitioning to a fluid model for mobile devices.

- **Desktop:** A 12-column grid with a maximum width of 1280px. Use generous 64px margins to create significant whitespace ("breathing room") around the content.
- **Tablet:** 8-column grid with 32px margins.
- **Mobile:** 4-column grid with 20px margins.
- **Rhythm:** All spacing (padding, margins) must be multiples of 8px. Use larger gaps (48px+) between major sections to emphasize the minimalist aesthetic.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. This keeps the interface feeling flat and paper-like.

- **Surface Tiers:** Use subtle shifts in the cream palette to denote hierarchy. The base is #F5EEDC; elevated cards or modals should use a slightly lighter "Paper White" (#FAF7F0) or a thin 1px border in #3D3024 at 15% opacity.
- **Shadows:** Avoid standard drop shadows. If depth is required for a floating element (like a dropdown), use a single, sharp 2px "offset" shadow in the Primary Text color at very low opacity (10%) to mimic a physical layer of cardstock.

## Shapes
The shape language is **Soft**. UI elements use subtle 0.25rem (4px) corner radii. This prevents the design from feeling too clinical or sharp (0px) while avoiding the overly "digital" look of high-roundedness (Pill) styles. Larger components like cards use 0.5rem (8px) to feel substantial yet approachable.

## Components
- **Buttons:** Primary buttons use a solid Accent Orange (#C97A2F) background with Text Primary (#1A130B) labels. Secondary buttons use a 1px border of Text Soft (#3D3024) and no fill.
- **Input Fields:** Bottom-border only or very light 1px outlines. Labels should always use the `label-sm` style (Work Sans, Uppercase) positioned above the field.
- **Chips/Tags:** Small, rectangular shapes with 2px radius. Use a light tint of the secondary color for the background and `label-sm` for the text.
- **Lists:** Separated by thin 1px horizontal rules in Text Soft (#3D3024) at 20% opacity.
- **Cards:** No shadows. Use a 1px stroke in Text Soft at low opacity or a subtle background color shift to #FAF7F0.
- **Featured Quotes:** Use large Newsreader italics with an Accent Orange left-border to break up long-form body text.