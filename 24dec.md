# 24 December: handover for the next chat

This file is the memory of one long Claude chat (23 and 24 December 2026) about redesigning the WebDigiGrow website. If you are Claude in a new chat, read all of it before any design, layout or content work, then carry on from section 9. `README.md` explains the project itself; this file explains the redesign.

## 0. Newest direction (25 December): this overrides everything below

The owner disliked the technology style too (dark blue, light blue, yellow, blue and green together: "randomly stupid colors") and undid a later navy version. The home page is now redone **step by step, from the top, one part at a time**. Wait for approval of each part. **Never commit or push until the owner says "commit and push".**

| Step | Part | State |
| --- | --- | --- |
| 1 | Top strip, header, menu, phone drawer, quote dialog, phone dock, logo colours, hero, figures, technology strip | Done, live since 25 December (Step 43) |
| 2 | "Website and application development services in Delhi" | Done, live since 25 December (Step 44) |
| 3 | "AI and WhatsApp automation that does the busywork" | Done, live since 25 December (Step 45) |
| 4 | "Websites, apps and software for your industry" | Done, live since 25 December (Step 46) |
| 5 | "Watch your idea turn into a live website" | Done, live since 25 December (Step 47) |
| 6 | "CRM, apps and dashboards your team will open every day" | Done, live since 25 December (Step 48) |
| 7 | "Problems we hear every week" | Done, live since 25 December (Step 49) |
| 8 | "The technology behind our websites and apps" | Done, live since 25 December (Step 50) |
| 9 | Banner "Not sure what to build first? Tell us the problem." | Done, live since 25 December (Step 51) |
| 10 | "How to choose the best website and application development company in Delhi" | Done, live since 25 December (Step 52) |
| 11 | "What website and app development costs in Delhi, and how long it takes" | Done, live since 25 December (Step 53) |
| 12 | "Based in Delhi, working across India and abroad" | Done, live since 25 December (Step 54) |
| 13 | "Read this before you hire anyone" (three guides) | Done, live since 25 December (Step 55) |
| 14 | "Questions about website and app development" (FAQ) | Done, live since 25 December (Step 56) |
| 15 | "Have a website or app in mind?" (contact form) | Done, live since 25 December (Step 57) |
| 16 | Footer of every page | Done, live since 25 December (Step 58) |
| 17 | Header, services menu and phone menu in the style of the footer; loading circles; no opening times | Done, live since 26 December (Step 59) |
| 18 | Inner pages: services, solutions, cities, countries, about, contact, blog and the rest | Next, still in the old style |
| after | The other home sections, footer, then inner pages, share image, PDF brochure | Old style |

