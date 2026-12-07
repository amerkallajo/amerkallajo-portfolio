# Animation Lab

The comparison lives at [`/portfolio/animation-lab/`](https://amerkallajo.github.io/portfolio/animation-lab/) with `?variant=a`, `?variant=b`, and `?variant=c`. The English and German versions live under `/portfolio/en/animation-lab/` and `/portfolio/de/animation-lab/`. Pages emits an HTML entry with `noindex,nofollow` for each language and leaves the lab out of the sitemap. The lab route loads its own JS and CSS. It renders the production Hero with an alternate artwork slot. The default Hero artwork was Signal Terrain at the time; since 2026-12-07 it is Ink Bloom from [Animation Lab 2](ANIMATION_LAB_V2.md).

## References and implementation

The demos, pinned source files, and original license files below were reviewed before implementation. All three are permissive for commercial use and modification. The implementations use the techniques as references. All scene code, geometry, SVG paths, gradients, colors, and timing are original to this repository. No upstream dependency, photo, texture, font, or other demo asset is distributed in the lab.

| Variant | Official demo | Pinned code and original license | Portfolio adaptation |
| --- | --- | --- | --- |
| A · Lightwell | [Three.js PointLight ShadowMap](https://threejs.org/examples/webgl_shadowmap_pointlight.html) | [r180 example](https://github.com/mrdoob/three.js/blob/r180/examples/webgl_shadowmap_pointlight.html) · [MIT](https://github.com/mrdoob/three.js/blob/r180/LICENSE) | Reimplemented the lit-geometry and projected-shadow idea in Canvas 2D with a perspective camera, face gradients and layered shadow projections. The camera settles as an architectural gate assembles over a plinth. The final light emphasizes the opening. The source demo uses a procedural texture which is unused here. |
| B · Signal Trace | [Scanlines](https://collidingscopes.github.io/scanlines/) | [`4131560` main.js](https://github.com/collidingscopes/scanlines/blob/41315602d746aef7bb8f067e75159303c9c60be5/main.js) · [MIT](https://github.com/collidingscopes/scanlines/blob/41315602d746aef7bb8f067e75159303c9c60be5/LICENSE.txt) | Replaced the reference’s continuous image-edge scanner with a deterministic field of particles that converge on an authored route in less than three seconds. No photos, edge detection, video export, or demo dependencies. |
| C · Layered Reveal | [Vivus](https://maxwellito.github.io/vivus/) | [v0.4.6 vivus.js](https://github.com/maxwellito/vivus/blob/v0.4.6/src/vivus.js) · [MIT](https://github.com/maxwellito/vivus/blob/v0.4.6/LICENSE) | Applied the stroke-dash reveal to original construction paths using normalized SVG path lengths and CSS. Staggered SVG plates, a paper shadow, and an artwork wipe then resolve into a small interface composition. The reference illustrations are unused. |

The original reference notices are preserved under [animation-lab/licenses](animation-lab/licenses/).

## Visual assets and fonts

- The scenes use procedural artwork created in this repository. The proof cards retain the portfolio’s existing project screenshots. No visual assets from the reference demos are included.
- Artwork contains no text or fonts. The surrounding Hero reuses its existing fonts. Alexandria Variable 5.3.0 and Space Grotesk Variable 5.3.0 ship under SIL OFL 1.1, verified independently in their installed Fontsource license files. The [Alexandria notice](animation-lab/licenses/Alexandria-OFL.txt) and [Space Grotesk notice](animation-lab/licenses/Space-Grotesk-OFL.txt) are preserved here. [Alexandria project](https://github.com/Gue3bara/Alexandria) · [Space Grotesk project](https://github.com/floriankarsten/space-grotesk)

## Playback and checks

The comparison links restart the selected scene. Animation starts when the artwork enters the viewport and stops at its final frame. With reduced motion or unavailable animation APIs, the final frame is drawn directly. A and B have SVG fallbacks for unavailable Canvas 2D. C uses the same SVG as its still frame.

Run `npm run check`, `npm run build:pages`, and `npm run test:browser`. Browser tests check all three direct links at desktop and mobile dimensions, reduced motion, unavailable Canvas, layout stability, language navigation, and lab bundle isolation on the homepage.
