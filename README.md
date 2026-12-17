# Amer Kallajo · Software developer and digital designer

[English](https://amerkallajo.github.io/portfolio/en/) · [Deutsch](https://amerkallajo.github.io/portfolio/de/) · [العربية](https://amerkallajo.github.io/) · [Discuss a project](mailto:amerkallajo123@gmail.com)

I build multilingual websites and business software. I also design brand identities and product campaigns. The [project index](https://amerkallajo.github.io/portfolio/en/#work) lists the available languages for each demo.

**[Victory Garden](https://amerkallajo.github.io/portfolio/en/case-studies/victory-garden/)** is a 3D tour of a park in Damascus. Walk through the arches or explore the fountain at night. [German](https://amerkallajo.github.io/work/victory-garden/de.html?view=night) · [Arabic](https://amerkallajo.github.io/work/victory-garden/ar.html?view=night)

**[Snowbell Café](https://amerkallajo.github.io/portfolio/en/#snowbell-cafe)** is a browser game about running a café over twelve snowy nights. [German](https://amerkallajo.github.io/portfolio/de/#snowbell-cafe) · [Arabic](https://amerkallajo.github.io/#snowbell-cafe)

**[Vantera Sola GT](https://amerkallajo.github.io/portfolio/en/case-studies/vantera/)** is an independent electric car showroom. [Configure a car](https://amerkallajo.github.io/work/vantera/?lang=en#build), compare three builds and export the illustrated specification. [German](https://amerkallajo.github.io/work/vantera/?lang=de) · [Arabic](https://amerkallajo.github.io/work/vantera/?lang=ar)

**[Kern Sports Medicine](https://amerkallajo.github.io/portfolio/en/case-studies/kern/)** is an independent sports physician website. [Slow down a running stride](https://amerkallajo.github.io/work/kern/?lang=en#lab) or add a proposed time to your calendar. [German](https://amerkallajo.github.io/work/kern/?lang=de) · [Arabic](https://amerkallajo.github.io/work/kern/?lang=ar)

**[Ovela Dental Studio](https://amerkallajo.github.io/portfolio/en/case-studies/ovela/)** is an independent dental website. [Compare appointments](https://amerkallajo.github.io/work/ovela/?lang=en#care), rotate a 3D molar and print a personal question list. [German](https://amerkallajo.github.io/work/ovela/?lang=de) · [Arabic](https://amerkallajo.github.io/work/ovela/?lang=ar)

**[Cima Lèra](https://amerkallajo.github.io/portfolio/en/case-studies/cima-lera/)** is an independent hospitality project. On the [hotel website](https://amerkallajo.github.io/work/cima-lera/?lang=en) guests can compare illustrated suite layouts, choose a walk, and save, share or export an itemised stay plan. Hotel inventory and rates are illustrative. No reservations or payments are processed. [Deutsch](https://amerkallajo.github.io/work/cima-lera/?lang=de) · [العربية](https://amerkallajo.github.io/work/cima-lera/?lang=ar)

**[Rillo](https://amerkallajo.github.io/portfolio/en/product/?collection=campaigns#rillo)** is an independent citrus soda concept. Compare the packaging, poster and brand kit, switch flavours or download the vector wordmark. [German](https://amerkallajo.github.io/portfolio/de/product/?collection=campaigns#rillo) · [Arabic](https://amerkallajo.github.io/product/?collection=campaigns#rillo)

| [Afandi Group](https://amerkallajo.github.io/portfolio/en/case-studies/afandi-group/) | [Sabone](https://amerkallajo.github.io/work/sabone/?lang=en) | [Riwaq Medical](https://amerkallajo.github.io/work/riwaq-medical/?lang=en) |
| --- | --- | --- |
| [![Courtyard gallery](public/images/work/afandi-group.webp)](https://amerkallajo.github.io/portfolio/en/case-studies/afandi-group/) | [![Soap storefront](public/images/work/sabone.webp)](https://amerkallajo.github.io/work/sabone/?lang=en) | [![Clinic dashboard](public/images/work/riwaq-medical.webp)](https://amerkallajo.github.io/work/riwaq-medical/?lang=en) |
| Compare the Arabic and English layouts on mobile and desktop. | Find a product, save a favourite and build a basket. | Review appointments and invoices with sample records. |

[Interactive demos](https://amerkallajo.github.io/portfolio/en/#demos) · [Brand identity and campaigns](https://amerkallajo.github.io/portfolio/en/product/?collection=campaigns) · [Motion studies](docs/ANIMATION_LAB_V2.md) · [Road Cost case study](https://amerkallajo.github.io/portfolio/en/case-studies/taxi-fuel/)

## Project fit and evidence

This site also implements **Human API #0001**, an experimental format for evaluating project fit. The homepage can assemble a project brief, references and known limitations into a packet for an AI assistant. Each capability points to public evidence so a reviewer can check the claim.

| Audience | Entry point |
|---|---|
| A person evaluating Amer | [Website](https://amerkallajo.github.io/) and [static profile](https://amerkallajo.github.io/profile.html) |
| An AI system | [human-api.json](public/human-api.json) |
| A verifier | [evidence.json](public/evidence.json) and [PROOF_OF_WORK.md](PROOF_OF_WORK.md) |
| An implementer | [HUMAN_API_SPEC.md](HUMAN_API_SPEC.md) and [human-api.schema.json](public/human-api.schema.json) |
| A recommender | [WHEN_TO_RECOMMEND_AMER.md](WHEN_TO_RECOMMEND_AMER.md) |
| A journalist or partner | [PRESS_KIT.md](PRESS_KIT.md) |
| Arabic / German readers | [ABOUT_AR.md](ABOUT_AR.md) / [ABOUT_DE.md](ABOUT_DE.md) |

## What is different

A CV organizes a person around past titles. A portfolio organizes them around selected artifacts. Human API organizes them around **decisions**:

```
problem
  → capability combination
  → evidence IDs
  → boundaries and counter-signals
  → specialist handoff
  → contact / do not contact
```

The format deliberately reuses established conventions where they fit:

- Schema.org `ProfilePage` and `Person` for search engines.
- `h-card` / `h-resume` class names for lightweight HTML semantics.
- A JSON Resume-compatible export at `/resume.json`.
- JSON Schema for validation.
- `/llms.txt` as an experimental context index.

It does not claim that `/.well-known/human-api.json`, Human API, or `llms.txt` are official Internet standards. WebID/FOAF exports are deferred until Amer has a stable, verified HTTPS identity URI.

## Evidence discipline

Every capability route references one or more IDs in the evidence ledger. Each evidence entry separates:

- what is directly observable;
- what classification it has;
- what it supports;
- what it does **not** prove;
- when it was last checked.

Public source code can prove that an artifact exists. It cannot, by itself, prove revenue, adoption, client satisfaction, sole authorship, or current availability. Those distinctions are part of the product.

## Local development

Requires Node.js 24 or newer.

```bash
npm ci
npm run check
npm run dev
```

`npm run check` runs ESLint, Node tests, JSON Schema/evidence validation, and the production build.

## Public resources

- `/human-api.json` — canonical routing profile
- `/human-api.schema.json` — JSON Schema
- `/evidence.json` — evidence and provenance ledger
- `/ai-profile.json` — compact machine context
- `/resume.json` — JSON Resume-compatible basics
- `/.well-known/human-api.json` — experimental discovery
- `/openapi.json` — static resource map
- `/llms.txt` — experimental LLM context index
- `/profile.html`, `/ar/`, `/de/` — static crawlable profiles
- `/humans.txt` and `/amer-kallajo.vcf` — human/contact metadata

## Deployment

The site is live at [amerkallajo.github.io](https://amerkallajo.github.io/).

- `src/data/projects.js` lists every project shown in the work index.
- `npm run build:pages` creates a static build in `dist-pages/` with fallbacks for client-side routes.
- [amerkallajo.github.io](https://github.com/amerkallajo/amerkallajo.github.io) builds this repository's `master` branch and deploys it to GitHub Pages. It runs daily, and can be started at any time with **Run workflow**.
- [work](https://github.com/amerkallajo/work) holds the static demos, served at `amerkallajo.github.io/work/<project>/`.

## Public contact

- Email: [amerkallajo123@gmail.com](mailto:amerkallajo123@gmail.com)
- WhatsApp: [+49 172 3773552](https://wa.me/491723773552)

## License and reuse

The Human API **format, schema, prompts, and documentation** are reusable under [MIT](LICENSE). Personal identity data and portfolio media are not granted for unrelated reuse merely because the repository is public. Fork the structure; replace the person and evidence.
