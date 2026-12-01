# Glass — Apple's Liquid Glass, in code

**Index** — Gate · Material · Bevel · Layers · CSS path · Shader path · SVG path · Library · Traps · Proof · Routes · Done. Read the sections the routing row names, not the file.

Read when the request names glass, frosted glass, Liquid Glass, iOS 26 or macOS Tahoe material, a translucent bar, sheet, card or lens, or "make it look like Apple". This file exists because the common answer is wrong: `backdrop-filter: blur()` over a flat page, called Apple glass, with no bend at the rim, no light on the edge and no backdrop to bend. Glass is a material with three optical jobs — bend, frost, light — and the CSS blur does one of them.

## Gate

Five answers, one line each, before the first line of CSS:

| Ask | Answer by naming |
| --- | --- |
| What is behind the glass? | the picture, video, map or scrolling content, and the element that carries it |
| Can those pixels be read? | same origin, or CORS with `crossOrigin="anonymous"`; an unreadable backdrop cannot be bent |
| Which material? | `clear` over media, with bold content only; `regular` wherever body text must read |
| Which path? | CSS frost, an SVG displacement, a WebGL shader, or a library — one, named, before code |
| What is the fallback? | the opaque panel for `prefers-reduced-transparency`, no WebGL 2, no `backdrop-filter` |

No backdrop, no glass. A translucent panel over a white page is a grey rectangle with a border, and no amount of blur fixes it: change the page first — a photo, a video, a map, or content that scrolls under the surface.

## Material

Apple's material is four properties at once. Drop one and it reads as a plastic card.

| Property | What it is | What reads real |
| --- | --- | --- |
| Bend | the rim refracts the backdrop, compressed toward the edge | bevel 8–20 px, the displacement peaking at the rim and reaching zero inside the bevel |
| Frost | a Gaussian over the backdrop, not a flat blur | 16–28 px, then `saturate(150–200%)` — glass is more saturated than the page, not less |
| Light | a fine specular line on the rim and a glow inside it | 1 px line at 0.5–0.8 alpha, key light upper-left, a weaker fill lower-right |
| Body | a tint that also carries text contrast | 0.08–0.18 alpha of the surface colour, or the accent for a tinted state |

Frost without bend is 2014 vibrancy; bend without frost is a lens; both without light are an outline. The light is what tells the eye the edge is a solid.

| Knob | What it moves | Range |
| --- | --- | --- |
| bevel width | how much of the surface is edge | a share of half the shorter side; 1 makes a dome — a lens |
| bend strength | how far the rim pulls the backdrop in | 0.1–0.5 of the bevel; below 0 squeezes, as a magnifier does |
| dispersion | how far the rim splits colour | 0 off, 1 visible — past 1 is a rainbow, not light |
| blur radius | the frost | 16–28 px; more and the content behind stops being recognisable |
| rim shine | the specular strength | 0.4–0.9; at 1 the edge clips to white on a bright backdrop |

**Weight carries hierarchy, and size carries weight.** A sidebar or a sheet is a heavier material than a chip: more blur, a deeper shadow, a darker tint. A light translucent surface never sits on another — depth reads as fog. A modal pairs its glass with a scrim that dims and pushes the page back; a parallel panel offsets without one and lets the page keep scrolling. Floating chrome over scrolling content takes a soft fade where they meet, not a 1 px divider. The surface also *arrives* as material: blur and scale animate together, never a plain fade.

## Bevel

The bend is one function, and it is the whole difference between glass and frost. For a point `d` px inside the edge, as a share `x = 1 - d / bevel` of the bevel's width, the backdrop shows what lies `bend · (1 - √((2 - x) · x))` px further in, along the inward normal. Max at the rim, zero at the bevel's inner edge — a quarter-round lip, not a blur.

In the surface's own pixels, with `inward` the unit normal toward the centre, and the three reads the dispersion — red travelling furthest, blue least:

```glsl
float x = clamp(1.0 - edgeDistance / bevel, 0.0, 1.0);
float lip = 1.0 - sqrt((2.0 - x) * x);
vec2 bent = vUv + inward * bevel * strength * lip;

vec3 glass = vec3(
  frost(bent + inward * lip * dispersion * 1.0).r,
  frost(bent).g,
  frost(bent - inward * lip * dispersion * 0.5).b);
```