- **What the owner said:** the first version of step 1 (graphite, white, one vermilion accent, a calm studio photo) was "30 percent" good. They like the red and want everything bright and shining like oil pastel, high contrast, more realistic, with unique, logical, animated sections, and a logo with a less simple font.
- **Colours with a job:** red `#e81818` websites, marigold `#ffc800` stores, turquoise `#14dbe4` CRM, pink `#de0a76` apps, plus ink `#17181d` and white. White text on red and pink, ink text on marigold and turquoise. In CSS: `.tone-red` and so on, with `--c` (colour), `--on` (text on it), `--b` and `--bt` (main button). Do not use `is-pink`: `home-screens.css` already has it.
- **Font:** Instrument Sans (`--font-brand`), headings 700, tight.
- **Logo:** mark shape unchanged, now red with a marigold arrow. Wordmark drawn from Unbounded, "WebDigi" ink and "Grow" red, i dots marigold and turquoise. All files in `public/brand/`, plus `app/icon.png` and `app/apple-icon.png`.
- **Hero banners:** one per service, each with its own words written around that service's searches (`data/banners.js`), its own colour, photograph, moving software on the screens and two floating glossy objects that follow the mouse. They change every 5 seconds or so with a circular wipe; buttons below choose one, and there is a pause button. The owner wants no plain walls: every wall is a sculpted relief (arches, waves, tiles, discs) lit in the page colour. Walls, props and devices were photographed separately and put together, so devices stay clean. On phones the wall goes on behind the text (`wall-*.webp`).
- **Festive banners:** Christmas (15 to 26 December, green, snow) and New Year (27 December to 10 January, violet, confetti) come first during their dates and switch themselves on and off, every year, by the date in India (`lib/festivals.js`). The page rebuilds itself hourly and the browser checks the date too. To see one early: `/?festive=christmas` or `/?festive=new-year`. No invented offers or discounts. To add a festival (Diwali, Holi): a date line in `lib/festivals.js`, words in `festiveBanners`, a look in `Hero.jsx`, a photo.
- **Call and WhatsApp in their own colours** everywhere: call blue `#1a73e8` (`--call`), WhatsApp green `#25d366` with ink text, `#1ca950` with a white icon (`--wa-bright`, `--wa`). A call button floats above the WhatsApp one.
- **One H1:** "Website & Application Development Company in Delhi". It is the title of the first service banner, or the small line above the wishes while a festival is on.
- **Five numbers:** glossy objects on bright backgrounds, one per figure; a card grows and its round arrow opens on hover.
- **Speed and selected buttons:** the owner found the changes slow, so every section moves on after 5 to 6 seconds and the change itself takes about half a second to one second. A selected button keeps its colour with the mouse on it: write mouse-over colours as `:not([aria-pressed="true"]):hover`.
- **Services, the colour shelf:** nine services as bright book spines, one always open (`Services.jsx`, `ServiceShelf.jsx`, `ServiceScreens.jsx`, `styles/services.css`, photos in `public/assets/img/home/services/`). It moves on every 5.6 seconds on wide screens only; below 1100px the books lie on top of each other and open on a tap. Service colours: web red, app pink, store marigold, CRM turquoise, software orange, dashboards violet, AI lime, SEO green, branding mint. Photos: glossy objects on round podiums before arches, all in the service's colour.
- **AI, the busywork machine:** one photograph of a machine on a conveyor belt (`Automation.jsx`, `BusyworkMachine.jsx`, `styles/automation.css`, pictures in `public/assets/img/home/machine/`). Things ride in on the left, the screen with eyes says what it does, results come out on the right. Four jobs of 5.6 seconds each (`aiJobs` in `data/home.js`); the cards below hold all the words. Everything is placed in per cent of the photo; the gears are a second cut-out in front of the belt.
- **Industries, the miniature town:** one street with eight photographed model buildings (`Industries.jsx`, `Town.jsx`, `styles/town.css`, pictures in `public/assets/img/home/town/`). Clouds, hills, street and road slide by different distances, a van with turning wheels drives along, the sky takes the colour of the stop, a card holds the words (`industriesHome` in `data/home.js`). Models were photographed on magenta and cut out; new ones must be seen straight from the front and contain nothing pink.
- **Build stage:** a photographed monitor stays in place while the visitor scrolls through six steps (`LiveBuild.jsx`, `styles/build.css`, pictures in `public/assets/img/home/build/`). The website of "XYZ Cakes" grows on its screen from chat to first orders, glossy things pop up around it, a rocket takes off at launch, the wall changes colour (`tone` in `buildSteps`). `ScrollScenes.jsx` writes the step. Without motion all steps are listed beside the finished website.
- **Software, the turntable:** six photographed laptop-and-phone sets go round in 3D (`Systems.jsx`, `Turntable.jsx`, `SystemScreens.jsx`, `styles/turntable.css`, pictures in `public/assets/img/home/systems/`). One photo of the set (`stand.webp`) serves all six; the systems are live HTML. A click on a neighbour, a swipe or a tab turns the table. The old `Screens.jsx`, `Tabs.jsx`, `Strips.jsx` and `home-screens.css` are gone.
- **Problems, before and after:** one stage with a handle (`Problems.jsx`, `BeforeAfter.jsx`, `styles/problems.css`, pictures in `public/assets/img/home/problems/`). Left of the handle is the mess, right of it the fix: leaking and full bucket, tangled phones and sorted chats, paper towers and a billing screen, snail and racing car, heap of pins and a city model, pile of telephones and a robot. The handle uncovers the problem, waits, then wipes it away; it is a range input, so visitors can drag it. Each problem has two colours (`tones` in `challenges`, `data/home.js`). `Rail.jsx` and the `pb-*` photos of people are gone.
- **Technology, the keyboard:** a glossy keyboard on a turquoise desk (`Technology.jsx`, `Keyboard.jsx`, `styles/keyboard.css`, pictures in `public/assets/img/home/keyboard/`). One key for each of the 43 tools, coloured by group (`techGroups` and `tech` in `data/tech.js`, each tool with a one-line `use`). A group lights its keys, the small screen explains it, a photographed knob turns; the space bar and Enter are buttons. One photographed white keycap, tinted in ten colours, is stretched to every size with `border-image`. On phones the chosen group's keys move to the top.
- **Banner, the signpost:** "Not sure what to build first?" (`FirstStep.jsx`, `Signpost.jsx`, `styles/signpost.css`, pictures in `public/assets/img/home/signpost/`). Example problems type themselves; the visitor can write their own, the matching sign swings forward (`words` in `firstSteps`, `data/home.js`) and the button sends the text on WhatsApp. Nothing is stored. One photographed arrow, lit and tinted in five colours, on a photographed pole; blocks and rocket come from the build stage.
- **How to choose, the magnifier:** six tiles with glossy objects under a photographed magnifying glass (`Choose.jsx`, `Magnifier.jsx`, `styles/choose.css`, pictures in `public/assets/img/home/choose/`). The glass really enlarges: it holds a second, larger copy of the tiles that moves the opposite way. It travels by itself and follows the mouse; the answer beside it changes. `--fx`, `--fy`, `--fw` place the photographed frame round the glass.
- **Cost and time, tape and receipt:** a photographed tape measure pulls out to the usual weeks and a photographed printer prints a receipt with what moves the price (`Cost.jsx`, `Receipt.jsx`, `styles/cost.css`, pictures in `public/assets/img/home/cost/`). Seven kinds of project (`costRows` in `data/home.js`). Never print a price: the total is always "One fixed price, in writing". The hook of the tape stays, the case moves (`--from`, `--to`).
- **Removing old styles:** a plain search-and-replace once cut a selector with commas inside brackets in half. Split selectors only at commas outside brackets, and look at the page afterwards.
- **Places, the departure board:** a split-flap airport board with three lists (Delhi NCR, Across India, Worldwide), live local times and shared hours (`Places.jsx`, `DepartureBoard.jsx`, `styles/places.css`, pictures in `public/assets/img/home/places/`). Beside it a real 3D globe drawn by the graphics card (`Globe.jsx`): `land.webp` is a height map made from Natural Earth coastlines (public domain, no borders). It swings to the place the visitor points at (`data-list` and `data-place` on the section). `globe.webp` is the still picture for slow devices and "reduce motion". `WorldMap.jsx` and `lib/worldDots.js` are gone.
- **Guides, the magazine stand:** three magazines with photographed covers on a white board (`Guides.jsx`, `Magazines.jsx`, `styles/guides.css`, pictures in `public/assets/img/home/guides/`). The chosen one opens round its spine: summary on the left, real chapters of the guide on the right (`homeGuides` in `data/home.js`; title and summary come from `content/blog`). On small screens the covers stand above the pages.
- **Questions, the gumball machine:** ten questions, each with its own ball (`Faqs.jsx`, `GumballMachine.jsx`, `styles/faqs.css`, pictures in `public/assets/img/home/faqs/`). Opening one turns the knob, shakes the machine and rolls its ball out. The list is plain `<details>` with the FAQ data for Google. It moves on by itself only above 1000px, so text never jumps on a phone. One photographed white ball, tinted in eight colours; the glass of the machine is really see-through.
- **Contact, the letter:** the enquiry form is an airmail letter beside a red post box (`Contact.jsx`, `Letter.jsx`, `styles/letter.css`, pictures in `public/assets/img/home/contact/`). The stamp shows a picture of the chosen service. After a real send (`onSent` of `EnquiryForm`) the letter flies into the slot. Test the form only with the request blocked, so no fake enquiry reaches the inbox.
- **Footer, the glossy sign:** bright red on every page (`components/site/Footer.jsx`, `FooterSign.jsx`, `styles/footer.css`, `public/assets/img/footer/wordmark.webp`). The big letters are the logo's own outlines, lit and given depth in Python; a light runs over them and the van of the town drives past. Phone, WhatsApp and email appear once. The yellow band on top hides itself on pages that have their own contact section (`main:has(...)`): add the class there when a new one is made. The line about AI photographs is gone.
- **Header:** glossy red like the footer, logo on a white plate, yellow for the link under the mouse and the quote button (`Header.jsx`, `styles/site.css`). The van drives along the header and shows how far down the page one is (scroll-driven CSS; hidden where the browser cannot do it or motion is reduced). Menu icons use the service colours.
- **No running lines, no opening times (26 December):** the owner does not want a line that runs along one side of anything. The clock of every section is a circle that fills up round its pause button (`PlayButton.jsx` with `turn` and `onEnd`, `.wd-ring` in `styles/homepage.css`, `--wait` in the section's own file). Never mention days or hours of work, also not in the data for Google; say "We usually reply the same working day".
- **Names of CSS variables:** `@property` registers a name for the whole page. `--x` was registered as a number for one section and broke the header's highlight. Give registered variables their own prefix (`--pb-x`).
- **All home sections are new.** `styles/homepage.css` holds only shared rules; the old photo folder `home/tech/` is gone.
- **Photographs:** glossy, vivid advertising look, sharp from front to back. No people or hands, nothing empty or blurred, no invented lettering or brands. Give a changed photo a new file name, or Next.js keeps showing the old one.
- **Names on screens:** placeholders only (XYZ, ABC, PQR, LMN), never real-sounding ones.
- **If a deploy fails:** the live site keeps running the previous version. Check https://api.github.com/repos/userAshwani/webdigigrow/actions/runs, build a clean copy, and if that works run the deploy again with an empty commit (happened with Steps 46, 49 and 58). Cause found on 26 December: `timeout: 90s` in `.github/workflows/` is the limit for connecting over SSH, and the server sometimes does not answer in time. Good runs take about 40 seconds, failed ones stop at 91; nothing has run on the server then. Suggested to the owner: a second attempt inside the workflow.
- **Also asked for:** no border on one side of a box, and no line in the footer saying that photographs are AI-generated (removed in Step 58).
- **Files:** `components/home/Hero.jsx`, `HeroStage.jsx`, `HeroScreens.jsx`, `styles/hero.css`, `data/banners.js`, `lib/festivals.js`, `public/assets/img/home/hero/`.

## 1. Where things stand

| Part | State |
| --- | --- |
| Home page | Finished in the new **technology style** (Step 40). This is the look for the whole site. |
| Top bar, header, menu, footer, quote dialog, phone dock, fonts | New style, on every page. |
| Every other page | Still in the older **oil-pastel** look, which the owner does not like. **This is the next job.** |
| Share image and PDF brochure | Old look. Redo them with the inner pages. |
| Logo | Never changed, and must not be. |

`main` goes live by itself (section 11). The new home page has been on https://webdigigrow.com since 24 December, 02:24 IST. It was checked there: all 155 pages answer, and the home page has no errors at laptop or phone size. To see which version is live now:

```bash
curl -s https://webdigigrow.com/ | grep -c 'class="wd'   # 0 = an older design, 1 or more = the new home page
```

## 2. What the owner asked for, in order

1. **"website home page is looking very dull and kiddish ... not looking professional ... proper seo rich content with best seo keywords ... full of animation and scroll sections ... unique sections ... dont change anything in logo it is perfect"**
   Claude made a navy redesign. The owner called it "very poor" and undid it. Do not bring it back.
2. **"https://ashwanitiwari.com/ ... color should be oil pastel color high contrast color ... dont copy this website just its a reference and make sure use real ai generated image for website"**
   Claude built an oil-pastel version with AI photographs. The owner first said "yes it looks good now please proceed further", then "complete whatever left for home page first and make commit and push". That is Step 39.
3. **"first focus on home page only when home page will ready then we will move all another pages https://www.megamaxservices.com/ ... some sections looks bulky and some looks smaller also there are lack of animations and also most the sections looks empty ... like this website related to any art and craft and travel or cloth manufacturer website and some where it look very very simple"**
   Claude rebuilt the home page in the technology style. That is Step 40, the current design.
4. **"make file with name 24dec ... so when i change chat ... claude must understand all things ... continue the same design ... commit and push to main branch"**
   This file, and the push to `main`.

What to learn from this: three looks were rejected (dull and kiddish, plain navy, arty pastel). What worked is dense, colourful and animated, with real software on screen and realistic technology photographs. Megamax was useful for its even section heights (each about one screen), its single heading size and its variety of sections. Neither reference may be copied.

## 3. Rules that always apply

From the owner:

- Never change the logo in any way. On dark backgrounds it sits on a white plate.
- It must look like a software company at first glance. Nothing that suggests crafts, travel or clothing.
- Every section is about the same height, full of real content, and animated. No thin or empty sections.
- Photographs are real AI-generated ones. No stock photos and no cartoon drawings.
- Reference websites are for direction only.
- Text is useful and carries the search phrases people use.

From earlier work on this site:

- Flat colour only: no gradients, and no border on just one side of a box.
- Dark areas are deep blue, never black.
- Show the 5.0 Google rating, but never the number of reviews.
- Service area only: no street address, no GST number, and no person named on the pages, in the schema or in downloads.
- Never invent clients, testimonials, prices or numbers. Company names on the drawn screens are examples and the page says so.
- The footer says the photographs are AI-generated. Keep that line.
- Everything must work with reduced motion, without JavaScript and by keyboard. Anything that moves by itself has a pause button.

## 4. The technology style

### Colours

Defined on `.wd` at the top of `styles/homepage.css`, and again for the header and footer at the top of `styles/site.css`.

| Name | Value | Used for |
| --- | --- | --- |
| `--ink` | `#0b1138` | Dark sections, headings, text on amber |
| `--ink-card` | `#161e56` | Cards on dark sections |
| `--ink-line` | `#34408c` | Outlines on dark sections |
| `--blue` | `#1f4fff` | Key phrase in headings on light, links, main button on light |
| `--cobalt` | `#1a3fe0` | Full blue sections |
| `--amber` | `#ffb91a` | Main button on dark, key phrase on dark, the banner |
| `--green` | `#0a7f56` | Success, WhatsApp |
| pink | `#ff4f7b` | Small accents only |
| `--soft` | `#f1f4fd` | Light section background |
| `--line` | `#d8dff3` | Card outlines on light |
| `--text` | `#475180` | Body text on light |
| `--pale` | `#c9d2f8` | Body text on dark |

Backgrounds alternate so no two neighbours match: ink, white, soft, ink, white, soft, cobalt, white, soft, amber, white, soft, ink, white, soft, cobalt, then the ink footer.

### Type and spacing

- One typeface, Geist. Geist Mono only for drawn code.
- `h1` 36 to 58px. Every `h2` 29 to 46px, weight 700, tight letter spacing, on two lines, with one key phrase in `<em>` (blue on light, amber on dark). `h3` 21px. Body 16.5px, intro text 17px.
- Container 1280px. Every section has the same padding: `clamp(58px, 6.4vw, 92px)` top and bottom.
- Section heading: title on the left, a two or three line intro on the right (`Head` in `HomePage.jsx`, class `wd-head`). Add `long` when the title needs the full width.
- Sections are 810 to 1,120px tall on a laptop. The amber banner (about 450px) and the pinned build scene are the only exceptions.
- Card corners 14 to 18px, buttons 12px and 54px tall. Cards have a full thin outline or a solid fill.

### Pieces to reuse

| Piece | Where |
| --- | --- |
| Buttons: `wd-btn` (amber), `is-blue-fill`, `is-ink-fill`, `is-line`; text link `wd-go` | `styles/homepage.css` |
| Tabs that advance by themselves, at the side (`is-side`) or on top (`is-top`) | `components/home/Tabs.jsx` |
| Photo strips, one open at a time | `components/home/Strips.jsx` |
| Technology logo from one sprite file | `components/home/TechMark.jsx`, `data/tech.js` |
| Laptop, phone and twelve drawn software screens | `components/home/Screens.jsx`, `styles/home-screens.css` |
| Rolling number, star row | `Roll`, `Stars` in `HomePage.jsx` |

Class prefixes: `wd-` page, `dv-` devices, `ui-` drawn software, `st-` the sample website inside the build scene.

## 5. The home page, section by section

File: `components/home/HomePage.jsx`. Text: `data/home.js`.

| # | Section (`id`) | What it shows | How it moves |
| --- | --- | --- | --- |
| 1 | Hero | Rating, H1, rotating "We build ..." line, buttons, dashboard, code window, phone chat, five floating logos, stats bar | Chart draws, code types, chat plays, notifications cycle, the group tilts with the mouse, figures roll |
| 2 | Logo strip | 37 technology logos | Endless slide |
| 3 | `services` | 9 services as side tabs: text, 6 points, tools, photo, usual time | Advances every 7 seconds |
| 4 | `ai-automation` | 4 inputs, a glowing chip, 4 results | Light travels along the lines |
| 5 | `industries` | 8 industries as photo strips | Opens on hover, tap or timer |
| 6 | `process` | "Watch your idea turn into a live website": 6 steps | Pinned; one browser window goes from chat to wireframe to finished site as you scroll (`LiveBuild.jsx`) |
| 7 | `software` | 6 products as top tabs, each with a laptop and phone screen | Advances; screens animate |
| 8 | `problems` | 6 problems and fixes | Swipeable, slow auto-advance |
| 9 | `technology` | 43 tools with 7 filters | A colour wave crosses the tiles; filters dim the rest |
| 10 | Banner | Amber, cut-out person, "Tell us the problem" | Person rises, labels float |
| 11 | `how-to-choose` | 6 questions to ask any company, with answers | Cards enter in turn |
| 12 | `cost` | Usual weeks for 4 project types, and links into the quote planner | Bars grow |
| 13 | `where-we-work` | Dotted world map, city and country links, Delhi areas | Routes draw out from Delhi |
| 14 | `guides` | 3 of the 109 guides | Cards enter in turn |
| 15 | `faqs` | 10 questions, support photo, opening hours | Answers open smoothly |
| 16 | `contact` | Enquiry form and three steps | Slow photo pan |

**Search phrases it targets:** (best) website development company in Delhi, (best) application development company in Delhi, website and application development company in Delhi, web application development company in Delhi, CRM development company Delhi. They sit in the title, the H1, the headings of sections 3, 11 and 12, and the FAQs. The page also outputs FAQ, business and website structured data.

**Facts used, all from the data files:** 4+ years, 5.0 on Google, 16 services (7 + 9 solutions), 7 countries including India, 6 Delhi NCR cities, 6 other Indian cities, 109 guides.

## 6. How the motion works

The finished state is plain CSS. Motion only plays on top of it, inside `@media (prefers-reduced-motion: no-preference)`. A `@media (scripting: none)` block shows every panel when scripts are off.

| To get this | Do this | Made by |
| --- | --- | --- |
| Play while on screen, rest when off screen | Add `data-live`; style with `.is-live` | `HomeMotion.jsx` (home page only) |
| Fade in on arrival | Add `data-reveal` (`left`, `right`, `scale` or empty) and `--delay` | `components/site/RevealObserver.jsx` (all pages) |
| Tie to scroll | `data-scene="pin"` or `"read"`, with `data-steps` if needed; use `--p` and `data-step` | `components/site/ScrollScenes.jsx` (all pages) |
| Advance by itself, with pause | `useAuto()` plus `<PlayButton turn={on} onEnd={next} />` | `components/home/useAuto.js` |
| Tilt with the mouse | `data-tilt`; use `--rx` and `--ry` | `HomeMotion.jsx` |

`FirstPaint.jsx` adds the class `is-fresh` on a new visit only. It lets the browser lay out sections below the screen later, which halved the first paint on slow phones. It is left off for Back, reload and `#links`, because rough heights sent visitors to the wrong section. Do not make that rule permanent again.

Two traps: a script must not measure elements when the page loads, because that forces the layout it was meant to skip. And if React controls an element's `className`, it wipes `.is-live`, so keep `data-live` on an element whose `className` never changes.

## 7. Files that belong to the redesign

- `components/home/`: all home page parts.
- `styles/homepage.css` and `styles/home-screens.css`: loaded by the home page only.
- `styles/site.css`: header, footer, menu, dialog, dock.
- `data/home.js`, `data/tech.js`: home page text and tools.
- `public/assets/img/home/tech/`: 34 photographs. `public/assets/img/tech/logos.svg`: logo sprite (Simple Icons, CC0).
- `app/layout.jsx`: Geist fonts.

Still pastel, to be replaced: `styles/pastel.css`, `data/looks.js`, `public/assets/img/pastel/`, the pastel tokens in `app/globals.css` (`--marigold`, `--leaf`, `--vermilion`, the brownish `--ink` and `--line`), and the classes listed in section 9.

## 8. Making new photographs

The photos were made on the owner's computer (RTX 3050, about 25 seconds each) with **FLUX.2 klein 4B**, Apache 2.0. The owner approved downloading and running it.

**Where it is:** `%LOCALAPPDATA%\Temp\claude\s\399804288324\scratchpad\dl` (`models\` and `runner\`, 5.9 GB). This is a temporary folder that Windows may clear. If it is gone, ask the owner, then download again:

| File | From |
| --- | --- |
| `runner\sd-cli.exe` | `leejet/stable-diffusion.cpp` on GitHub, release `master-1213-4e1f8e1`, file `sd-master-4e1f8e1-bin-win-vulkan-x64.zip`; check its checksum |
| `models\klein.gguf` | `huggingface.co/unsloth/FLUX.2-klein-4B-GGUF`, `flux-2-klein-4b-Q5_K_M.gguf` (3.07 GB) |
| `models\qwen.gguf` | `huggingface.co/unsloth/Qwen3-4B-GGUF`, `Qwen3-4B-Q4_K_M.gguf` (2.5 GB) |
| `models\vae.safetensors` | `huggingface.co/Comfy-Org/Flux-2-Klein-4B`, `split_files/vae/flux2-vae.safetensors` (336 MB) |

**The look:** describe the scene in one or two sentences, then always end with this text. It gives every photo the same blue and orange light.

> Realistic editorial photograph, cinematic high contrast lighting with a deep cobalt blue ambience and warm orange practical lights, crisp detail, natural skin, sharp focus, 35mm lens. No text, no letters, no logos, no watermark.

**The script.** Save it as `generate-photos.mjs`, set `PHOTO_TOOL` to the folder above, and run `node generate-photos.mjs plan.json out`. The plan is a list like `[{ "id": "svc-web", "seed": 401, "w": 1024, "h": 768, "prompt": "..." }]`. It makes one photo at a time, which is all the graphics card can hold.

```js
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const tool = process.env.PHOTO_TOOL;
const [plan, out] = process.argv.slice(2);
const model = (file) => path.join(tool, "models", file);
fs.mkdirSync(out, { recursive: true });

for (const j of JSON.parse(fs.readFileSync(plan, "utf8"))) {
  const file = path.resolve(out, `${j.id}.png`);
  if (fs.existsSync(file)) continue;
  const run = spawnSync(
    path.join(tool, "runner", "sd-cli.exe"),
    [
      "--diffusion-model", model("klein.gguf"), "--llm", model("qwen.gguf"), "--vae", model("vae.safetensors"),
      "-p", j.prompt, "--cfg-scale", "1.0", "--steps", "4",
      "-W", String(j.w), "-H", String(j.h), "-s", String(j.seed),
      "--offload-to-cpu", "--vae-tiling", "-o", file
    ],
    { cwd: path.join(tool, "runner"), encoding: "utf8", maxBuffer: 5e7 }
  );
  console.log(fs.existsSync(file) ? "ok" : `FAILED ${(run.stderr || "").slice(-400)}`, j.id);
}
```

**Afterwards:** look at every photo at full size, then save it as WebP (Python with Pillow: `quality=76, method=6`; 80 for a hero).

- The model gets real landmarks wrong. Use people at work, objects, offices and streets.
- It puts brand marks on laptop lids. Paint them out.
- Ask for adults clearly; one rider came out looking too young.
- For a cut-out person, render on flat bright green, then remove the green and correct the green tint on the edges.
- Photos that fill a tall box need a larger `sizes` value than their width, or they look soft.

All 34 prompts and seeds are in the appendix.

## 9. What to do next: the inner pages

The owner's plan is "when home page will ready then we will move all another pages". Make every inner page match the home page: same colours, type, spacing, density, motion and photo style.

| Template | Pages | Its classes and styles |
| --- | --- | --- |
| `components/service/ServicePage.jsx` | 16 service pages | `hm-` in `home.css`, `sx-` in `service.css` |
| `components/location/LocationPage.jsx` | 7: India, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, Jaipur | `hm-`, `loc-` in `service.css` |
| `components/blocks/CityPage.jsx` | 6 Delhi NCR cities | `lp-`, `city-` in `landing.css` |
| `components/blocks/RegionPage.jsx` | 7: worldwide page and 6 countries | `lp-`, `rg-` in `landing.css` |
| `components/site/PageHero.jsx` | Top of the city, country, services, about, contact, FAQ, blog and legal pages | `sp-`, `ph-` in `servicepage.css` |
| `components/landing/Lp*.jsx` | Shared sections of the services, about, city and country pages | `lp-` in `landing.css` |
| `components/blocks/` (blog, FAQ, contact, call to action) | Blog list, 109 guides, FAQ, contact | `blocks.css`, `pages.css` |
| `components/planner/ProjectPlanner.jsx` | `/get-a-quote` | `pp-` in `service.css` |
| `components/brochure/CompanyOverview.jsx` | `/company-overview` and its print page | `brochure.module.css` |

A suggested way to do it (Claude's idea, not yet agreed with the owner):

1. Make a new branch, because `main` goes live.
2. Move the parts every page can share out of `homepage.css` into one stylesheet loaded everywhere: colours, type, section, heading, buttons, tabs, strips, rail, cost table, FAQ, contact. Keep the hero, AI flow, build scene, screens and map on the home page.
3. Redo `PageHero` and `ServicePage` first, then show the owner one finished service page before doing the rest. They cover most pages.
4. Then the location, city and country pages, then services, about, contact and FAQ, then the blog, planner, legal and 404 pages.
5. Give each service, city and country page its own photo in the technology style. The pastel plan in `data/looks.js` only ever had 9 of its 30 photos.
6. Make a new share image (`public/brand/og-image.jpg`, set in `data/seo.js` and `data/structuredData.js`) and run `npm run brochure` for a new PDF.
7. Remove what is left of the pastel look, listed in section 7, and update the design rules in `README.md`.

Keep every page's address, title, text, links, FAQs and structured data unless there is a reason to change them. They were tuned from Search Console data in Steps 31 to 36.

Small leftovers: four unused old pictures in `public/assets/img/home/` (`delhi-ncr`, `hero-app`, `hero-store`, `store-phone`).

## 10. Checks before pushing

Run them on a production build, not on the dev server:

```bash
npx next build && npx next start -p 3217    # stop this server before building again
```

Results for the version in Step 40:

| Check | Result |
| --- | --- |
| Build | Passes |
| Links, titles, headings, structured data | 155 pages, 1,589 internal links, 0 problems |
| Accessibility (axe) | 18 main pages and 38 states of the home page, 0 problems |
| Layout at 360, 820, 1100, 1440 and 1920px | No sideways scroll, no console errors |
| Tabs, strips, carousel, filter, build steps, quote dialog, menu, FAQ | Work with mouse, keyboard and timer |
| No JavaScript, reduced motion | Everything readable, nothing moves |
| Back, reload, links to a section | Land in the right place |
| First and largest paint on a slow phone (simulated 4G, 4x slower processor) | 2.4 s, down from 5.0 s and 5.9 s before tuning |

Lessons:

- Open at most five browser pages at a time on this computer. More than that and pages time out, which looks like broken features.
- The checks used `playwright-core` with the installed Chrome (`channel: "chrome"`) and `axe-core`, installed outside the project.
- Some files have Windows line endings. Normalise them before editing with a script.
- Git Bash rewrites arguments that start with `/`. Set `MSYS_NO_PATHCONV=1`.
- This is Next.js 16: images use `preload`, not `priority`. Read the guides in `node_modules/next/dist/docs/` first.
- The hydration warning the owner once saw came from a browser extension. `suppressHydrationWarning` on `<body>` handles it.

## 11. Git, publishing and history

- Pushing to `main` starts `.github/workflows/deploy.yml`: it connects to the server, installs, builds, restarts the site and checks that it answers. **A push to `main` is a release, so only do it when the owner asks.**
- Step 41 was live about 90 seconds after the push. For part of that time the live pages had no styles or scripts, because the server installs and builds in the same folder it serves the site from. Building in a second folder and switching over at the end would fix this. It is a suggestion; the owner has not decided.
- For a change that is not part of the website, such as this file, put `[skip ci]` in the commit message so that nothing is deployed.
- If the live site looks old after a push, open the Actions tab on GitHub and read the last "Deploy to VPS" run. This happened after pull request #1, and the reason is not known. The GitHub command line tool is not installed on this computer.
- The repository moved to `https://github.com/adashwanideveloper/webdigigrow`. The local `origin` still has the old address, which GitHub forwards.
- Commit messages follow "Step N: what changed".

| Step | What |
| --- | --- |
| 38 | The design before this chat |
| 39 | Oil-pastel redesign of the whole site. Merged into `main` by the owner through pull request #1 on 24 December at 01:23 IST |
| 40 | Technology-style home page, header and footer |
| 41 | This file. Steps 40 and 41 went live together |
| 42 | Notes in this file about the live site and the deploy |

The branch `oil-pastel-redesign` is finished with.

## 12. Working with the owner

- They write short, informal messages and judge by looking. Run `npx next dev -p 3100` and give them `http://localhost:3100`.
- They want finished work, not many questions. Decide the details, then show the result in plain words.
- When they dislike something, the complaint is about the overall impression. Fix the whole impression, not one section.

## Appendix: the 34 home page photographs

Every scene ends with the text in section 8, except the ones marked with a star, which give their full prompt.

| Photo | Size | Seed | Scene |
| --- | --- | --- | --- |
| `hero-office` | 1536×864 | 301 | Wide photograph of a modern software company office at night, a long desk with several large monitors glowing with softly blurred lines of code and charts, blue LED light strips along the ceiling, warm orange desk lamps, a glass wall with the blurred lights of a big city behind, empty chairs, strong depth of field. |
| `ai-core` * | 1024×1024 | 302 | Studio product render of a glowing glass microchip with a luminous neural network inside it, floating just above a dark navy circuit board, cobalt blue glow with small bright orange light points running along the circuit traces, very dark navy background, high detail, centred. No text, no letters, no logos. |
| `ind-factory` | 1024×768 | 303 | An Indian factory engineer in his thirties wearing a blue safety helmet and vest, checking a tablet beside a CNC machine and stacked steel coils in a modern plant. |
| `ind-clinic` | 1024×768 | 304 | An Indian woman doctor in her thirties in a white coat using a tablet at the reception desk of a bright modern clinic, waiting area blurred behind. |
| `ind-education` | 1024×768 | 305 | An Indian teacher in his forties standing beside a large interactive screen with simple glowing geometric diagrams in a modern coaching classroom, rows of adult students seen from behind. |
| `ind-realestate` | 1024×768 | 306 | An Indian real estate consultant in a navy blazer showing a tablet to a couple in an empty modern apartment with floor to ceiling windows and a city view at dusk. |
| `ind-ecommerce` | 1024×768 | 307 | An Indian woman in her thirties packing plain cardboard parcels at a table with a laptop and a barcode scanner in a small online store warehouse, shelves full of boxes behind. |
| `ind-restaurant` | 1024×768 | 308 | An Indian restaurant manager tapping an order on a tablet point of sale at the counter of a modern cafe, warm pendant lights, kitchen blurred behind. |
| `ind-logistics` | 1024×768 | 309 | An Indian logistics supervisor with a handheld scanner in a large modern warehouse, a delivery truck being loaded in the background. |
| `ind-fieldsales` | 1024×768 | 310 | An Indian field sales executive in his thirties with a backpack checking his smartphone in front of a wholesale shop with stacked cartons, busy market street at dusk. |
| `steel-yard` | 1024×768 | 314 | Neat stacks of shiny stainless steel pipes in a clean modern industrial warehouse, a worker in a helmet blurred in the background. |
| `contact-team` | 1536×864 | 324 | Wide photograph of a group of four Indian software developers working together around laptops in a glass walled meeting room at night, seen from outside the glass. |
| `svc-web` | 1024×768 | 401 | Over the shoulder view of an Indian web developer in his late twenties at a desk with two large monitors, one showing a colourful modern website layout with large pictures and cards, the other showing softly blurred code. |
| `svc-app` | 1024×768 | 402 | Close up of two hands holding a modern black smartphone, its screen showing a simple clean app interface made of plain colourful rounded cards, blurred modern office behind. |
| `svc-crm` | 1024×768 | 403 | Three Indian sales colleagues in a modern office standing in front of a large wall screen with a glowing chart dashboard, seen from behind at an angle, discussing the numbers. |
| `svc-software` | 1024×768 | 404 | An Indian woman software engineer drawing boxes and arrows of a system diagram on a glass wall in a modern office at night, seen through the glass. |
| `svc-dashboard` | 1024×768 | 405 | A large curved monitor on a tidy dark desk showing a glowing analytics dashboard with colourful line charts, bar charts and a ring chart, keyboard and coffee cup in front. |
| `svc-brand` | 1024×768 | 406 | An Indian designer's hand with a stylus on a graphics tablet, a fan of colour swatches beside it and a monitor with simple geometric shapes behind, dark modern desk. |
| `prod-headphones` * | 640×640 | 411 | Black wireless over-ear headphones standing upright. Clean product photograph on a completely plain very light grey background, soft studio light, centred, sharp focus. No text, no logos. |
| `prod-watch` * | 640×640 | 412 | A modern smart watch with a dark blank screen and an orange strap. Clean product photograph on a completely plain very light grey background, soft studio light, centred, sharp focus. No text, no logos. |
| `prod-shoe` * | 640×640 | 413 | A single modern running shoe in cobalt blue with an orange sole, side view. Clean product photograph on a completely plain very light grey background, soft studio light, centred, sharp focus. No text, no logos. |
| `prod-bag` * | 640×640 | 414 | A navy blue laptop backpack standing upright. Clean product photograph on a completely plain very light grey background, soft studio light, centred, sharp focus. No text, no logos. |
