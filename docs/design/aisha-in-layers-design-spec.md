# Aisha in Layers — Design Specification & Implementation Plan

**Status:** Approved desktop direction; mobile concept for review  
**Design reference:** Full Immersion — Refined, from the portfolio redesign conversation  
**Owner:** Aisha Jackson  
**Purpose:** Handoff to Claude Code or Codex in the existing personal portfolio repository.

## 1. Brief and decisions

Redesign aishaajackson.com as an expressive personal digital experience for an engineer, creative person and community builder. This is primarily a visual, structural and interaction redesign, not a rewrite of her professional history. Preserve factual content and working links until Aisha approves changes.

The site should feel like a confident editorial spread: culturally grounded, warm, intentional, expressive and easy to read. Technology is part of the identity, not the visual genre.

- **Preferred:** Full Immersion — Refined. Each perspective changes the entire page environment (header, navigation, art, content, footer), not just the hero.
- **Secondary reference:** Aisha in Layers iteration two, specifically its typography, overlapping forms, color rhythm and coordinated transitions.
- **Rejected:** Iteration three's competing elements and cross-link-heavy layouts; generic tech portfolio cards; cookbook/photography-like editorial; excessive boldness; living archive layout.
- Maintain three straightforward perspectives plus Home. Keep a single dominant visual focal point; the content should be readable and visually quieter than the art.
- No unrelated redesign, new features, publishing, or major content removal without approval.

## 2. Site architecture and user journeys

One cohesive experience with four states. The common shell remains available in all states.

| State | Headline (draft) | Content | Visual treatment |
|---|---|---|---|
| Home | Aisha / Jackson. | Short introduction; current role; three perspective links | Cream + persimmon; portrait in arched crop with overlapping forms |
| Engineer | I build / things. | Career and selected builds (two in-page controls) | Deep cobalt + warm yellow; angular Editorial Names card offset with orbital outline |
| Creative | What / if? | Personal experiments and passion projects | Rust + golden accent; "Ideas in motion" card with an arched crop; warm editorial character |
| Community Builder | We go / further. | Organizations, roles and short descriptions | Forest green + muted golden accent; Personal Imprint card with a soft curved corner |

- Masthead: recognizable AJ mark and name (returns home), LinkedIn and contact.
- Perspective navigation: three equally weighted visible choices. Active state indicated by accent underline, text treatment and accessible state, not color alone.
- Changing perspective updates the full surface, title, imagery, content and footer coherently. Navigation positions remain stable.
- Engineer has Career / Selected builds sub-navigation; Career initially selected. Default: reset to Career on new entry unless existing routing dictates otherwise.
- Use shareable state routes or hash anchors if compatible with existing hosting; preserve current URLs/anchors with aliases or redirects if needed. Browser Back/Forward should behave predictably. Static site does not need server-side routing.
- Footer: name/location and GitHub link; no extra marketing copy.

## 3. Personal design system

A small visual toolkit, not a component library product. Use CSS custom properties and a few reusable primitives instead of a complex token pipeline.

### 3.1 Color

Each perspective has a complete theme using the same semantic tokens. Approved prototype palette below. Two accent colors are slightly adjusted for small-text contrast; compare during visual review.

| Token | Home | Engineer | Creative | Community |
|---|---|---|---|---|
| canvas | #E8DFD0 | #1D3B9B | #963B2B | #344B3B |
| text | #24221D | #FFF3DB | #FFF0D9 | #FFF0DA |
| muted text | #514A40 | #E2E7FF | #F7DFCE | #E4EAD8 |
| accent | #A93622 | #F1C75F | #F5CF82 | #E2C66C |
| tonal surface | #DBCEBA | #173281 | #832F22 | #2A3F31 |
| subtle line | text at 27% opacity | text at 31% | text at 34% | text at 32% |

Original prototype accents: Home #B33C26, Creative #F2C775. Proposed accessible accents darken/lighten slightly; larger decorative forms may preserve originals. Validate foreground/background combinations including focus, hover and visited links. WCAG AA targets: at least 4.5:1 normal text, 3:1 large text and essential nontext UI.

