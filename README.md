<div align="center">

# firdausjawed.github.io

**Personal portfolio — [Firdaus Jawed](https://www.linkedin.com/in/firdaus-jawed/), Software Engineer**

A hand-written static site — four pages, shared CSS and JS. No framework, no build step, no dependencies.

[![Pages](https://img.shields.io/badge/GitHub%20Pages-live-ff2233?style=flat-square)](https://firdausjawed.github.io/)
![HTML](https://img.shields.io/badge/HTML-single%20file-white?style=flat-square)
![Deps](https://img.shields.io/badge/dependencies-0-ff2233?style=flat-square)
![Build](https://img.shields.io/badge/build%20step-none-white?style=flat-square)

<img src="preview.png" alt="Portfolio hero — Firdaus Jawed" width="100%">

</div>

---

## What this is

A portfolio built for one reader: a recruiter or hiring manager with ninety seconds and
a phone. Everything else followed from that constraint.

It covers a career across **Flipkart → Oracle → Paytm**, LLM and recommendation projects,
published technical writing, digital products, and contest results — plus a résumé that
opens in the page rather than forcing a download.

## Design decisions worth defending

**No three.js.** The hero is a rotating neural lattice — nodes and depth-faded edges —
written directly against the WebGL API in about forty lines of GLSL. Pulling 600&nbsp;KB of
library to draw points and lines would have been the easy call and the wrong one. The
whole page is one file, and it loads instantly.

**A performance budget, enforced.** The render loop is paused by an `IntersectionObserver`
the moment the hero scrolls out of view, so the GPU isn't burning cycles while someone
reads the experience section. Point count and edge count drop on narrow viewports.

**Graceful degradation, not feature detection theatre.** If WebGL is unavailable the same
lattice renders through a hand-rolled canvas-2D projection — same geometry, same maths,
no visual cliff. Every animation respects `prefers-reduced-motion`.

**Honest interaction states.** The contact form has no backend until one is configured.
Rather than faking a success message, it says so and offers to copy the message to the
clipboard. Links that aren't configured remove themselves instead of rendering as dead
anchors — a 404 in front of a recruiter is worse than an absent link.

**Depth that means something.** Card tilt, cursor-tracked glare, layered `translateZ`
parallax and a portrait on a real perspective stage with orbiting rings — all of it drops
out cleanly on touch devices, where it would only cost frames.

## Stack

| Layer | Choice |
|---|---|
| Markup & styles | Hand-written HTML + CSS, custom properties for theming |
| 3D | Raw WebGL with custom vertex/fragment shaders; canvas-2D fallback |
| Interaction | Vanilla JS — no framework, no bundler, no polyfills |
| Type | System font stacks — zero webfont latency, native rendering everywhere |
| Hosting | GitHub Pages, static |

Total payload: one HTML file, one JPEG, one PDF.

## Structure

```
.
├── index.html                 # home — hero, about, experience, previews, contact
├── work.html                  # all six capabilities + all five projects
├── writing.html               # all nine articles, grouped by topic
├── products.html              # the four Gumroad products
├── styles.css                 # shared stylesheet
├── app.js                     # shared behaviour, guarded per page
├── firdaus.jpg                # portrait, also the social-card image
├── Firdaus_Jawed_Resume.pdf   # served by the résumé viewer's download button
├── preview.png                # screenshot used in this README
└── .nojekyll                  # serve files as-is, skip Jekyll
```

## Configuration

Everything configurable lives in one block at the top of the `<script>`:

```js
var CONTACT = { email: '…', phone: '…' };
var LINKS   = { github, linkedin, medium, leetcode, resume, gumroad };
var FORM_KEY = '';        // Web3Forms access key OR Formspree URL; empty = copy fallback
```

Any value left as `''` removes its row from the contact card rather than rendering a dead
link. There is nothing else to wire.

### Contact form

`FORM_KEY` accepts either a [Web3Forms](https://web3forms.com) access key (a UUID — no
account needed, the key arrives by email) or a full Formspree endpoint URL. The provider
is detected from the value's shape. Both are safe to expose in client-side code; that is
what they are designed for.

The form carries a hidden `botcheck` honeypot, submits as JSON, surfaces the provider's
own error message on failure, and falls back to copy-to-clipboard when no key is set. It
never reports a message as sent unless the provider returned success.

## Running locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploying

Pushed to `main`, served by GitHub Pages from the repository root.
**Settings → Pages → Deploy from a branch → `main` / `(root)`.**

Because the repository is named `<username>.github.io`, the site is served at the domain
root. All asset paths are relative, so it works equally well under a sub-path or on a
custom domain via a `CNAME` file.

### After the first deploy

Social-card images must be absolute URLs — LinkedIn and X ignore relative paths when
building a link preview:

```html
<meta property="og:url"   content="https://firdausjawed.github.io/">
<meta property="og:image" content="https://firdausjawed.github.io/firdaus.jpg">
```

## Browser support

Chrome, Safari, Firefox and Edge, current and previous major versions. Verified at
1366&nbsp;px and 390&nbsp;px with zero horizontal overflow, zero console errors and zero
dead links.

---

<div align="center">

**[Live site](https://firdausjawed.github.io/)** ·
**[LinkedIn](https://www.linkedin.com/in/firdaus-jawed/)** ·
**[Medium](https://medium.com/@firdaus-jawed)** ·
**[LeetCode](https://leetcode.com/u/peplup_world/)**

</div>
