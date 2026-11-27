---
name: Franciszek Wawrzeń Portfolio
description: An elegant Swiss editorial portfolio built from broad typography, restrained contrast, and precise motion.
colors:
  pale-indigo: "#e0e7ff"
  near-black: "#141414"
  contact-indigo: "#535d7a"
  footer-signature: "#cdd5f1"
  footer-shadow: "#858da9"
  footer-highlight: "#f8f9ff"
typography:
  display:
    fontFamily: "Boska, serif"
    fontSize: "clamp(4rem, 8vw, 8rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Boska, serif"
    fontSize: "clamp(2.75rem, 6vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Supreme, sans-serif"
    fontSize: "clamp(1.8rem, 4vw, 4rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Supreme, sans-serif"
    fontSize: "clamp(1rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Supreme, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  hero-navigation:
    fontFamily: "Sentient, serif"
    fontSize: "4vh"
    fontWeight: 400
rounded:
  square: "0"
  scroll-thumb: "999px"
spacing:
  page-gutter: "5vw"
  page-gutter-mobile: "6vw"
  inline-sm: "0.75rem"
  inline-md: "1.25rem"
  gap-md: "2rem"
components:
  subpage-navigation:
    backgroundColor: "transparent"
    textColor: "{colors.near-black}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "1.5rem 5vw"
  project-row:
    backgroundColor: "{colors.near-black}"
    textColor: "{colors.pale-indigo}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "1.25rem"
    height: "9rem"
  project-row-hover:
    backgroundColor: "{colors.pale-indigo}"
    textColor: "{colors.near-black}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
  home-portal:
    backgroundColor: "{colors.pale-indigo}"
    textColor: "{colors.near-black}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
    padding: "5vw"
  home-portal-inverse:
    backgroundColor: "{colors.near-black}"
    textColor: "{colors.pale-indigo}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
    padding: "5vw"
  contact-email:
    textColor: "{colors.contact-indigo}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
  about-information-row:
    backgroundColor: "{colors.near-black}"
    textColor: "{colors.pale-indigo}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "clamp(3rem, 6vw, 6rem) 5vw"
  about-information-row-hover:
    backgroundColor: "{colors.pale-indigo}"
    textColor: "{colors.near-black}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
  footer-signature:
    backgroundColor: "{colors.pale-indigo}"
    textColor: "{colors.footer-signature}"
    typography: "{typography.display}"
    rounded: "{rounded.square}"
---

# Design System: Franciszek Wawrzeń Portfolio

## Overview

**Creative North Star: "The Elegant Swiss Folio"**

The system is an elegant Swiss-style portfolio with an editorial rather than utilitarian voice. Broad Boska letterforms establish identity and pace, while Supreme keeps project details, navigation, and longer copy clear. Expansive negative space, full-bleed sections, fine rules, and a restrained pale-indigo/near-black palette let the work and typography carry the composition.

Interaction is expressed by inversion, clipping, and local letter movement rather than by adding decorative UI. Motion is smooth and physically responsive, but it remains visual: transforms, opacity, clip paths, and color changes must not displace surrounding layout.

**Key Characteristics:**

- Broad Boska editorial display type paired with Supreme body copy.
- Two-tone pale-indigo/near-black contrast with deliberate inversion.
- Flat Swiss grids organized by fine rules and generous negative space.
- Smooth transform, clip, and color motion that never shifts layout.

## Colors

The palette is deliberately narrow: cool Pale Indigo and Near Black exchange surface and ink roles, with muted indigo tones reserved for sculpted typographic relief.

### Primary

- **Pale Indigo** (`pale-indigo`): The light surface, dark-section ink, hero copy, and active inversion color.

### Secondary

- **Contact Indigo** (`contact-indigo`): A deeper indigo used for the contact address so its relief remains legible on Pale Indigo.

### Neutral

- **Near Black** (`near-black`): The primary dark surface and light-surface ink.
- **Footer Signature** (`footer-signature`): The low-contrast face color of the embossed footer wordmark.
- **Footer Shadow** (`footer-shadow`): The cool shadow family supporting raised footer relief.
- **Footer Highlight** (`footer-highlight`): The bright edge family supporting raised footer relief.

### Named Rules

**The Inversion Rule.** Interactive rows and portal reveals swap Pale Indigo and Near Black instead of introducing a third interaction color.

## Typography

**Display Font:** Boska (with serif fallback)<br>
**Body Font:** Supreme (with sans-serif fallback)<br>
**Localized Hero Navigation Font:** Sentient (with serif fallback)

**Character:** Boska supplies the expressive editorial breadth; Supreme supplies compact, neutral reading clarity. Sentient is an existing localized voice for the two links over the photographic hero, not a replacement body family.

### Hierarchy

- **Display** (500, `clamp(4rem, 8vw, 8rem)`, 0.9): Major section titles and broad portal labels; individual page treatments may use nearby fluid scales already implemented.
- **Headline** (500, `clamp(2.75rem, 6vw, 6rem)`, 0.9): About-row headings and other large secondary editorial statements.
- **Title** (500, `clamp(1.8rem, 4vw, 4rem)`, 1): Project names in Supreme, keeping the list informational despite its large scale.
- **Body** (400, `clamp(1rem, 1.5vw, 1.25rem)`, 1.6): Descriptions and longer reading copy, generally constrained to 56–64 characters per line where the implementation provides a measure.
- **Label** (400, `0.875rem`): Footer metadata, item indices, and compact supporting information.