Suggested semantic CSS variables: --aj-canvas, --aj-text, --aj-muted, --aj-accent, --aj-surface, --aj-line. Set defaults on portfolio shell and override through data-perspective="engineer" etc. Theme belongs on the outer shell: do not separately recolor each component. All headings, sections and navigation inherit theme. Avoid unexpected white/black panels; fix selector specificity rather than rely on global !important hacks. If dark mode exists, determine its relationship to these brand themes before removing it. Fixed perspective palettes are the intended initial design.

### 3.2 Typography

| Role | Typeface | Treatment |
|---|---|---|
| Display, first headline line | Barlow Condensed, 700–800 | Bold uppercase, compact; fluid 64–112px desktop, 48–72px mobile |
| Display, second headline line | Playfair Display Italic, 500 | Expressive counterpoint; roughly 76% of first-line size |
| Interface, headings, body | DM Sans, 400–800 | Clear headings; normal readable body |

- Desktop section title 32–48px, weight 800, line height 1.05; mobile 30–36px.
- Item heading 19–24px, 700–800; body 14–16px, 1.5 line height; mobile body prefers 15–16px.
- Secondary labels 11–12px, medium weight, modest tracking; never use tiny labels for essential content.
- Prefer local/self-hosted licensed WOFF2, fallback stacks and font-display: swap if compatible with repo. Load only weights/styles used. Verify fallback layout.
- Display tracking can be tight; normal text should not be. No all-caps paragraphs.

### 3.3 Layout and spacing

Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px (fluid where useful).

- Desktop: full-bleed color canvas, content max width around 1200px, page gutters ~5% (24–64px). Common header then visible perspective navigation.
- Inner spread: near 45/55 split with 5–6% gap. LEFT = title, short intro and art; RIGHT = content, top-aligned. Subtle vertical divider.
- Right side uses whitespace and fine horizontal rules, not individually boxed cards. Content remains on canvas color.
- No rigid viewport heights or internal scroll; document flows with longer content.
- Mobile (<~650px starting point): single-column document; navigation visible, shorter labels if helpful with full accessible names. Compact heading + art composition, then details. Replace vertical divider with horizontal rule. At 320px let art stack instead of overlap text. Do not simply scale down desktop.
- Tablet: adapt columns to available space; stack before content gets narrow. Test widths 320, 375, 390, 430, 768, 1024, 1440px.

### 3.4 Graphic signature and imagery

Pair of intersecting elliptical outlines is the signature motif; can become simple AJ mark, not yet a finalized logo.

- Left: large cropped orbit/shape, one accent-colored fill and fine outline, with one photo or typographic composition. Composition shifts between modes.
- Right: at most two oversized, cropped outline arcs near outer/bottom edge at ~10–25% opacity. Never cover reading area with a solid shape or high-contrast graphic.
- Home portrait is Aisha's existing portfolio portrait; reuse original local asset in repository.
- Engineer, "Editorial Names": U.S. Soccer, Warner Bros. Discovery, Nike and Oregon Labs as styled text on a cream card in the surface color. Never use or recreate company logos. Decorative for assistive technology, because the Career list names the same companies.
- Community, "Personal Imprint": "Mentorship. Representation. Access." on a surface-colored card, with the middle word in accent italic. It states values and does not repeat organization names.
- Creative, "Ideas in motion": "IDEAS" in cream and "in motion." in accent italic, on a surface-colored card with the arched crop. Staggered lines and trailing arcs suggest movement. It should read as finished artwork, not a placeholder, and may later be replaced by original artwork from personal projects.
- Typographic artwork is live HTML text in the existing display, expressive and body fonts, using only semantic color tokens. Size it relative to its frame (container units) so proportions hold at every width. All artwork shares the same frame proportions.
- No visible captions beneath artwork. Decorative images use empty alternative text.
- Do not invent a likeness or use unrelated people as Aisha.
- Future personal photoshoot: consistent crops/light, varied styling to complement perspectives. Optional post-launch enhancement.
- No unlicensed Pinterest assets, brand logos as decoration, excessive stickers, synthetic stock-photo grids or unnecessary badges.

