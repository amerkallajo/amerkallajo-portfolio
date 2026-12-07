# Animation Lab 2

The second round lives at [`/portfolio/animation-lab-v2/`](https://amerkallajo.github.io/portfolio/animation-lab-v2/) with `?variant=a`, `?variant=b` and `?variant=c`. English and German versions live under `/portfolio/en/animation-lab-v2/` and `/portfolio/de/animation-lab-v2/`. Like the first lab, each language gets its own Pages entry with `noindex,nofollow`, and the lab is left out of the sitemap. It renders the production Hero with an alternate artwork slot.

**Decision (2026-12-07):** A, Ink Bloom, was chosen and now replaces Signal Terrain in the homepage Hero (`src/pages/Portfolio/InkBloomArtwork.jsx`). The shared scene code moved to `src/scenes/` (`inkBloom.js`, `glKit.js`, `SceneStage.jsx`, `useReveal.js`); the homepage still-image fallback is `public/images/hero/ink-bloom.webp`. B and C stay in the lab only.

Round one (Lightwell, Signal Trace, Layered Reveal) was turned down. Round two avoids its ideas: no structure that assembles, no particle chart or route, no interface layers snapping together, and nothing circling an element.

## The three studies

| Variant | Moment | Final frame |
| --- | --- | --- |
| A · Ink Bloom | Two jets of ink, acid and moss, collide mid-frame; vorticity curls them; damping slows the flow to a stop. | A glossy marble of acid and moss ink with a pale wisp at the base. |
| B · Coral Growth | Gray-Scott reaction-diffusion grows rings from staggered seeds; the rings branch, meet and lock into a labyrinth. | An embossed acid reef that fills the frame and fades at the edges. |
| C · Liquid Chrome | Three drops of acid-tinted liquid metal fall into a pool, each throwing up a crown of beads; a jet rises and pinches off droplets. | The pool, the jet and a droplet frozen at the top of its leap. |

Each scene starts from nothing when it is chosen and on screen, runs once (A 2.6 s, B 4.2 s, C 3.4 s) and holds its last frame. There is no loop and no play control. Simulation steps are tied to elapsed progress, not frame rate, so every device ends on the same frame. With `prefers-reduced-motion`, the final frame is computed and drawn straight away. Without WebGL, a still of the final frame (`public/animation-lab-v2/{a,b,c}.webp`, rendered from the scenes themselves) is shown instead.

The lab page and each scene are separate chunks loaded only on the lab route; three.js (about 138 kB gzipped) is only fetched for variant C. Now that Ink Bloom is on the homepage, its scene ships in the main bundle; browser tests check that the homepage and the first lab request none of the other lab chunks (the lab page, Coral Growth, Liquid Chrome).

## Sources, versions and licences

Every candidate's official demo, source and licence file was opened before use. All three sources allow modification and commercial use.

| Variant | Official demo | Pinned source | Licence | What was used, what changed |
| --- | --- | --- | --- | --- |
| A | [WebGL Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/) | [`a2d2929` script.js](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/a2d292931f19d9b3b9f564e23e6c32729d2121c3/script.js) | [MIT](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/a2d292931f19d9b3b9f564e23e6c32729d2121c3/LICENSE), © 2017 Pavel Dobryakov | Used directly: the splat, advection, divergence, curl, vorticity, pressure, gradient-subtract, bloom and display shaders, and the WebGL context, format and framebuffer helpers (`glKit.js`). Changed: scripted deterministic jets instead of pointer input, a fixed time step, the portfolio palette, velocity damping that brings the ink to rest, no sunrays, no dithering texture, no analytics or GUI. |
| B | [Reaction diffusion (Gray-Scott)](https://pmneila.github.io/jsexp/grayscott/) | [`09dca94` grayscott/index.html](https://github.com/pmneila/jsexp/blob/09dca9404667417201017501498f2833622e51d3/grayscott/index.html) | [BSD-3-Clause](https://github.com/pmneila/jsexp/blob/09dca9404667417201017501498f2833622e51d3/LICENSE), © 2012-2015 P. M. Neila | Used directly: the Gray-Scott update shader (diffusion rates 0.2097 and 0.105, the five-point Laplacian, the feed and kill terms, the 0.9 seed value). Changed: raw WebGL instead of three.js r50, staggered scripted seeds instead of mouse brushes, the "coral" feed/kill pair with finer branching at the edges, a fixed step budget, a new embossed display shader in the portfolio palette. |
| C | [three.js marching cubes](https://threejs.org/examples/webgl_marchingcubes.html) | [r187 example](https://github.com/mrdoob/three.js/blob/r187/examples/webgl_marchingcubes.html), [`MarchingCubes.js`](https://github.com/mrdoob/three.js/blob/r187/examples/jsm/objects/MarchingCubes.js) and [`RoomEnvironment.js`](https://github.com/mrdoob/three.js/blob/r187/examples/jsm/environments/RoomEnvironment.js), npm `three@0.187.0` | [MIT](https://github.com/mrdoob/three.js/blob/r187/LICENSE), © 2010-2026 three.js authors | Used directly: the `MarchingCubes` object (`addBall`, field strength and subtract, isolation 80) from the installed package, and the procedural `RoomEnvironment` for reflections. Changed: a scripted fall, crown, jet and droplet instead of orbiting blobs, no floor plane, an acid-tinted metal, the portfolio framing and lights. |

The upstream notices are preserved in [animation-lab-v2/licenses](animation-lab-v2/licenses/). `MarchingCubes.js` is itself a port of the webglsamples "blob" demo and ships inside three.js under the MIT licence above.

## Assets checked separately

- **Images and textures.** None from the demos ship. Excluded on purpose: the fluid demo's `LDR_LLL1_0.png` dithering texture (the repo states no separate licence for it), the marching-cubes example's Swedish Royal Castle cube map (a separately licensed photo set), and the cloth example's textures. The fallback stills are renders of this repository's own scenes.
- **Fonts.** The artwork contains no text. The Hero keeps Alexandria Variable and Space Grotesk Variable (SIL OFL 1.1), already documented with their notices in [ANIMATION_LAB.md](ANIMATION_LAB.md).
- **Models.** None. All geometry is procedural.
- **Shaders.** A's shaders are from the MIT fluid demo, B's update shader is from the BSD-3 jsexp demo, C uses three.js's own MIT shaders. The B and C display and lighting setups are original.

## Candidates that were not used

- **Jason Webb's reaction-diffusion playground**: the repository has no clear licence (GitHub reports `NOASSERTION`), so it was excluded.
- **three.js LightningStrike**: no longer in current three.js releases, so it was dropped before implementation.
- **The Veil**, built on the three.js r130 cloth example ([`webgl_animation_cloth.html`](https://github.com/mrdoob/three.js/blob/r130/examples/webgl_animation_cloth.html), MIT): a cloth dropping over a hidden sculpture. It was built and tested in the lab, but its final frame read as a dust sheet over furniture and lost its presence at phone size, so Liquid Chrome replaced it.

## Checks

Run `npm run check`, `npm run build:pages` and `npm run test:browser`. `tests/browser/animation-lab-v2.spec.mjs` covers every direct link at desktop and mobile sizes, a single play that holds its last frame, reduced motion, Arabic RTL with English and German, the switcher restarting each selection at a fixed frame size, the no-WebGL still, isolation from the homepage and from the first lab, and the sitemap.
