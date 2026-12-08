# Soma Farms — Architectural Design Spec (Casa Tori Blueprint)

Analyzed from `https://casa-tori.com/en/` and adapted with original code and earthy hospitality copy for **Soma Farms**.

## 1. Layout & Grid Architecture
- **Container System**: `max-w-[1140px]` desktop editorial column (fluid `px-5 sm:px-8 lg:px-12`), alternating with full-bleed (`100vw`) architectural photography and dark forest statement bands.
- **Section Cadence**:
  1. Atmospheric Mist Preloader Curtain (`100svh`, lifts via `translateY(-100%)`)
  2. Full-Bleed Editorial Hero (`min-h-[96svh]`) with quiet location/time strip
  3. Philosophy & Private Homestay Overview (manifesto + 4-column unboxed spec strip)
  4. Spaces & Activities Showcase (Swimming Pool, Rain Shower, Basketball Court, Lush Garden, Sand Pit, Entire Farmhouse & 2 Suites)
  5. Four Pillars of Stillness & Distinguished Guest Heritage (Deep Forest `#303C39` band with curved SVG scroll text + Padma Shri Brahmanandam visit highlight)
  6. Interactive Farm Moments Film Reel (chapter-based video/visual snippets)
  7. Farm-Grown Coconuts & Agricultural Produce (asymmetric 2-column Warm Sand `#F3E8DA` feature)
  8. Nearby Pilgrimage & Heritage Circuit (Ahobilam, Yaganti, Srisailam, Mahanandi, Belum Caves)
  9. Interactive FAQ Accordion (all 7 guest policy questions)
  10. Location, Directions (15 min from Auto Nagar) & Direct Inquiry (strictly no prices displayed)
  11. Quiet Deep Pine (`#1C2422`) Footer with optional ambient nature sound toggle
- **Header Behavior**: Sticky top bar, transparent over hero; transitions after `60px` scroll to `#F8F4EF/95` with backdrop blur and subtle bottom hairline, gently shrinking in height and hiding on scroll-down / reappearing on scroll-up. Strict 3-zone contract: wordmark — 5 nav links — 1 primary CTA.

## 2. Typography
- **Display Font**: `Forum` (exact Google Fonts match to Casa Tori's display serif) — `H1`: `clamp(2.75rem, 5.5vw, 5rem)` (`80px` desktop, `50px` tablet, `10vw` mobile, `1.1` line-height); Section display: `clamp(2rem, 3.4vw, 3.125rem)`; Card headings: `28px` (`1.2` line-height).
- **Body & UI Font**: `DM Sans` (closest free Google Fonts geometric neo-grotesque match to Circular STD) — Body: `16px–17px` (`300/400` weight, `1.55` line-height); Nav/Controls: `14px` (`400`); Quiet Metadata: `12px–13px` unboxed text with `·` separators.

## 3. Color Palette (Exact Earthy Palette)
- **Warm Ivory Canvas (60%)**: `#F8F4EF`
- **Warm Sand Surface**: `#F3E8DA`
- **Deep Forest Moss (Primary Ink / Dark Band — 30%)**: `#303C39`
- **Deep Pine (Footer / Hero Scrim)**: `#1C2422`
- **Grove Canopy**: `#2C3B2D`
- **Sage Mist (Subtle Muted Accent)**: `#BDC8C4`
- **Brushed Antique Brass (10% Accent)**: `#C9A961`
- **Charcoal Ink**: `#121212`
- **Hairline Borders**: `rgba(48, 60, 57, 0.14)` on light / `rgba(248, 244, 239, 0.16)` on dark.

## 4. Imagery Style
- Architectural `border-radius: 0px` across all frames and photographic surfaces.
- Aspect ratios: `16:9` full-bleed hero & Nallamala hills panorama, `4:3` activity & suite showcases, `3:4` vertical coconut harvest editorial portrait.
- Warm golden-hour natural lighting, measured gradient scrims for `>= 4.5:1` WCAG AA text contrast, zero broken images with styled earthy fallback surfaces.

## 5. Animations & Interactions
- **Easing Curve**: `cubic-bezier(0.16, 1, 0.3, 1)` across all transitions (`150ms–200ms` routine feedback, `550ms–900ms` choreographed reveals).
- **Preloader Curtain**: Canvas drifting morning mist + cycling welcome words + upward slide-out.
- **Rolling Character Hover**: Dual-layer staggered character lift (`25ms` stagger, `550ms` settle) on navigation and CTA buttons.
- **Scroll Word/Line Reveals**: Smooth opacity + `translateY` intersection reveals.
- **Curved SVG Scroll Text**: Text path `startOffset` animated smoothly by scroll progress.
- **Luxury Rotating Seal Cursor**: Subtle circular antique-brass seal appearing over featured showcase photography on desktop pointer devices.
- **Film Grain Overlay**: Delicate `0.04` opacity tactile overlay; full `prefers-reduced-motion` compliance.

## 6. Responsive Breakpoints
- **Desktop (`>= 1024px`)**: `1140px` editorial grid, multi-column asymmetric splits (`items-stretch`), custom desktop seal cursor enabled.
- **Tablet (`768px–1023px`)**: `H1` scales to `50px`, 2-column grids adapt cleanly, single-row header.
- **Mobile (`< 768px`)**: `H1` scales via `10vw` fluid clamp, slide-out full-height drawer navigation, single-column stacking with `>= 44px` touch targets, sticky header well below `15%` viewport height.
