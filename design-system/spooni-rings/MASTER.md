# Design System Master File — Spooni Rings

> **Project:** Spooni Rings (by Szabó Ráhel)
> **Category:** Antique Silversmithing & Upcycled Handmade Jewelry
> **Theme:** Dark Luxury Vintage Craftsmanship & Alternative Boutique (Hunky Punky Budapest vibe)
> **Design Dials:** Variance 7/10 | Motion 6/10 | Density 5/10

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Background | `#0D0D11` | `--color-background` | Deep obsidian velvet canvas |
| Foreground | `#F5F5F7` | `--color-foreground` | High-contrast silver white text (16:1 contrast) |
| Surface / Card | `#15151C` | `--color-card` | Antique graphite card surface |
| Surface Elevated | `#1E1E28` | `--color-card-elevated` | Hover states, modals, popovers |
| Card Foreground | `#F5F5F7` | `--color-card-foreground` | Primary text on cards |
| Muted Foreground | `#A1A1B5` | `--color-muted-foreground` | Secondary descriptors, specs, timestamps |
| Border | `#282836` | `--color-border` | Subtle hairline borders |
| Border Glow | `#D4AF37` | `--color-border-accent` | Antique hallmark gold highlight |
| Accent / CTA | `#D4AF37` | `--color-accent` | Vintage silversmith brass & gold seal |
| On Accent / CTA | `#0D0D11` | `--color-on-accent` | Deep contrast text on accent buttons |
| Primary Silver | `#E2E8F0` | `--color-primary` | Polished sterling silver shine |
| Secondary Pewter | `#94A3B8` | `--color-secondary` | Subtle silver reflections |
| Destructive | `#E11D48` | `--color-destructive` | Warning/error states |

### Typography

- **Display & Headings:** `Playfair Display`, serif (timeless editorial, vintage silversmith elegance)
- **Body & Controls:** `Plus Jakarta Sans`, sans-serif (ultra-clean, highly legible at small sizes)
- **Hallmarks & Technical Specs:** `JetBrains Mono`, monospace (vintage stamps, sizes, mm dimensions)

Google Fonts Import:
```css
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
```

### Spacing Tokens

| Token | Value |
|-------|-------|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `32px` |
| `--space-2xl` | `48px` |
| `--space-3xl` | `64px` |
| `--space-4xl` | `96px` |

### Radius Tokens
- `--radius-sm`: `6px`
- `--radius-md`: `10px`
- `--radius-lg`: `16px`
- `--radius-full`: `9999px`

### Shadows & Glows
- `--shadow-card`: `0 10px 30px -10px rgba(0, 0, 0, 0.7)`
- `--shadow-glow`: `0 0 25px rgba(212, 175, 55, 0.15)`
- `--shadow-modal`: `0 25px 50px -12px rgba(0, 0, 0, 0.9)`

---

## Anti-Patterns & QA Gates
- ❌ No emojis as icons — use inline SVG (Lucide/Heroicons)
- ❌ No raw hex codes in component rules
- ❌ No horizontal overflow at 375px
- ❌ No scroll leakage when mobile drawer is open (`body.nav-open { overflow: hidden; }`)
- ❌ Respect `prefers-reduced-motion`
