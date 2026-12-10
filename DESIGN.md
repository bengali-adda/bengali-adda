# Bengali Adda · বাঙালি আড্ডা — Website Design System

Brand source: [`brand/logo.jpg`](brand/logo.jpg). Every color below was sampled from that file.

---

## 1. Brand essence

**Bengali Adda (Bengali Welfare Society)** is a community space: friends and families meeting for *adda* (long, warm conversation), culture, festivals and mutual support.

The logo sets the tone:

- **Rooted and ceremonial.** The maroon-on-gold lotus mandala with *alpana* dotting borrows from Durga Puja, temple textiles and the red-and-white/gold visual language of Bengal.
- **Joyful and inclusive.** At the centre are five dancing figures in bright colors, circling the **বং** glyph. That is community, celebration, everyone in the circle.

**Personality:** warm, welcoming, festive, proud of heritage, never stiff or corporate.
**Design principle:** *a traditional frame around a joyful centre.* Keep the structure (layout, chrome, typography) in the calm maroon and gold. Use the bright festive colors sparingly, for moments of joy: highlights, illustrations, event tags.

---

## 2. Color

### 2.1 Core palette (structure)

| Token | Hex | Sampled from | Use |
|---|---|---|---|
| `--gold` | `#C4AC56` | Logo background | Signature brand surface: hero, header band, footer, section dividers |
| `--gold-light` | `#D9C88A` | Tint of gold | Hover on gold surfaces, card borders |
| `--gold-deep` | `#A97852` | Shading inside the mandala petals | Secondary ornament, muted icons on cream |
| `--maroon` | `#5C2323` | Mandala outline, badge ring (softened from `#570606`) | Primary brand color: headings, nav, buttons, text on gold |
| `--maroon-deep` | `#3E1A1A` | Darkened maroon (softened from `#3A0404`) | Button hover/pressed, footer |
| `--maroon-soft` | `#7D3530` | Lightened maroon (softened from `#7A1010`) | Links on cream, secondary headings |
| `--blush` | `#F4E8DF` | Derived (warm tint) | Soft tinted section bands and sidebar boxes, instead of maroon |
| `--cream` | `#FAF5E6` | Derived (paper) | Default page background for long reading |
| `--ink` | `#1F1410` | Derived (warm black) | Body text |

### 2.2 Festive accents (the five dancers + বং)

| Token | Hex | Figure | Suggested meaning |
|---|---|---|---|
| `--festive-red` | `#E0573F` | Red dancer, বং glyph (softened from `#DE1C10`) | Durga Puja, featured or urgent |
| `--festive-yellow` | `#F8DD1D` | Yellow dancer | Saraswati Puja, kids and education |
| `--festive-lime` | `#D7F431` | Lime dancer | Outdoor, picnics, sports |
| `--festive-cyan` | `#2CD8EF` | Cyan dancer | Music, cultural programmes |
| `--festive-magenta` | `#E438C5` | Pink/magenta dancer | Dance, women's wing, social |
| `--festive-orange` | `#ECA032` | Transition tone | Food, Poila Boishakh |

Rules for accents:
- They are seasoning. Aim for roughly **60% gold/cream, 30% maroon, 10% festive**.
- Put them **on maroon or as fills**, never as text on cream or gold (they fail contrast there, see §8).
- One accent per component. Don't line up all five except in the "five dancers" divider motif (§4).

**Eye comfort.** The logo's sampled reds are about 87% saturated, which is tiring on screen in large areas, so the maroons and festive red above are desaturated versions that keep the same hue. Use at most **one full-width maroon band per page** (plus the footer); use `.section--blush` for other tinted sections. Festive tags always take `--ink` text.

### 2.3 CSS tokens

```css
:root {
  /* core */
  --gold: #C4AC56;
  --gold-light: #D9C88A;
  --gold-deep: #A97852;
  --maroon: #5C2323;
  --maroon-deep: #3E1A1A;
  --maroon-soft: #7D3530;
  --blush: #F4E8DF;
  --cream: #FAF5E6;
  --ink: #1F1410;

  /* festive */
  --festive-red: #E0573F;
  --festive-yellow: #F8DD1D;
  --festive-lime: #D7F431;
  --festive-cyan: #2CD8EF;
  --festive-magenta: #E438C5;
  --festive-orange: #ECA032;

  /* semantic */
  --bg: var(--cream);
  --surface: #FFFDF6;
  --text: var(--ink);
  --heading: var(--maroon);
  --link: var(--maroon-soft);
  --border: var(--gold-light);
  --focus: var(--festive-cyan);
}
```

### 2.4 Dark mode (optional)