- **The shape is the border radius.** Build the rim from a rounded-box distance field, not a rectangle: the bend turns each corner, so a 24 px radius bends along a 24 px arc and a `border-radius: 50%` is a lens. `clip-path` fakes the outline and gets no bend at all.
- **The sample must be softened.** The bent read compresses texels, so frost it as you read it: nine taps a texel apart at one level of detail below native is a Gaussian, and one coarse read is a block.
- **A bevel as wide as the glass makes a dome** — the lip reaches the centre and the whole surface magnifies. That is the lens case, and it is a different component from a bar.

## Layers

Draw in this order; every one is a separate decision, not a stack of box-shadows discovered by eye.

| # | Layer | Made of |
| --- | --- | --- |
| 1 | backdrop | the marked element — image, video, canvas, or the content that scrolls under |
| 2 | frost | the backdrop, blurred and saturated |
| 3 | bend | the displaced sample inside the bevel only; the middle is untouched |
| 4 | dispersion | three per-channel offsets at the rim, or off |
| 5 | tint | the body colour, translucent |
| 6 | specular | a 1 px lit ring and an inner glow, key upper-left, fill lower-right |
| 7 | border | 1 px at 0.12–0.25 alpha, brighter where the light hits |
| 8 | shadow | ambient plus a contact shadow, one offset downward — the surface is above the page |

Light direction is not decoration: the key comes from the upper left in both appearances, so the ring is brightest on the top-left arc and the fill lights the bottom-right more faintly. Flip it and the surface looks lit from inside.

## CSS path

The no-shader route: frost and light only, and it must be named honestly — a frosted panel, not liquid glass.

```css
.glass {
  background: rgba(255 255 255 / 0.12);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 24px;
  border: 1px solid rgba(255 255 255 / 0.18);
  box-shadow:
    inset 0 1px 0 rgba(255 255 255 / 0.55),
    inset 0 -12px 24px rgba(255 255 255 / 0.06),
    0 12px 32px rgba(0 0 0 / 0.24);
}
@media (prefers-reduced-transparency: reduce) { .glass { backdrop-filter: none; background: #f4f4f5; } }
```

- **What CSS cannot do:** `backdrop-filter` accepts filter functions, not an SVG filter, so it cannot displace the live page. There is no bend, no dispersion, and no way to make a lens; the rim is faked by the inset shadow.
- **Blur is the expensive part.** Each glass layer re-blurs everything behind it: one glass per surface, never glass inside glass, and never animate the radius — animate `transform`, `opacity` or a shadow.
- **Always `-webkit-backdrop-filter`.** Safari ships the prefixed form only, and without it the panel is a flat tint.
- **Never `background` on top of glass with alpha 1.** The frost has to show through, or the effect disappears and only the border remains.

## Shader path

The route that bends. WebGL 2, one full-surface quad per glass, the backdrop uploaded as a texture.

- **The texture is the backdrop's pixels**, not the page: `texImage2D` from the image, video or canvas, once per change — a still picture uploads once, a video once per frame, and many glasses over one backdrop share the upload.
- **Read the CSS to drive the shader.** Pull `border-radius`, the computed size, the blur radius and the tint from `getComputedStyle` so one stylesheet holds the parameters; a shader with its own private constants drifts from the rest of the design system.
- **One context, one stage.** WebGL contexts per element run out around 16; a lost context comes back as a new stage and every texture with it, and one lost twice is not asked again — fall back to the CSS path and say so.
- **Warm the shader on first draw.** WebKit prepares a program on its first draw, which can hold a frame for tens of milliseconds: draw once during idle so the first hover does not stall.
- **Cap the pixel ratio** at `min(devicePixelRatio, 2)` and size the render target to the surface, not the page.

## SVG path

The middle route, for a static backdrop on a page that cannot ship a shader:

- Displace a **copy** of the backdrop — `feImage` of the same source, then `feDisplacementMap` — and composite it under the frost. A filter on the live page bends the page's own rendering, not the media, and is not what glass does.
- Build the displacement map from the rounded-box distance field: `R` and `G` carry the inward normal scaled by the lip, so the same profile as § Bevel drives it. A radial gradient map gives a dome, not a rim.
- Chromatic dispersion is three displacement filters at three scales, one per channel, recombined — three times the cost of one, so only on a hero surface with a still backdrop.
- Cost is per frame: an SVG filter over a large area re-renders on any change behind it. If the backdrop moves, this path drops frames; use the shader path or leave the frost.

## Library

