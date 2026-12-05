# MyRateCard Design System & Visual Specification (`DESIGN.md`)

Inspired by `nextlevelbuilder/ui-ux-pro-max-skill`, `pbakaus/impeccable`, `Leonxlnx/taste-skill`, `VoltAgent/awesome-design-md`, and `antislop`.

---

## 1. Platform Identity & Design Philosophy

- **App Chrome (Landing, Login, Dashboard, Admin):** Uses a **Clean Editorial** light surface (`#F8F7F4` warm paper background, `#FFFFFF` elevated cards, `#D4CFC4` hairlines, `#141413` ink text, `#0F5132` emerald accent). No generic blue-purple gradients, no glassmorphism blur stacked on every layer, no decorative emojis in UI copy.
- **Creator Pages (`/{username}`, `/demo`, `/{username}/print`):** Each creator selects from **10 distinct visual identities** (not merely color swaps) combining bespoke color tokens, font pairings, radius rules, shadow profiles, and hero composition (`standard`, `editorial-split`, `architectural`).

---

## 2. The 10 KOL Themes (All Verified WCAG AA >= 4.5:1 Normal Text)

| ID | Name | Mood | Niche Target | Hero Layout | Heading Font | Background | Ink | Accent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `default` | Clean Editorial | `editorial` | Default / Semua Niche | `standard` | `Plus Jakarta Sans` | `#F8F7F4` | `#141413` | `#0F5132` |
| `neobrutalism` | Bold Neobrutalism | `expressive` | Kreatif, Urban & Enerjik | `standard` | `Space Grotesk` | `#FAF8FF` | `#000000` | `#FFDB58` / `#A3E635` |
| `swiss` | Swiss Grid | `editorial` | Desain, Agensi & Profesional | `architectural` | `Space Grotesk` | `#F5F5F2` | `#111111` | `#B91C1C` |
| `noir` | Noir Luxury | `dark` | High-Fashion, Luxury & Otomotif | `editorial-split` | `Cormorant Garamond` | `#0E0D0C` | `#F5F1E8` | `#D6B46C` |
| `beauty` | Atelier Editorial | `editorial` | Beauty, Skincare & Fashion | `editorial-split` | `Cormorant Garamond` | `#FCF6F2` | `#2A1D19` | `#8F3D4B` |
| `pop` | Pastel Pop Zine | `expressive` | Gen-Z, Daily Vlog & K-Beauty | `standard` | `Space Grotesk` | `#FFF7FA` | `#1B1D4E` | `#2541B2` / `#B51D58` |
| `tech` | Obsidian Spec | `dark` | Tech, Gadget & Gaming | `standard` | `Space Grotesk` | `#0B0F17` | `#F1F5F9` | `#22D3EE` / `#34D399` |
| `food` | Warm Zine | `warm` | Kuliner, F&B & Travel | `standard` | `Fraunces` | `#FFF9EE` | `#26180F` | `#B8421B` |
| `matcha` | Matcha Studio | `warm` | Cafe, Studygram & Journaling | `editorial-split` | `Fraunces` | `#F7F4EC` | `#231F1B` | `#3B5934` |
| `wellness` | Botanical Calm | `warm` | Lifestyle, Sport & Wellness | `standard` | `Plus Jakarta Sans` | `#F3F6F1` | `#18261D` | `#2F5D46` |

---

## 3. Typography & Numeric Discipline

- **Font Stack (`next/font/google`):**
  - `--font-sans`: Plus Jakarta Sans (platform UI & modern editorial)
  - `--font-display`: Space Grotesk (geometric architectural / brutalist / tech)
  - `--font-serif`: Cormorant Garamond (editorial fashion & noir luxury)
  - `--font-editorial`: Fraunces (warm culinary & matcha studio)
  - `--font-mono`: JetBrains Mono (prices, follower counts, URLs, section indexes)
- **Tabular Prices:** Every rate, add-on fee, metric number, and estimator total uses `.tabular-price` (`font-variant-numeric: tabular-nums`) so digits align vertically across interactive pricing cards and PDF sheets.

---

## 4. Layout, Radius, Shadow & Motion Guardrails

1. **Structural Differentiation:**
   - `swiss` enforces `0px` (`rounded-none`) sharp corners, hairline `1px` `#111111` grids, and an architectural top metadata bar.
   - `beauty`, `noir`, and `matcha` use `editorial-split` hero order (copy left, photo frame right on desktop) with a subtle magazine masthead divider.
   - `neobrutalism` and `pop` use solid hard-offset shadows (`#000000` / `#1B1D4E`) with `2px` borders and crisp press feedback.
2. **Anti-Slop Dose Caps:**
   - Maximum 2 core neutrals + 1 primary accent per theme.
   - Zero decorative emojis in UI chrome, headings, or buttons (SVG icons with semantic meaning only).
   - Zero endless pulsing/floating animations; hover transitions respect `prefers-reduced-motion: reduce`.
3. **UX & Accessibility Standards:**
   - Interactive controls and CTAs maintain `min-h-[38px]` to `min-h-[48px]` touch targets.
   - Visible `:focus-visible` ring on every interactive control matching each theme's contrast.
   - Mobile horizontal rails (`ThemeShowcaseCard`, Demo theme switcher, Proof Reels, Quick Section Jump Bar) prevent vertical crowding on narrow viewports.
   - Deep-linkable demo URLs (`/demo?theme=<id>` and `/demo/print?theme=<id>`) match 1:1 with the 2-page A4 print layout.