### Named Rules

**The Two-Voice Rule.** Boska carries expressive identity and scale; Supreme carries body copy, metadata, and interface clarity. Sentient remains a localized hero-navigation accent.

## Layout

The portfolio uses full-bleed sections rather than a centered max-width container. The recurring desktop page gutter is 5vw; at 700px and below, primary sections use a 6vw gutter. Large vertical padding is fluid, usually expressed with `clamp()` so editorial spacing grows with the viewport.

Desktop compositions favor paired columns: the home portals divide into two equal halves, the about introduction uses a 1.2fr/0.8fr split, and about information rows use a 0.75fr/1.25fr split. Project summaries use four columns for title, stack, year, and arrow. At 700px and below, portals and about content collapse to one column, while project metadata and the arrow reorganize into a compact two-column grid without changing the reading order.

Viewport-height staging is intentional. The hero fills at least 100svh, the contact page fills 100svh, and the about introduction reserves 64svh on desktop and 72svh on mobile. Generous empty regions are part of the hierarchy, not unfinished space.

## Elevation & Depth

The system is flat and border-led by default. Depth appears only as typographic relief on the contact address and footer signature, as a subtle glow on the custom project scrollbar thumb, and as atmospheric shading over the hero image and between major home sections. Structural rows and navigation do not use card shadows.

### Shadow Vocabulary

- **Contact Letterpress:** Paired light and dark one-pixel shadows create a restrained inset/raised ambiguity on the address.
- **Footer Emboss:** Four cool light/dark shadows make the footer signature appear pressed or raised from the Pale Indigo surface.
- **Scroll Thumb Glow:** A small indigo glow grows on hover or focus-within to reveal the custom scrollbar without changing its track geometry.

### Named Rules

**The Flat-By-Default Rule.** Structural surfaces remain flat and border-led; relief is reserved for the contact address, footer signature, and scroll thumb.

## Shapes

The dominant form language is square and rectilinear. Sections and interactive rows meet edge-to-edge, dividers are one-pixel strokes in the current text color, and arrows use square line caps and miter joins. The only strongly rounded recurring form is the narrow project scrollbar thumb (`999px` radius); it is a functional exception, not a general card or control style.

## Components

### Subpage Navigation

The subpage navigation is a quiet two-ended line: a Boska nameplate on the left and compact Supreme links on the right. It uses a 5vw desktop gutter and a 6vw mobile gutter. The current page is marked with a one-pixel underline; keyboard focus uses a two-pixel current-color outline offset by 0.45rem.

### Selected Project List

Project rows are flat, ruled editorial entries on Near Black. Each row has a minimum height of 9rem, a large Supreme title, compact stack/year metadata, and a thin northeast arrow. Hover and keyboard focus invert the entire row to Pale Indigo/Near Black, reveal the description through max-height and opacity, and translate the arrow by 0.35rem on both axes. The transitions are smooth and do not alter the position of neighboring sections.

When the list exceeds four entries, it becomes internally scrollable at a 36rem maximum height. The native scrollbar stays hidden and a two-pixel custom track with a five-pixel pill thumb communicates progress; hover or focus-within widens the thumb to 12px without changing the track or list width.

### Home Portals

The two home portals are equal editorial fields on Pale Indigo, set in uppercase Boska. A Near Black inverse layer expands from the center with a circular `clip-path` over 880ms. The reveal changes only clipping and color; the base label remains in place. At 700px and below the portals stack, each with a 15rem minimum height.

### Contact Email Link

The contact address is a single centered Boska link on Pale Indigo, colored Contact Indigo and given restrained letterpress depth. On fine pointers, individual characters move, rotate, and scale toward the cursor with GSAP, then return smoothly. The characters remain inline and the animation uses transforms, so the address never reflows.

### About Information Rows

About rows pair a large Boska heading with Supreme body copy across a two-column grid, separated by one-pixel rules. Hover and keyboard focus invert Pale Indigo and Near Black over 360ms. Mobile rows become a single column with a 24rem minimum height and a 2rem internal gap.

### Footer Signature

The home footer centers an oversized Boska signature on Pale Indigo, using Footer Signature color plus paired cool highlights and shadows for an embossed finish. A compact Supreme copyright line sits below it. On mobile the signature scale tightens but the centered hierarchy remains.

## Do's and Don'ts

### Do:

- **Do** keep Pale Indigo and Near Black as the dominant surface/ink pair and use inversion for interactive emphasis.
- **Do** use Boska for expressive names and headings, and Supreme for sustained reading, project details, and metadata.
- **Do** preserve full-bleed sections, fine rules, broad type, and generous negative space as the core Swiss editorial grammar.
- **Do** honor keyboard focus and reduced-motion treatments alongside pointer interactions.

### Don't:

- **Don't** introduce rounded cards or pill controls; the only pill-shaped element in the incumbent system is the project scrollbar thumb.
- **Don't** use Boska for paragraphs or metadata; keep sustained reading and interface copy in Supreme.
- **Don't** animate dimensions or document flow. Use transforms, opacity, clip paths, and color so motion does not shift layout.
- **Don't** add ornamental color beyond supporting tonal relief; the palette stays restrained.