When the project is React and a faithful implementation is acceptable, install one rather than writing the shader: **`glisse`** (MIT) implements exactly this material — the bevel profile, the dispersion, the frost, the specular rim — as components.

- `import { Glass } from "glisse"`; its shape comes from `border-radius`, so a circle is a lens. Props are `variant` (`regular` | `clear`), `tint`, `interactive` — nothing else.
- Mark what is behind it: `<img data-glisse-backdrop="" …>` on the image, video, canvas or container. Unmarked, only Chromium bends the live page; marked, every browser bends the same pixels.
- Do not wrap a control in `Glass` — every control is already glass. Group controls with the component made for it (`Toolbar`), never a second pane.
- Theme with the documented variables only: `--lg-glass` (tint), `--lg-blur`, `--lg-glass-bend`, `--lg-glass-depth` (bevel share; 1 is a dome), `--lg-glass-dispersion`, `--lg-rim-shine`, `--lg-fill`, `--lg-foreground`.
- It already handles `prefers-reduced-transparency`, `prefers-contrast: more` and `prefers-reduced-motion`; adding your own media queries fights it.
- The rules are the library's `skills/glisse/rules/glass.md`; the optics are its `src/internal/optics.ts`. Read the rules when using it; never copy its source into a project that is not React.

## Traps

| ID | Symptom | Fix |
| --- | --- | --- |
| GL-01 | a translucent card over a flat page, called glass | put a real backdrop behind it, or use an opaque card |
| GL-02 | `blur()` only, no bend, no light — a 2014 panel | add the rim: bevel displacement, lit ring, inner glow |
| GL-03 | `feTurbulence` noise sold as Liquid Glass | noise is not refraction; the bend is a distance-field lip (§ Bevel) |
| GL-04 | glass over glass, or a `Glass` wrapping a control | one pane per surface; group with a toolbar, not a second pane |
| GL-05 | a blur radius animated on hover | animate `transform` or a shadow instead; the radius re-blurs the page each frame |
| GL-06 | small body text on `clear` glass over a busy photo | `regular` for text; `clear` only for bold labels over media |
| GL-07 | a cross-origin image behind glass, and no bend | same origin, or `crossOrigin="anonymous"` and CORS on the CDN |
| GL-08 | `clip-path` or an `overflow: hidden` wrapper for the shape | set `border-radius`; the bend follows it |
| GL-09 | Safari shows a flat tint | missing `-webkit-backdrop-filter` |
| GL-10 | the rim lit from the wrong side, or on all four edges | one key upper-left, a weaker fill lower-right |
| GL-11 | a translucent bar with no reduced-transparency branch | opaque `@media (prefers-reduced-transparency: reduce)` panel, verified |
| GL-12 | a WebGL context per card, black after a dozen | one shared stage, or the CSS path; count contexts, cap at one |

## Proof

- **Freeze by state, not time:** `?state=rest|hover|pressed|open` renders each and stops; three instants per surface.
- **Contrast measured on the real backdrop**, not on a mock: worst-case text over the busiest part of the media, 4.5:1 body and 3:1 large, read from the rendered pixels.
- **The reduced-transparency branch screenshotted** — an opaque panel, not a hidden one.
- **The fallback forced**: no WebGL 2 (`--disable-webgl`) and no `backdrop-filter` support staged, each still showing a readable surface.
- **Frame budget:** scroll and hover the surface while recording; no frame over 16 ms with the glass on screen, and `renderer.info.memory` back to baseline after ten mounts when a shader path is used.

## Routes

| Need | Depth, if installed | Never |
| --- | --- | --- |
| A React app that wants the material with no shader written by hand | `glisse` | copying its source into a non-React project |
| The technique on any stack, with the layer values | `glassmorphism` | a frosted card called Liquid Glass |
| A custom shader for the bevel, dispersion or a lens | `shader-glsl` | noise where refraction belongs |

## Done

- [ ] The gate is answered, the backdrop is real and readable, and the path is named.
- [ ] The bevel profile is the distance-field lip, the frost is saturated, and the rim is lit from one direction.
- [ ] The proof shots exist: three states, contrast, reduced transparency, and the forced fallback.

<!-- source: 0kzh/glisse (MIT) — skills/glisse/rules/glass.md and theming.md for the material, backdrop and theming rules, src/internal/optics.ts for the bevel profile, dispersion, frost taps and rim light, src/glass.tsx for the component surface; iart-ai/web-animation-skills glassmorphism for the CSS frost and its limits; distilled, not copied -->
