# Animation & Interaction Inventory

All animations respect `prefers-reduced-motion: reduce`.

| # | Element / Module | Trigger | Initial State | Final State | Duration / Delay / Easing | Repeat / Scroll |
|---|---|---|---|---|---|---|
| 1 | **Smooth Scroll (Lenis)** | Page scroll | Native scroll | Smooth damped scroll | Continuous lerp (`~0.1`) | Scroll-dependent |
| 2 | **Hero Display Reveal** | Initial page load | `opacity: 0`, `y: 40px` / `clip-path: inset(100% 0 0 0)` | `opacity: 1`, `y: 0`, `clip-path: inset(0)` | `0.8s`, stagger `0.12s`, `cubic-bezier(0.22, 1, 0.36, 1)` | Once on load |
| 3 | **Rolling Text Hover (`RollingTextHover_Prod`)** | Pointer hover on nav links, footer links, CTAs | Primary text line `y: 0%`, duplicate line `y: 100%` | Primary `y: -100%`, duplicate `y: 0%` (character-staggered) | `0.35s`, stagger `0.015s/char`, `cubic-bezier(0.22, 1, 0.36, 1)` | On hover/leave |
| 4 | **Client Logo Marquee** | Always running | `translateX(0%)` | `translateX(-50%)` (duplicated track) | `24s`–`30s` linear | Infinite CSS loop |
| 5 | **Editorial Text Stagger (`TextStagger_1`)** | Enter viewport (`amount: 0.25`) | `clip-path: inset(0 0 100% 0)`, `y: 24px`, `opacity: 0` | `clip-path: inset(0 0 0% 0)`, `y: 0`, `opacity: 1` | `0.7s`, line stagger `0.08s`, `cubic-bezier(0.16, 1, 0.3, 1)` | Once on scroll |
| 6 | **Project Card Parallax (`ParallaxImage_prod`)** | Scroll through card | `y: -6%` / `scale: 1.08` | `y: 6%` / `scale: 1.08` | Continuous scrub | Scroll-linked (`useScroll` + `useTransform`) |
| 7 | **Project Card Hover** | Pointer hover | Image `scale(1)` | Subtle zoom `scale(1.04)` + overlay contrast shift | `0.5s`, `cubic-bezier(0.22, 1, 0.36, 1)` | On hover |
| 8 | **Testimonial Carousel** | Click `←` / `→` buttons | Current slide `opacity: 1, x: 0` | Next slide enters `x: ±30px → 0`, `opacity: 0 → 1` | `0.4s`, `cubic-bezier(0.22, 1, 0.36, 1)` | User-triggered |
| 9 | **FAQ Accordion (`/contact`)** | Click question row | Answer `height: 0, opacity: 0` | Answer `height: auto, opacity: 1` | `0.3s`, `easeOut` | User-triggered |
| 10 | **Mobile Menu Drawer** | Click `MENU` / `CLOSE` | `x: 100%` (off-screen right) | `x: 0%` (`~87%` width `#d9ff1c` overlay) | `0.4s`, `cubic-bezier(0.22, 1, 0.36, 1)` | User-triggered |
| 11 | **Input Focus State** | Input focus | `box-shadow: none` | `box-shadow: 2px 2px 0px 0px #0f0f0f` | `0.15s` CSS transition | Focus/blur |

## Admin-Manageable Animation Settings
Administrators can safely configure (via validated presets, never arbitrary JS/CSS):
- Global animations enabled (`boolean`)
- Reduced-motion override / intensity (`standard` | `subtle` | `none`)
- Hero reveal duration & delay (`ms` bounded)
- Marquee speed (`seconds` bounded `10`–`60`)
- Scroll reveal easing preset (`expoOut` | `easeOut` | `spring`)
