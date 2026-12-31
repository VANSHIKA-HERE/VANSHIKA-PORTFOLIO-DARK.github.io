# Portfolio handoff: Dark version, "House lights down"

Everything needed to put this site online, edit it and grow it. No build step and nothing to install: it is plain HTML, CSS and JavaScript.

An empty theatre at night. A spotlight sweeps in, finds Vanshika and then follows the cursor. Two white sections open out of the dark like house lights coming up, and the page ends with a lamp you can switch on and off. Near-black and white, one sans font, warm light as the only accent.

**Contents**
1. [Before you go live](#1-before-you-go-live)
2. [Put it online with GitHub and Vercel](#2-put-it-online-with-github-and-vercel)
3. [Edit the content](#3-edit-the-content)
4. [Working with an AI agent](#4-working-with-an-ai-agent)
5. [Design spec](#5-design-spec)
6. [Files and assets](#6-files-and-assets)
7. [Things that break easily](#7-things-that-break-easily)
8. [What was tested](#8-what-was-tested)

**See it on your computer:** double-click `index.html`. You need internet the first time, for the fonts.

---

## 1. Before you go live

The site works today, but these parts are placeholders. The first three matter most to a recruiter.

- [ ] **1.1 Résumé.** The Résumé button only shows a "coming soon" message. Editable templates are ready in `resume/`.
- [ ] **1.2 Karigar screens.** The phone screens are drawings, not real screenshots.
- [ ] **1.3 YouTube link.** It opens a YouTube search, not the channel.
- [ ] **1.4 Check the facts.** Read every line once. Confirm the Karigar repo is the right one and its README is presentable, because "View the code" goes there.
- [ ] **1.5 Link preview.** Makes the link show a picture on LinkedIn and WhatsApp. Do this after you know the final web address.

### 1.1 Finish and add the résumé
Two editable Word templates are in `resume/`, with the known details filled in:

| File | Use it for |
|---|---|
| `resume-on-stage.docx` | The website's Résumé button, direct emails, LinkedIn messages, career fairs |
| `resume-simple.docx` | Job portals and company forms. One column and no pictures, so software can read it easily |

1. **Open it** in Word, or upload it to Google Drive and open it with Google Docs. The fonts are inside the file. If they look wrong, install the ones in `resume/fonts/` and open it again.
2. **Fill in every violet [bracket].** Then make that text dark: `#1E2338` for main text, `#565B74` for small grey details. Delete anything that doesn't apply, such as Experience.
3. **Check the facts,** and keep it to one page. In the stage version, avoid making the text above the table longer, because the picture behind it doesn't move.
4. **Save as PDF.** In Word: **File > Save as > PDF**. In Google Docs: **File > Download > PDF**. Search the PDF for `[` to be sure no bracket is left.
5. **Make the website copy.** Name it `resume.pdf` and put it next to `index.html`. It will be public, so leave out your home address, and your phone number if you don't want it online.
6. In `index.html`, find `data-resume`. It appears twice, once in the nav and once in the mobile menu. Replace each whole button with:
   ```html
   <a href="resume.pdf" target="_blank" rel="noopener">Résumé</a>
   ```
7. In `js/common.js`, delete the line that starts with `$$('[data-resume]')` and the comment above it.

The `resume/` folder is private: `.gitignore` keeps it off GitHub, and `.vercelignore` keeps it off the live site. So keep your own backup of it.

### 1.2 Add real Karigar screenshots
1. Take phone screenshots. The frame is 320 x 660 (about 1:2). Taller pictures are cropped at the bottom. Export about 640 px wide as WebP (squoosh.app does this in the browser).
2. Put them in `img/`.
3. In `js/karigar.js`, change `const SHOTS = {};` to:
   ```js
   const SHOTS = {
     role: 'img/karigar-role.webp',
     services: 'img/karigar-services.webp',
     plumbing: 'img/karigar-plumbing.webp'
   };
   ```
Any screen you leave out keeps its drawing. The names are `role`, `services`, `plumbing`, `signup` and `login`. All five are used. The four buttons beside the phones (`#flow`) choose which two show, through `data-a` (large phone) and `data-b` (small phone). On phones only the large one is visible.

### 1.3 Fix the YouTube link
In `index.html`, find `youtube.com/results` and replace the whole address with the channel address.

### 1.5 Turn on the link preview
Paste this in `index.html`, under the `description` line. Replace `YOUR-SITE` with the real address; it must be a full address.
```html
<meta property="og:type" content="website">
<meta property="og:title" content="Vanshika Batham, software developer">
<meta property="og:description" content="Final-year computer science student and software developer with ten years on stage.">
<meta property="og:url" content="https://YOUR-SITE/">
<meta property="og:image" content="https://YOUR-SITE/img/social-preview.jpg">
<meta name="twitter:card" content="summary_large_image">
```
Check it with LinkedIn's Post Inspector.

---

## 2. Put it online with GitHub and Vercel

GitHub stores the code. Vercel puts it on the web and updates the site every time the code on GitHub changes.

### Step 1: Put the code on GitHub
Use the VANSHIKA-HERE account.

1. On github.com, choose **New repository**. Name it `vanshika-portfolio-dark`. Don't add a README, .gitignore or licence.
2. Open a terminal **inside this folder** (the one with `index.html`) and run:
   ```bash
   git init
   git add .
   git commit -m "Portfolio, first version"
   git branch -M main
   git remote add origin https://github.com/VANSHIKA-HERE/vanshika-portfolio-dark.git
   git push -u origin main
   ```
   Prefer no terminal? Use GitHub Desktop: **File > Add local repository**, pick this folder, let it create the repository, then **Publish**.
3. Open the repository page. `index.html` must be at the top level, not inside another folder.

Public or private both work. If it is public, everyone can read these handoff notes too. Delete `HANDOFF.md` and `docs/` from the repository first if you don't want that, and keep a copy.

### Step 2: Connect Vercel
1. Go to vercel.com and sign up with **Continue with GitHub**. The free Hobby plan is for personal, non-commercial sites, which fits a portfolio.
2. Choose **Add New > Project**, then **Import** next to the repository. If it isn't listed, use the link there to give Vercel access to it.
3. Settings: Framework Preset **Other**. Leave Root Directory, Build Command and Output Directory as they are. No environment variables.
4. Press **Deploy**. You get an address ending in `.vercel.app`.
5. Open it on a phone and a laptop, and click every link.

### Step 3: Change something later
```bash
git add .
git commit -m "Add resume"
git push
```
Vercel updates the live site by itself. To try something first, push it to another branch: Vercel makes a separate preview address for it.

**Something broke?** In Vercel, open **Deployments**, pick the last good one and choose **Instant Rollback**. Then fix the code. After a rollback, Vercel may stop publishing new pushes automatically until you promote a deployment again.

### Your own domain (optional)
In the Vercel project, open **Settings > Domains**, add the domain, and copy the DNS records it shows into the site where you bought the domain. HTTPS is automatic. Then update the addresses from 1.5.

### GitHub Pages instead of Vercel (optional)
Works too, because every path in the site is relative. In the repository: **Settings > Pages > Deploy from a branch > main > / (root)**. Two warnings:
- `vanshika-here.github.io` is already the current portfolio. Pushing these files into that repository replaces it. A separate repository gives `vanshika-here.github.io/vanshika-portfolio-dark/` and leaves the old site alone.
- Pages also publishes `docs/` and the notes. Vercel skips them, because of `.vercelignore`.

### If it doesn't work
| Problem | Cause |
|---|---|
| 404 on the whole site | `index.html` is inside a subfolder. Move it up, or set Root Directory in Vercel. |
| One picture is missing online but fine on your computer | Capital letters. `Photo.webp` and `photo.webp` are different files online. |
| Old version still showing | Hard refresh: Ctrl+Shift+R, or Cmd+Shift+R on a Mac. |
| Page stops moving, or a section is empty | A script error. Press F12, open Console, read the first red line. |

---

## 3. Edit the content

| To change | Go to |
|---|---|
| Any text, link or heading | `index.html` |
| Email address | `index.html`, find `mailto:` (3 places) |
| GitHub, LinkedIn, YouTube | `index.html`. GitHub and LinkedIn appear in the hero, mobile menu and contact section |
| Skills | `js/skills.js` |
| Karigar screens | `js/karigar.js` |
| Colours and fonts | `:root` at the top of `css/dark.css` |
| Icons | `js/icons.js` |
| Text shown when the email is copied | End of `js/common.js` |

The email address is never written out on the page, by choice. Clicking "Email me" opens the mail app and also copies the address. It is still in the page's code, so spam bots can find it.

### Add a skill
1. In `js/skills.js`, add `['icon-name', 'Label']` to a category.
2. If the logo is one colour and dark (like GitHub or Next.js), add its icon name to the long `.wall .lit :is(...)` list in `css/dark.css`. It then turns white when lit; otherwise it disappears into the background.
3. If there is no icon yet, add one to `js/icons.js`: `"docker": ["0 0 24 24", "<path d='...' fill='#2496ED'/>"],`. The first part is the SVG's viewBox, the second is what is inside the `<svg>` tag. An icon name that doesn't exist stops the script.

### Add a project
Copy the `.wrap` block inside `#work`, leave out the `h2`, and give the copies of `#flow` and `#panel` new ids. Then turn the "Karigar: each step swaps the two phones" block in `dark.js` and the `tilt($('#panel'))` line in `dark-motion.js` into functions that take a project, and call them once per project. For a project with a single picture, drop the `.flow` buttons and put one image in the panel. The desktop grid expects the panel in the right column across all rows (`grid-area:1/2/6/3`), so check it after removing anything.

### Add a section
Copy an existing `<section>`, give it a new `id`, and add a link in **both** `.links` (desktop) and `.menu-links` (mobile). Highlighting the active link is automatic. Add `class="rv"` to anything that should fade up.

### Change a picture
Keep the file name and proportions, and nothing else needs to change. Use WebP. Role pictures need a transparent background.

---

## 4. Working with an AI agent

`AGENTS.md` holds the rules for AI coding tools: how the code is organised, design rules, traps and how to check the work. Many agents, such as Codex and Cursor, read it by themselves. Claude Code reads it through `CLAUDE.md`. With any other tool, start with "Read AGENTS.md first".

Open this folder in the tool, commit your work first so you can undo, and ask for one thing at a time.

**Prompts to start from**
- *Add my résumé and the real YouTube link. The PDF is resume.pdf. Follow HANDOFF.md section 1.*
- *Add a second project called ___ to the Work section. Here are the text and screenshots. Reuse the Karigar layout, and check it at 390, 820 and 1440 wide.*
- *Add a Certificates section after Leadership in the same style. Use only the facts I give you.*
- *Create a case study page for Karigar at karigar.html with the same nav, fonts and colours.*
- *Check the site for accessibility and speed. List the problems first, don't change anything yet.*

**When to move to a framework.** Stay with plain files for one page, or a few. Think about Astro or Next.js when you have a blog, or many project pages that repeat the same layout. Ask the agent to move the site as it is first, and to add new things only after it looks identical.

---

## 5. Design spec

### Colours and basics (`css/dark.css`)
| Token | Value | Used for |
|---|---|---|
| `--bg` | `#0b0b0c` | Page background |
| `--ink` | `#f7f7f8` | Main text |
| `--mute` | `#a6a6ad` | Secondary text |
| `--ease` | `cubic-bezier(.2,.7,.2,1)` | Every CSS transition |
| `--gut` | 20 to 72px, fluid | Side margin |
| `--fill` | `#fff6dd` to `#ffd98a` | Warm light that spreads on button hover |

Add the class `white` to a section to make it white (`#fff`, text `#111113`, secondary text `#5f6068`). It then also gets the "house lights" opening. Grey panels are `#f1f1f3`. Dark buttons are `#1a1a1c` with a `#2c2c30` border.

### Type
| Style | Font | Size |
|---|---|---|
| Name in the hero | Geist 600 | 88 to 128px on desktop, 72px at 601 to 760 wide, 88px at 390 wide |
| About sentence | Geist 500 | 38 to 68px |
| Section headline (`h2`) | Geist 500 | 42 to 68px |
| Contact headline | Geist 500 | 46 to 84px |
| Skill names | Geist 500 | 28 to 44px, 20px on mobile |
| Card title (`h3`) | Geist 500 | 24px, 20px on mobile |
| Body | Geist 400 | 17px, 16px on mobile |

Figtree is loaded only for the text inside the placeholder Karigar phones. Once all five are real screenshots, you can drop it from the font link in `index.html`.

Fonts load from Google Fonts: Geist and Figtree.

### Sections
| Section | id | What it does |
|---|---|---|
| Hero | `home` | Follow spot. It moves with the cursor, or drifts by itself on touch screens. Clicking the stage sets off camera flashes. |
| About | `about` | Five words light up one by one with the scroll. |
| Work (white) | `work` | Karigar. Four buttons swap the phones. |
| Beyond the code | `beyond` | Five roles. The beam swings to the one you point at. On mobile, arrows and swipe. |
| Skills | `skills` | A wall of names. The line nearest the middle of the screen, or under the cursor, lights up. |
| Leadership (white) | `leadership` | Three cards that tilt towards the cursor. |
| Contact | `contact` | The lamp flickers on. Clicking the bulb switches it off and on. |

### Screen sizes
| Width | What changes |
|---|---|
| Above 1240px | Full desktop layout |
| 1240px and below | Work section columns become 5 to 7 |
| 900px and below | One column, one role on stage at a time with arrows and swipe, smaller skills wall |
| 760px and below | Menu button replaces the nav links |
| 600px and below | Hero stacks: picture on top, text below. One phone in the Karigar panel |

### Buttons and links
| Element | Normal | Hover | Pressed | Keyboard focus |
|---|---|---|---|---|
| `.btn` | Pill, 46px high. "Email me" is 64px, 58px on mobile | Colour spreads from the cursor, button leans towards it | 97% size | 2px outline |
| `.ico` | Round, 47px | Same, icon tilts | 97% size | 2px outline |
| Nav link | Text | A pill slides to it | | Pill moves there, plus outline |

There are no forms, loading states or data from a server.

### Motion
| What | Trigger | Timing | Where |
|---|---|---|---|
| Spotlight sweep | Page load | Starts at 0.35s, finds Vanshika at 1.35s | `dark-motion.js` |
| Name letters | Page load | 0.95s each, 0.055s apart, from 0.55s | `livingName` in `motion.js` |
| Camera flashes | Click on the stage | 46 flashes over about 1.5s | `clap` in `dark-motion.js` |
| White sections open | Scroll | Follows the scroll | `dark-motion.js` |
| Beam swing | Role change | Spring | `dark-motion.js` |
| Karigar phone swap | Button | 0.52s, second phone 0.07s later | `dark.js` |
| Headlines rise | In view | 0.9s, 0.07s per word | `motion.js` |
| Lamp flicker | In view | 1s, then a slow 4s hum | `flick` in `dark.css` |
| Button light spread | Hover | 0.55s | "Hover" in `dark.css` |

Spring settings are `SOFT` and `SNAP` at the top of `js/motion.js`.

### Accessibility already in place
- "Skip to my work" link, visible focus outlines, and labels on icon buttons.
- The mobile menu closes with Esc and returns focus to its button. The page behind it can't be reached while it is open.
- With "reduce motion" on in the system settings, animations are off and all content is visible.
- Decorative pictures are hidden from screen readers. The others have descriptions.

No formal accessibility audit has been done.

---

## 6. Files and assets

```
index.html            The page
css/dark.css       Styles for the whole page
css/karigar.css       Styles for the drawn phone screens
js/icons.js           All icons
js/skills.js          Skills list
js/karigar.js         Phone screens
js/common.js          Menu, active nav link, fade-ins, small notices
js/dark.js         Behaviour of each section
js/motion.js          Shared animation tools
js/dark-motion.js  Animation for this version
js/vendor/motion.js   Motion library 12.43.0, do not edit
img/                  Pictures used by the site
resume/               Editable résumé templates and their fonts, not published
docs/                 For reference, not part of the website
HANDOFF.md            This file
AGENTS.md, CLAUDE.md  Rules for AI agents
.vercelignore         Keeps docs and notes off the live site
```

### Pictures in `img/`
| File | Size | Used for |
|---|---|---|
| `hero-dark.webp` | 1536 x 1024 | Hero picture, normal light |
| `hero-dark-lit.webp` | 1536 x 1024 | Same picture, brighter. Shown only inside the spotlight |
| `ghost.webp` | 1536 x 1024 | Contact background with the lamp |
| `avatar-dark.webp` | 120 x 120 | Nav avatar and browser tab icon |
| `theatre.webp` | 660 x 1288 | Role: Theatre artist |
| `creator.webp` | 614 x 1200 | Role: Content creator |
| `anchor.webp` | 622 x 1248 | Role: Anchor and speaker |
| `dancer.webp` | 656 x 1328 | Role: Dancer |
| `poet.webp` | 574 x 1216 | Role: Poet and writer |
| `council.webp` | 862 x 1054 | Leadership: Student Council |
| `ncc.webp` | 1134 x 820 | Leadership: NCC |
| `event.webp` | 826 x 952 | Leadership: Event management |
| `social-preview.jpg` | 1200 x 630 | Picture for link previews. Not connected yet, see 1.5 |

### In `docs/`
- `docs/screenshots/`: every section on desktop (1440 x 900) and mobile (390 x 844). Compare with these after a change.
- `docs/icons/`: all 45 icons as separate SVG files, for a résumé or slides. The site doesn't use them; it reads `js/icons.js`. Icons starting with `k-` belong to the Karigar screens and `ui-` to the interface. Some use `currentColor`, so they look black when opened alone.

### Where things come from
- **Pictures:** the character and object pictures were made with AI image generation in Figma for this project. They are illustrations, not photos. The WebP files here are the versions used on the site.
- **Figma file:** https://www.figma.com/design/TeaeRIotnkfFVGiIG884XU?node-id=315-40954. Ask the designer for access. The built site is newer than the Figma pages.
- **Motion library:** motion.dev, MIT licence. **Fonts:** open source, SIL Open Font License.
- **Technology logos** belong to their owners and are used only to name the tools.

---

## 7. Things that break easily

- **The two hero pictures are a pair.** `hero-dark.webp` and `hero-dark-lit.webp` must have the same size and framing, or the spotlight shows a shifted picture.
- **The lamp button sits on a fixed point of `ghost.webp`.** `dark-motion.js` uses the picture size (1536 x 1024) and the bulb position (`.7693`, `.384`). A new picture needs new numbers.
- **The roles section is built for exactly five.** A sixth needs changes to: the 5-column grid in `.stage ul`, the wrap-around maths in `dark.js` (`+ 2` and `- 2`), the beam step (`52%`, centre index 2) in both `dark.css` and `dark-motion.js`, and "3 of 5" in `index.html`.
- **`#panel` and `#flow` are Karigar only.** A second project needs its own ids and its own setup.
- **`dark.js` and `dark-motion.js` talk through CSS.** `dark.js` sets `--at` on `#stage`, and `dark-motion.js` watches it to move the beam. Keep that variable if you rewrite either one.
- **Script order matters.** The files share global names (`$`, `$$`, `still`, `SKILLS`, `icon`), so keep the `<script>` order at the bottom of `index.html`.
- **`common.js` uses `$` for `querySelector`.** It is not jQuery.

---

## 8. What was tested

On 31 December 2026, in Chrome, on this exact folder:
- 1440 x 900, 820 x 1180 and 390 x 844: no script errors, no missing files, no sideways scrolling.
- Served from a subfolder, as GitHub Pages does: works.
- "Reduce motion" on, and the Motion library blocked: no script errors, all text visible.
- The résumé and screenshot steps in 1.1 and 1.2: the swaps work.

- The résumé templates: checked in LibreOffice, one page each, and the text can be selected and read in order.

Not tested: the résumé in Word and Google Docs, Safari, Firefox, real phones, and an actual Vercel deployment. Open it once on an iPhone and an Android phone after going live.
