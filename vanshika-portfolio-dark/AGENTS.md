# Instructions for AI agents

Personal portfolio of Vanshika Batham, a final-year computer science student applying for software jobs. This is the Dark version, "House lights down". Read `HANDOFF.md` for the full spec; this file has the rules.

## Stack
- Static HTML, CSS and plain JavaScript. No build step, no package.json, no framework, no modules. Keep it that way unless Vanshika asks to move.
- One library: Motion 12.43.0 in `js/vendor/motion.js`, available as `window.Motion` and aliased to `M`. Don't edit it.
- Run: open `index.html`, or `python -m http.server` in this folder.
- Hosting: Vercel deploys the `main` branch. Preset "Other", no build command. Keep all paths relative, so subfolder hosting works too.

## Where things are
| File | Role |
|---|---|
| `index.html` | All content |
| `css/dark.css` | All styles. Tokens in `:root`, then sections in page order, then "Delight" (effects), then breakpoints |
| `js/skills.js` | `SKILLS`, the source for the skills section |
| `js/icons.js` | `ICONS`, `icon(name)`, `fillIcons(root)`. Usage: `<i data-icon="react"></i>` |
| `js/karigar.js` | `KARIGAR` (drawn screens), `SHOTS` (real screenshots), `drawPhone(el, name)` |
| `js/common.js` | `$`, `$$`, `still` (reduced motion), menu, active nav link, reveals, `note(text)` |
| `js/dark.js` | Section behaviour. Must work without the Motion library |
| `js/motion.js` | `lively`, `mouse`, `spring`, `whileSeen`, `livingName`, `tilt`, `overlay`, `petals` |
| `js/dark-motion.js` | Animation for this version. Extra only |

Scripts are classic and share globals. Load order: icons, karigar, skills, common, dark, vendor/motion, motion, dark-motion.

## Rules for content
- Never invent facts: no made-up projects, numbers, dates, employers, awards or quotes. Ask Vanshika.
- Never show the email address as text. Use an "Email me" button with a `mailto:` link.
- Don't write that Vanshika built all of Karigar. Their part was frontend development and responsive interfaces.
- Voice: first person, short, warm, a little funny. No buzzwords.
- Résumé: templates are in `resume/` and stay out of git and off the site. Only a finished `resume.pdf` with no [brackets] goes next to `index.html`. Never fill a bracket with a guess.
- Placeholders still open: résumé PDF, Karigar screenshots, YouTube channel address (`HANDOFF.md`, section 1).

## Rules for design
- Backgrounds are near-black. Work and Leadership are white on purpose, for rhythm. Avoid two white sections in a row.
- Geist everywhere. Warm light (`--fill`) is the only accent colour.
- Use the tokens in `:root`. Don't add near-duplicate colours.
- Headlines stay restrained. Only the name is very large.
- Button hover is colour spreading from the cursor. No text-flip or text-roll effects; they were tried and rejected.
- Email and social links stay grouped, and social links keep their icons.
- Keep mobile short. Long stacked lists and accordions for skills were rejected.
- The nav floats and stays visible while scrolling.
- Every section gets one clear moment of motion. Don't animate everything.

## Rules for code
- Everything must be readable without animation. Put animation behind `if (lively)`, and respect `still`.
- Run per-frame work inside `whileSeen(el, draw)`, so it stops off screen.
- Animate `transform`, `translate`, `scale`, `rotate` and `opacity`. Don't animate layout properties.
- Hover effects go inside `@media(hover:hover)` or behind `mouse`, with a touch equivalent if they carry meaning.
- Pictures: WebP, with `width`, `height`, `alt`, and `loading="lazy"` below the hero.
- File names are lowercase with hyphens. The host is case-sensitive.
- Never commit secrets. This site is fully public.

## Traps
- **The two hero pictures are a pair.** `hero-dark.webp` and `hero-dark-lit.webp` must have the same size and framing, or the spotlight shows a shifted picture.
- **The lamp button sits on a fixed point of `ghost.webp`.** `dark-motion.js` uses the picture size (1536 x 1024) and the bulb position (`.7693`, `.384`). A new picture needs new numbers.
- **The roles section is built for exactly five.** A sixth needs changes to: the 5-column grid in `.stage ul`, the wrap-around maths in `dark.js` (`+ 2` and `- 2`), the beam step (`52%`, centre index 2) in both `dark.css` and `dark-motion.js`, and "3 of 5" in `index.html`.
- **`#panel` and `#flow` are Karigar only.** A second project needs its own ids and its own setup.
- **`dark.js` and `dark-motion.js` talk through CSS.** `dark.js` sets `--at` on `#stage`, and `dark-motion.js` watches it to move the beam. Keep that variable if you rewrite either one.
- **Skills:** an icon name missing from `ICONS` throws. Dark one-colour logos must be added to the `.wall .lit :is(...)` list in `dark.css`.

## Adding a project
Copy the `.wrap` block inside `#work`, leave out the `h2`, and give the copies of `#flow` and `#panel` new ids. Then turn the "Karigar: each step swaps the two phones" block in `dark.js` and the `tilt($('#panel'))` line in `dark-motion.js` into functions that take a project, and call them once per project. For a project with a single picture, drop the `.flow` buttons and put one image in the panel. The desktop grid expects the panel in the right column across all rows (`grid-area:1/2/6/3`), so check it after removing anything.

## Before you say it's done
1. Open the page at 390, 820 and 1440 wide, and scroll from top to bottom slowly.
2. The console has no errors, and nothing scrolls sideways.
3. Compare with `docs/screenshots/`. Sections you didn't touch must look the same.
4. Turn on reduced motion: all text is still visible.
5. Use the Tab key through anything you added. Focus is visible and in order.
6. If you changed how something works, update `HANDOFF.md` and this file.
7. Tell Vanshika what you checked and what you couldn't. Don't push or deploy unless asked.
