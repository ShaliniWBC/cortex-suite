# Nano Banana Image Generation Specs — Option B (Full-Bleed, No Container)

> **Purpose:** Static reference images for the Cortex Suite website icons. These will be used as visual references to then recreate as animated SVGs in code.
>
> **Workflow:** Nano Banana (static PNG) → Amp (animated SVG recreation)
>
> **Design decision:** Option B — icons float directly on the dark card surface with NO tinted background container. The icon's sci-fi glow bleeds naturally into the card, creating an immersive atmosphere.

---

## Global Design Directives

| Property | Value |
|---|---|
| **Overall aesthetic** | Sci-fi, futuristic, dark-mode, clean |
| **Background** | **Fully transparent PNG** — NO background shape, NO rounded square, NO circle behind the icon. The icon floats directly on the card surface (`#141830`). |
| **Style reference** | Think Tron Legacy UI + Westworld neural maps + Iron Man HUD iconography |
| **Render quality** | Clean vector-like edges, no photorealism, no gradients to white |
| **Glow treatment** | Soft neon bloom/glow that bleeds outward into the transparent background — this is the key design element. The glow will naturally diffuse onto the dark card surface, creating an immersive sci-fi atmosphere. |
| **Line weight** | **Medium-bold** — must be clearly legible at 64×64px display. Think 3-5px stroke weight at 512px canvas. |
| **No text** | Do NOT include any text labels in the images — icons only |
| **No containers** | Do NOT bake in any background shape (no rounded squares, no circles, no cards). Just the icon element + its glow on transparent. |

---

## TYPE 1: Product Tile Icons (×3 images)

### Shared Tile Icon Specs

| Property | Value |
|---|---|
| **Canvas size** | **512 × 512 px** (1:1 square) |
| **Display size** | **64 × 64 px** (directly on card, no container) |
| **Background** | **Fully transparent** — no shape, no fill |
| **Icon region** | Centered, occupying ~70-75% of the canvas (leave 12-15% margin for glow bleed) |
| **Glow bleed** | The soft glow around the icon should extend into the transparent margin area. This creates a natural "halo" when placed on the dark card. |
| **Format** | PNG with transparency |
| **Complexity** | Keep it simple enough to read at 64px. Max 5-7 major visual elements. No fine detail that disappears when scaled down. |

---

### 1A. Customer Cortex — Tile Icon

**Filename:** `cortex-icon.png`

**Accent Color:** Teal `#00bcd4`

**Nano Banana Prompt:**