Swap roles: page `--maroon-deep`, surfaces `--maroon`, text `--cream`, headings `--gold`. Festive accents read well on maroon, so they can be used a little more freely here.

---

## 3. Typography

The site is bilingual. Bengali and Latin should feel like one family. The voice is young and approachable (Gen Z friendly): chunky rounded-grotesque headings with tight tracking, a clean geometric body, and lowercase "sticker" labels. The traditional feel comes from the colour and ornament, not from the type.

| Role | Bengali | Latin | Notes |
|---|---|---|---|
| Display / H1–H2 | **Baloo Da 2** 800 | **Bricolage Grotesque** 800, tracking −0.02em (H1 −0.035em) | Friendly, characterful, big |
| Headings H3–H4 | Baloo Da 2 700 | Bricolage Grotesque 700 | |
| Body | **Anek Bangla** 400/500 | **Plus Jakarta Sans** 400/500 | Modern, open shapes |
| UI / labels / buttons | Anek Bangla 600 | Bricolage Grotesque or Plus Jakarta Sans 700, **lowercase**, no letter-spacing | Section sub-lines are outlined pill "stickers", tilted −2deg |

All are free on Google Fonts, and all are variable fonts. Tracking and case changes never apply to Bengali: the `:lang(bn)` rule resets `letter-spacing` and `text-transform`.

```css
:root {
  --font-display: 'Bricolage Grotesque', 'Baloo Da 2', system-ui, sans-serif;
  --font-body: 'Plus Jakarta Sans', 'Anek Bangla', system-ui, sans-serif;
}
:lang(bn) {
  --font-display: 'Baloo Da 2', sans-serif;
  --font-body: 'Anek Bangla', sans-serif;
  letter-spacing: 0;
  text-transform: none;
}
```

**Scale** (1.25 ratio, 16px base): 12 · 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61px.

- Bengali needs more room: line-height **1.7** for Bengali body (1.55 for Latin), and bump Bengali body text +1px (17px).
- Don't use uppercase or letter-spacing on Bengali text; it breaks conjuncts.
- Pair headings bilingually when it helps: Bengali large, English small beneath (or the reverse), as in the logo.

---

## 4. Motifs and patterns

Drawn from the logo. Use them as quiet framing, not wallpaper.

1. **Lotus mandala.** Large, low-opacity (6–10%) maroon line art behind the hero or bleeding off a page corner. Can rotate very slowly (60s+ per turn) on the hero only, and stop under `prefers-reduced-motion`.
2. **Alpana dot borders.** A row of small maroon dots and teardrop petals, used as section dividers and card top edges. Build as an SVG `border-image` or repeating background.
3. **Petal scallop edge.** The pointed-petal outline of the mandala, used as the bottom edge of the hero or header band (an SVG mask).
4. **Concentric rings.** The badge's maroon ring with a thin gold inner ring. Use for avatars, event date badges and icon containers.
5. **Five dancers divider.** Five small dots or figure silhouettes in the five festive colors, centred on a thin gold rule. Use once or twice per page, at the most celebratory moments.

Line weight: ornament strokes 1.5–2px at 1x. Ornament is always maroon on gold or gold on maroon, never festive colors.

---

## 5. Layout

- **Grid:** 12 columns, max content width **1200px**, gutters 24px (16px on mobile). Reading width for articles: max **68ch**.
- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px.
- **Radius:** 8px on cards and inputs, 999px on pills and buttons, 50% on ring badges. The logo is round and soft, so avoid hard square corners on key elements.
- **Rhythm:** alternate section backgrounds cream → gold band → cream → maroon band, with alpana dividers between.
- **Breakpoints:** 480 / 768 / 1024 / 1280px. Mobile first.

### Suggested home page

1. **Header** on cream: logo (48–56px) left, bilingual wordmark, nav, "Join us" button, language toggle (বাংলা / EN).
2. **Hero** on gold: faint mandala behind, large bilingual title, one-line welcome, primary and secondary buttons, petal-scallop bottom edge.
3. **About / what is adda** on cream: short text and a photo in a ring frame.
4. **Upcoming events**: card grid, each card tagged with one festive accent.
5. **Five dancers divider**.
6. **Gallery**: masonry of community photos.
7. **Get involved / donate** on maroon: gold heading, cream text.
8. **Footer** on maroon-deep: logo, contact, socials, small alpana border on top.

---

## 6. Components