### 3.5 Minimum reusable components

Responsibilities, not mandatory names; follow existing framework conventions and keep content separate from theme logic.

- PortfolioShell: applies active theme, layout, routes/state.
- BrandHeader: wordmark/home action + LinkedIn and contact.
- PerspectiveNav: visible accessible navigation; active underline.
- PerspectiveArt: headline, intro, visual and motif.
- PerspectiveContent: responsive reading column with subtle background arcs.
- EngineerContent: Career/Selected builds switching, career list and build links.
- CreativeContent: experiment entries and real links when available.
- CommunityContent: organizations, roles, description and links.
- Footer: stable links and identity.

### 3.6 Motion and microinteractions

Intentional change of scene, not an animation showcase.

| Event | Suggested duration | Treatment |
|---|---:|---|
| Full-canvas/theme change | 450–550ms | Smooth color interpolation |
| Art crop/shape change | 500–650ms | Coordinated transform/clip if supported |
| Content reveal | 250–350ms | Small vertical movement (6–12px), opacity; no large jumps |
| Nav underline / hover | 150–250ms | Understated feedback |

Easing starting point: cubic-bezier(.22,.75,.2,1).

One coordinated transition per selection. No autoplay, scrolling gimmicks or perpetual movement. Respect prefers-reduced-motion with immediate, legible state changes. Rapid clicks must cancel/reset motion, leaving correct content visible. Prefer CSS and native framework features; no animation dependency without demonstrated need.

## 4. Content inventory and decisions

Use repository content as source of truth. Mapping is a draft, not permission to delete, fabricate or publish.

- **Home:** concise existing bio; current Senior Software Engineer at U.S. Soccer (Soccer Services product team).
- **Engineer career:** U.S. Soccer (current), Warner Bros. Discovery, Nike, Oregon Labs and other existing relevant entries. Preserve full details as appropriate, validate dates.
- **Selected builds:** Savvix AI, SMB Benchmarking, ATL Food Resources, Spotflow. Aisha may drop two; leave unchanged until identified. Maintain https://savvix.ai/, https://benchmark.savvix.ai/, https://allisonmh.github.io/food-search-2025/, https://github.com/Spotflow-One/vue-spotflow-checkout/pull/30.
- **Creative:** Sports Experience Lab, Music Recommendation Lab, MarketLens. Personal projects in exploration, not shipped products; confirm public names and descriptions. Do not create fake links; add links when public.
- **Community:** Black Girls Code, Cool Girls, Colorwave Fellowship. Preserve verified roles/descriptions and https://blackgirlscode.com/, https://thecoolgirls.org/, https://thecolorwave.org/.
- **Contact:** existing email, LinkedIn https://www.linkedin.com/in/aishajackson and GitHub https://github.com/aishajackson. Verify repo values.

Keep identity overlap implicit in the work and voice. No Venn diagram, mandatory cross-links or redundant navigation to explain it.

## 5. Implementation plan

### Phase 0 — Repository discovery and baseline

1. Read AGENTS.md / CLAUDE.md, README, package manifest, scripts, routes, content sources, styles, build/hosting config.
2. Check git status and preserve unrelated work. Establish baseline branch/worktree with approval; take current desktop/mobile screenshots locally.
3. Run existing build/lint/test commands if available. Record pre-existing failures. Identify original portrait/assets, routes/deep links, SEO metadata and accessibility concerns.
4. Provide repo-specific plan, files likely to change, risks and pending decisions. **Stop for plan approval before implementation.**

### Phase 1 — Small design system and shell

- Implement semantic theme tokens, typography, layout primitives and motif. Scope styles; eliminate inherited black/white panels.
- Implement common navigation/footer and accessible perspective state. Keep all existing content available.
- Implement Home and one complete Engineer state first. No new dependencies unless needed.
- **Checkpoint:** local desktop + 390px mobile screenshots of Home and Engineer. Aisha checks direction.