> A sci-fi neural brain icon on a fully transparent background. 512x512 square canvas. NO background shape — just the icon floating on transparency. A stylised brain silhouette formed by bold teal (#00bcd4) circuit-board traces — horizontal and vertical lines with angular 90-degree PCB-style bends. 7 glowing teal circular nodes at trace junctions, with soft teal bloom/glow radiating outward from each node. 3 different node sizes (small, medium, large) for visual hierarchy. 2 bright white dots positioned along trace paths like data packets travelling through the network, with slight motion-blur trails. The glow from the nodes should bleed softly into the transparent background creating a natural halo. Lines vary in opacity from 0.3 to 1.0 for depth. Style: clean, vector-like, futuristic circuit-board aesthetic. NOT a realistic brain — abstract and geometric. No background shape. No rounded square. No circle behind it. No text. Teal and white only.

**Key elements to validate:**
- ✅ Transparent background — no baked-in shape
- ✅ 512×512 (1:1 square)
- ✅ 7 glowing nodes in 3 sizes
- ✅ 2 white pulse dots with motion trails
- ✅ Teal `#00bcd4` accent only
- ✅ Bold enough strokes to read at 64px
- ✅ Glow bleeds into transparent area

**What to avoid:**
- ❌ No background shape (no rounded square, no circle, no dark fill)
- ❌ No realistic brain folds/wrinkles
- ❌ No cartoon style
- ❌ No solid fills — wireframe/trace style only
- ❌ No warm colors

---

### 1B. Customer Interactions — Tile Icon

**Filename:** `interactions-icon.png`

**Accent Color:** Amber `#ff9800`

**Nano Banana Prompt:**

> A sci-fi radar convergence icon on a fully transparent background. 512x512 square canvas. NO background shape — just the icon floating on transparency. A minimal geometric human silhouette in the center — a simple glowing amber (#ff9800) circle for the head and a subtle curved line for shoulders. Around the figure, 4 concentric arc segments orbit at different angles like radar sweeps or satellite rings — bold amber lines with varying brightness. 5 small glowing amber dots spaced along the arcs like signal pulses, each with a soft amber bloom. Faint thin lines connect each dot toward the central figure suggesting convergence. 2 thin pulse rings radiate from the head like a radar ping. The glow from the arcs and dots should bleed softly into the transparent background. Style: clean, vector-like, futuristic HUD/radar aesthetic. No literal device icons (no phones, no stores, no screens, no speech bubbles). No background shape. No rounded square. No circle behind it. No text. Amber and white only. Bold enough to read at 64px display size.

**Key elements to validate:**
- ✅ Transparent background — no baked-in shape
- ✅ 512×512 (1:1 square)
- ✅ Minimal human silhouette (circle head + shoulder curve)
- ✅ 4 radar arc segments at different angles
- ✅ 5 glowing signal dots along arcs
- ✅ Convergence lines toward center
- ✅ Amber `#ff9800` accent only
- ✅ Bold enough to read at 64px
- ✅ Glow bleeds into transparent area

**What to avoid:**
- ❌ No background shape (no rounded square, no circle, no dark fill)
- ❌ No literal icons (no phones, stores, terminals, screens)
- ❌ No speech bubbles
- ❌ No detailed facial features
- ❌ No cool colors — amber and white only
- ❌ No warm brown background tones
- ❌ No 16:9 aspect ratio

---

### 1C. Transaction Categorisation (Transcat) — Tile Icon

**Filename:** `transcat-icon.png`

**Accent Color:** Westpac Red `#DA1710`

**Nano Banana Prompt:**

> A sci-fi data classification icon on a fully transparent background. 512x512 square canvas. NO background shape — just the icon floating on transparency. On the left, 4 bold red (#DA1710) parallel lines enter at slightly uneven spacing representing raw unstructured data. In the center, a glowing red hexagonal node with soft red bloom — the AI classification engine. Keep the hexagon clean and simple — no fine grid or pattern inside it. From the hexagon, 3 neatly separated, evenly-spaced lines fan out to the right representing sorted categories. Each output line ends in a small glowing rounded rectangle tag. A single bright horizontal scanning line sweeps across the hexagon with motion blur. The glow from the hexagon and tags should bleed softly into the transparent background. Style: clean, vector-like, futuristic circuit-board aesthetic. No literal icons (no shopping carts, houses, coins, dollar signs). No background shape. No rounded square. No circle behind it. No text. Red and white only. Bold strokes that read clearly at 64px display size.

**Key elements to validate:**
- ✅ Transparent background — no baked-in shape
- ✅ 512×512 (1:1 square)
- ✅ 4 input lines (uneven spacing — chaos)
- ✅ Glowing red hexagon center (clean, no internal grid)
- ✅ 3 output lines fanning out (even spacing — order)
- ✅ Rounded rectangle tags at line ends
- ✅ Scanning line with motion blur
- ✅ Red `#DA1710` accent only
- ✅ Bold enough to read at 64px
- ✅ Glow bleeds into transparent area

**What to avoid:**
- ❌ No background shape (no rounded square, no circle, no dark fill)
- ❌ No literal category icons (no carts, houses, coins)
- ❌ No dollar signs or currency symbols
- ❌ No fine grid patterns inside the hexagon
- ❌ No pie charts or bar graphs
- ❌ No cool colors — red and white only
- ❌ No 16:9 aspect ratio

---

## TYPE 2: Favicon (×1 image) — No Change

### Cortex Suite Favicon

**Filename:** `cortex-favicon.png`

> The favicon is **unchanged** from the original spec. It correctly uses a circular dark container (favicons need a solid background to be visible in browser tabs). The existing generated favicon is approved.

| Property | Value |
|---|---|
| **Canvas size** | 512 × 512 px |
| **Display size** | 16×16 / 32×32 / 64×64 px (browser tabs) |
| **Shape** | Perfect circle with solid dark `#0a0e1a` fill |
| **Design** | Simplified teal brain with 3 nodes |
| **Status** | ✅ Already generated and integrated |

---

## Colour Reference Card

```
CARD SURFACE (what the icons will sit on)
  Card background:     #141830
  Card hover:          #1a1f3a
  Page background:     #0a0e1a

PRODUCT ACCENTS (one color per icon — monochromatic)
  Cortex:              #00bcd4 (teal)
  Interactions:        #ff9800 (amber)
  Transcat:            #DA1710 (red)

HIGHLIGHTS
  White pulse dots:    #ffffff at 80-100%
  White motion trails: #ffffff at 20-40%
```

---

## Delivery Checklist

| # | Asset | Filename | Canvas | Accent | Status |
|---|---|---|---|---|---|
| 1 | Cortex Tile Icon | `cortex-icon.png` | 512×512 | Teal `#00bcd4` | 🔄 Re-generate (no container) |
| 2 | Interactions Tile Icon | `interactions-icon.png` | 512×512 | Amber `#ff9800` | 🔄 Re-generate (no container) |
| 3 | Transcat Tile Icon | `transcat-icon.png` | 512×512 | Red `#DA1710` | 🔄 Re-generate (no container) |
| 4 | Suite Favicon | `cortex-favicon.png` | 512×512 | Teal `#00bcd4` | ✅ Done |

**Total: 3 new images needed**

---

## Post-Generation: CSS Changes for Option B

When the new icons are ready, the CSS will be updated to:

```css
.product-card-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  /* No background, no border-radius — icon glow is the visual */
}

.product-card-icon img {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

/* Remove the tinted background fills */
.product-card-icon.cortex { background: none; }
.product-card-icon.interactions { background: none; }
.product-card-icon.transcat { background: none; }
```

---

## Post-Generation: Amp SVG Animation Plan

Once the static references are approved, Amp will recreate each icon as an animated SVG with:

| Animation | Technique | Products |
|---|---|---|
| Pulsing neural nodes | `<animate attributeName="opacity">` at varying frequencies (1.8s–4s) | Cortex |
| Travelling pulse dots | `<animateMotion>` along defined SVG paths | All three |
| Glowing bloom | CSS `filter: drop-shadow()` with pulse keyframes | All three |
| Radar sweep | `<animateTransform type="rotate">` on arc elements | Interactions |
| Scanning line | `<animate attributeName="x">` horizontal sweep | Transcat |
| Convergence pulse | `<animate>` opacity waves on convergence lines | Interactions |