**Buttons**
- Primary: bg `--maroon`, text `--cream`, pill radius, 12px × 24px padding. Hover `--maroon-deep`. On maroon sections, invert to bg `--gold`, text `--maroon`.
- Secondary: transparent, 2px `--maroon` border, maroon text. Hover fills with `--gold-light`.
- Focus: 3px `--focus` (cyan) outline, 2px offset. Visible on cream, gold and maroon.

**Navigation**
- Maroon text on cream, 600 weight. Active item gets a small gold petal or dot under it.
- Mobile: full-screen maroon drawer, gold links, mandala watermark.

**Cards (events, news)**
- Surface `--surface`, 1px `--border`, 8px radius, soft shadow `0 2px 8px rgb(92 35 35 / 0.08)`.
- Top edge: 4px strip in that card's festive color, or an alpana dot row.
- Date badge: ring motif (maroon circle, gold inner ring, gold day number, cream month).

**Tags / pills**
- Festive fill with `--ink` or `--maroon` text (yellow, lime, cyan, orange). For red and magenta fills, use white or cream text and check size (see §8).

**Section headings**
- Bengali line in Baloo Da 2, maroon. English sub-line below as a lowercase outlined pill "sticker" (Bricolage Grotesque 700, 15px, tilted −2deg) in the heading colour. Short alpana flourish under it.

**Forms**
- Inputs: surface bg, 1px `--gold-deep` border, 8px radius, maroon label above. Focus ring cyan. Error text `--maroon-soft` with an icon, not color alone.

**Footer**
- `--maroon-deep` bg, `--cream` text, `--gold` headings and icons.

---

## 7. Imagery and iconography

- **Photos:** real members, warm light, festivals (Puja pandals, dhunuchi dance, sindoor khela, food, music, kids' events). Slightly warm grade to sit with the gold. Avoid cold stock imagery.
- **Frames:** circular or petal-masked crops for people; rounded rectangles for events.
- **Illustration:** flat, brushy silhouettes like the logo's dancers, in the festive colors on maroon or cream.
- **Icons:** rounded line icons (e.g. Phosphor or Lucide), 1.75px stroke, maroon. No mixed icon sets.
- **Logo use:** keep a clear space of at least 1/8 of the logo diameter. Minimum size 40px on screen. Place on gold, cream or maroon only. Don't recolor, stretch, crop the ring or add effects. A transparent-background PNG/SVG version would help; the current file has the gold background baked in.

---

## 8. Accessibility

Contrast ratios checked against WCAG 2.1 (AA: 4.5:1 normal text, 3:1 large text and UI).

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `--maroon` #5C2323 | `--gold` #C4AC56 | 5.46 | AA all text ✓ |
| `--maroon` #5C2323 | `--cream` #FAF5E6 | 11.20 | AAA ✓ |
| `--cream` #FAF5E6 | `--maroon` #5C2323 | 11.20 | AAA ✓ |
| `--maroon` #5C2323 | `--blush` #F4E8DF | 10.15 | AAA ✓ |
| `--ink` #1F1410 | `--blush` #F4E8DF | 14.97 | AAA ✓ |
| `--ink` #1F1410 | `--cream` #FAF5E6 | 16.53 | AAA ✓ |
| `--ink` #1F1410 | `--gold` #C4AC56 | 8.05 | AAA ✓ |
| `--maroon-soft` #7D3530 | `--cream` | 7.95 | AAA ✓ |
| `--festive-yellow` | `--maroon` | 8.93 | AAA ✓ |
| `--festive-lime` | `--maroon` | 9.81 | AAA ✓ |
| `--festive-cyan` | `--maroon` | 7.08 | AAA ✓ |
| `--festive-magenta` | `--maroon` | 3.30 | Large text / UI only |
| `--festive-red` | `--maroon` | 3.26 | Decorative only ✗ |
| `--festive-red` | `--cream` | 3.44 | Never for text ✗ |
| `--ink` | `--festive-red` | 4.81 | AA ✓ (tag text) |
| `--gold` | `--cream` | 2.05 | Never for text ✗ |

Other notes:
- Don't rely on festive color alone to mean an event category; add a text label or icon.
- Set `lang="bn"` on Bengali passages so screen readers and fonts switch correctly.
- Respect `prefers-reduced-motion` (stop mandala rotation, fades only).
- Ornament SVGs get `aria-hidden="true"`. The logo gets alt text: "Bengali Adda (বাঙালি আড্ডা) Bengali Welfare Society logo".
- Tap targets at least 44 × 44px.

---

## 9. Voice (short)

Friendly and familiar, like an invitation from a neighbour. Bilingual where it matters (headings, calls to action, festival names), plain English or plain Bengali for body text. Examples: "আসুন, আড্ডা দিই — Come, let's talk", "Join the family", "See you at Puja".