### Phase 2 — Perspectives and content

- Add Creative and Community, their themes and art; keep reading column calm.
- Implement Career/Selected builds and verify links. Label experiments accurately.
- Apply mobile layout and tune contrast, type, spacing and circle opacity.
- **Checkpoint:** review every state at desktop/mobile. No new design concepts or features.

### Phase 3 — Motion, validation and polish

- Coordinated color/art/content transitions. Test rapid navigation and reduced motion.
- Verify keyboard/touch, focus, semantics, headings, screen reader announcements, browser Back/Forward and deep links.
- Optimize images (responsive WebP/AVIF or appropriate fallbacks, intrinsic dimensions, lazy-load nonessential imagery), fonts, title/description/Open Graph and existing SEO links.
- Run repo-specific lint, build, tests. Inspect desktop and mobile in real Chromium and Safari/WebKit if available.
- **Checkpoint:** review actual local preview before merging/deploying. No automatic production publishing.

### Phase 4 — Release (separately authorized)

Confirm final copy and imagery, remove only approved builds, check deployment path and domain. No DNS or hosting changes without separate request. Smoke-test preview and then live domain after authorized release.

## 6. Acceptance criteria

- [ ] Home and three perspectives coherent/selectable by keyboard, touch and mouse.
- [ ] Whole canvas uses selected colors; no unexpected black/cream sections.
- [ ] Desktop focal art does not cover text; right side uses subtle outlines.
- [ ] Mobile navigation visible; no clipping or horizontal overflow at 320–430px, readable body text.
- [ ] Career and Selected builds accessible; current U.S. Soccer role present; approved links retained.
- [ ] Creative experiments accurately labeled; no invented links.
- [ ] Community descriptions and links accessible.
- [ ] Active state not communicated by color alone; focus clear; touch targets at least 44×44px.
- [ ] Normal text contrast ≥4.5:1; large text and essential UI indicators ≥3:1 against actual backgrounds.
- [ ] No perpetual motion; rapid switching and reduced motion work.
- [ ] Content/links usable without hover or motion.
- [ ] Existing build/lint/tests pass or pre-existing failures documented; no unapproved deploy.
- [ ] Real-browser desktop/mobile screenshots checked; photo ownership/license and copy approved.

## 7. Initial prompt for Claude Code or Codex

Place this file in your existing portfolio repository (for example docs/design/aisha-in-layers-design-spec.md). Share screenshots of the approved **Full Immersion — Refined** desktop views and mobile concept if possible. The spec captures decisions and requirements; the screenshots provide visual reference. Do not automatically replace production architecture with prototype code.

> I am redesigning my existing portfolio to match the approved Aisha in Layers — Full Immersion design direction. Read docs/design/aisha-in-layers-design-spec.md in full and the repo's agent instructions. Check the working tree, project architecture, routes, build/test scripts, styles, assets and hosting.
>
> Complete Phase 0 only: identify how to implement the spec within the existing stack, identify files likely to change, risks to URLs/SEO/deployment/content, and missing assets or decisions. Run safe and appropriate baseline checks. Do not rewrite content, replace architecture, install unnecessary libraries, commit, push or deploy.
>
> Produce a phased implementation plan mapped to the acceptance criteria. Recommend small reviewable changes, with the first implementation checkpoint being Home + Engineer (desktop and mobile). Stop for my approval before modifying the implementation.

## 8. Open decisions / assumptions

- Final verbatim copy and which builds to retain are pending; visual redesign can proceed with existing content.
- Visual signature is a working motif, not approved standalone logo.
- No illustrative photography remains. The Creative artwork may be replaced when personal projects have their own visuals. Photoshoot can happen later.
- Final mobile layout and type scale require real-browser review. Mobile concept is a design aid, not verified production responsive behavior.
- Repository stack, hosting and implementation details have not been inspected in this design phase. Phase 0 resolves these before coding.
