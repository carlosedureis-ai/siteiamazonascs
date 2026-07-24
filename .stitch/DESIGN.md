---
name: IAMAZONASCS
colors:
  primary: '#173b32'
  primaryDeep: '#102b25'
  gold: '#c69a2d'
  surface: '#f7f6f1'
  textMain: '#17201d'
  textMuted: '#52605b'
---

# Design System: IAMAZONASCS

## 1. Visual Theme & Atmosphere
IAMAZONASCS is a premium real estate brand focused on properties in Manaus, Amazonas. The design language is extremely elegant, sophisticated, and trustworthy, employing a combination of deep emerald greens and rich gold accents. 

The whitespace philosophy is generous to let high-quality property imagery stand out. The interface avoids harsh pure whites, relying on a soft cream/surface tone to reduce eye strain and communicate a high-end, tailored experience, while deep greens anchor the brand authority.

## 2. Color Palette & Roles
### Primary Foundation
- **Surface / Background:** Soft Cream `#f7f6f1` — Used for the main page background.
- **Brand Primary:** Deep Emerald Green `#173b32` — Used for main UI elements, headers, solid buttons, and strong visual anchors.
- **Brand Deep:** Midnight Green `#102b25` — Used for hover states on primary buttons and deep shadows.

### Accent & Interactive
- **Gold Accent:** Elegant Gold `#c69a2d` — Used for selection backgrounds, hover states on text links, primary CTAs requiring high contrast, and the brand's iconic parrot logo.

### Typography & Text Hierarchy
- **Text Main:** Near Black/Dark Green `#17201d` — Used for primary headings and high-contrast body text.
- **Text Muted:** Slate Green `#52605b` — Used for secondary text, metadata, labels, and the CRECI number.

## 3. Typography Rules
### Hierarchy & Weights
- **Headings (H1-H6):** Georgia / Times New Roman (Serif). Adds a layer of traditional trust, elegance, and premium feel.
- **Body & UI:** Inter / Segoe UI (Sans-serif). Ensures maximum legibility for property descriptions, navigation, and functional UI elements.

## 4. Component Stylings
### Buttons
- Primary buttons use the deep emerald background (`#173b32`) with white text and softly rounded corners. Hover states drop to `#102b25` (brightness-110 in Tailwind).
- Floating action buttons (like WhatsApp) use white background with gold or green accents, anchored to bottom-right, elevating on hover.

### Cards & Property Containers
- Cards feature soft rounded borders with very subtle shadows (often transparent borders).
- Property images are full-width within the card.
- The UI scales elements slightly on hover (scale-1.02) to invite interaction without being distracting.

### Navigation
- A sticky header (`bg-white/95 backdrop-blur-md`) that transitions to a solid white background with a shadow upon scrolling.
- Minimal horizontal links for desktop, off-canvas or details-menu for mobile.

## 5. Layout Principles
### Grid & Structure
- Mobile-first approach using Tailwind's standard breakpoint system.
- Max-width containers (`container mx-auto px-4`) to keep content centered on ultra-wide screens.

## 6. Design System Notes for Stitch Generation
### Language to Use
"Premium, sophisticated real estate interface using deep emerald greens and gold accents on a soft cream background."

### Color References
- Deep Emerald `#173b32`
- Elegant Gold `#c69a2d`
- Soft Cream `#f7f6f1`
