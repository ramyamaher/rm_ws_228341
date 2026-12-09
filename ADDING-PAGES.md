# Adding a page or a project

How the site is put together, and the rules that keep it fast. Read this before adding a project, a tab or
anything that moves.

## Where things live

| What | File | Notes |
|---|---|---|
| Markup, English text | `index.html` | The only page edited by hand. |
| Styles | `assets/site.css` | Readable source. Never write a `<style>` into `index.html` by hand. |
| Scripts | `assets/app.js` | One file. It starts after the first paint, in parts separated by `await pause();`. |
| Translations | `scripts/i18n/de.json`, `fr.json`, `es.json`, `ar.json` | Keyed by the English text. |
| Strings used only by scripts | the `JS` list in `scripts/i18n/build.mjs` | So they get translated too. |

After any change:

```
node scripts/i18n/build.mjs extract
node scripts/i18n/build.mjs
```

The build must end with `Site checks: all passed`.

## Why the styles are inside every page

The build minifies `assets/site.css` and writes it into every page as `<style data-from="site.css">`.
A separate stylesheet would be shared between languages, but a first visit would have to fetch it before
drawing anything. Measured on a slow phone (Slow 4G, slowed processor), first paint was:

| Version | First paint |
|---|---|
| Styles inside the page | about 1.6 s |
| Separate shared file | about 2.6 s |

Most visitors see one page, so inside wins. Do not switch back to a linked stylesheet without measuring again.

## Rules for a new project or section

Pictures
- WebP (or SVG), with `width` and `height` set, so nothing moves when they arrive.
- Store a picture no larger than about 3 times the largest size it is shown at (phones draw 3 pixels per point).
- Pictures in a closed tab, an unshown project or a hidden box wait automatically until they are shown.
  A picture written in `index.html` inside a closed tab is written as `data-wait data-src="..."`
  instead of `src` (every tab except About is closed when the page opens), so a slow phone never fetches it early.
- The first picture of a project should be a real `<img>` in the page, not one made by a script.

Loading
- Heavy things (three.js, data, maps) load only when they come into view, through an IntersectionObserver.
  The site's IntersectionObserver reports nothing in a closed tab as visible, so nothing loads while a phone's
  row of tabs slides past it.
- Never load something just because a tab button was passed or hovered for a moment.

Movement
- An animation that runs on and on must pause off screen: add its element to the `.unseen` list in `app.js`
  (search for `unseen`). Closed tabs and unshown projects pause by themselves.
- A hint (a glow, a nudge) runs 3 times, then stops.
- A loop driven by `requestAnimationFrame` runs only while something moves, and stops when its box is
  off screen.
- Read sizes (`getBoundingClientRect`, `offsetHeight`) at most once a frame, and never right after changing
  styles in a loop. Work that a tap starts but that the tap does not need to show (measuring, sizing, starting a
  logo or a 3D model) goes into the next frame, so the tap is answered first.
- Never animate hundreds of separate elements. The Building 8 logo's 900 flickering squares are drawn on one
  canvas (its `b8` player in `app.js`); starting it went from about 330 ms to under 100 ms on a slowed phone.
  Never ask many elements `getAnimations()` or `getComputedStyle()` during a tap.
- Do not run checks after every click or key "just in case": react to what actually changed (a scroll, a size,
  a tab or project opening).

3D models
- Load on view, draw only while something moves, and call `letGo(ren, box, redraw)` after creating the renderer,
  so its graphics memory is handed back when its tab closes and taken again when it opens.
  Extended Threads is the one exception: it keeps what the visitor built.
- A model wakes for input only while its own project is the one shown and on screen; a tap in another project or
  tab must not make it draw.
- Build a model in parts with a short break between them (a few groups of pieces at a time), and compile its
  shaders with `ren.compileAsync(scene, cam)` before the first frame, so no single block passes about 50 ms.
- A hint that moves a model's slider stops for good the moment anyone touches the model.
- Draw finer than the screen (pixel ratio 3 to 4) only in a large box; a small box uses the screen's own sharpness, at most 2.

Layout
- Nothing may push the page when it opens: give boxes their size in CSS from the first frame,
  and let the script only refine it.
- Tabs: one threshold, 760px. Up to 760px they are icons, side by side in the middle, never spread over the
  width; above it they are words.

Text
- No em dash anywhere.
- Every text in English, German, French, Spanish and Arabic. French puts a non-breaking space before ":" and
  inside « ». German uses "Sie", Spanish "tú", French "on". Arabic has no vowel marks, except tanween on alif.
- No sentence repeats on the site.
- Outside links open in a new tab (`target="_blank" rel="noopener"`).

## Checking a change

- Open every tab at a computer width and at a phone width, in light and dark, and look for broken pictures.
- Measure what idles: after 6 s on each tab nothing should be laid out again or drawn
  (except what moves by choice: the About logo strip, the Extended Threads demo, the Venice plan, the museum's routes).
- Measure the first paint of a new page on a slow phone; it must not get slower.
