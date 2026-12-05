# Restraint and craft on agency / design-studio websites (observed 5 December 2026)

How to read these notes. Every number below was measured on 2026-12-05 in headless Chromium at 1440x900 (phone runs at 390x844) with two scripts in the remote sandbox: `observe.mjs` (contact sheet + report.json) and my own `r2_probe.mjs` (all visible text sizes, tracking, line-height, left edges, hairlines, fixed elements, hover and press style diffs, footer, and five timed frames after clicking the first work link). Evidence is in the sandbox at `/home/user/research/out/r2_<name>/` (shots.jpg, probe.jpg, report.json, probe.json). In every section, "Cited Findings" = OBSERVED (screenshots or computed styles, source = the live site) and "Inferences" = INFERRED (my reading). Sizes are computed px at a 1440 px wide window; several sites use fluid type (values like 226.4, 144.7, 52.8, 43.2 are clearly viewport-scaled) so they will differ on other screens. Still frames cannot show animation timing or easing in motion: where I give a duration it is the CSS `transition` value read from the element, or the time stamp of a still frame, never a watched animation.

Sites studied in full (screenshots viewed + numbers): 
1. Mother Design — https://www.motherdesign.com/ (owner's reference; desktop, phone, work index, information page, one case page)
2. Pentagram — https://www.pentagram.com/
3. Manual — https://manual.studio/ (manualcreative.com redirects here)
4. COLLINS — https://wearecollins.com/
5. Base Design — https://www.basedesign.com/
6. ViV (artist management + production) — https://vivmgmt.com/
7. Porto Rocha — https://www.portorocha.com/
8. Order — https://order.design/
9. Signal-A — https://signal-a.studio/
10. Simon Holm Larsen (solo brand designer) — https://www.simonholm.studio/

Measured but screenshots NOT reviewed (numbers only, treat as weaker): Koto https://koto.com/ (koto.studio redirects), twks https://twks.ch/en, Uncommon https://www.uncommon.studio/.

Could not open: Kiss Branding https://kissbranding.co.uk/ (Awwwards Site of the Day, Dec 2026) returned HTTP 403 to headless Chromium on both runs. Opened with HTTP 200 but not analysed (probe timed out or was not reviewed, so nothing is claimed): Two26 https://two26.studio/, Bulletproof https://www.wearebulletproof.com/. Press article on ViV at theagents.club returned 403.

Recognition evidence found: ViV, Signal-A, twks, Kiss Branding and Two26 appear as "Site Of The Day" entries dated Oct to Dec 2026 in Awwwards' Design Agencies listing — [Awwwards design-agencies listing](https://www.awwwards.com/inspiration_search/design-agencies/). Simonholm.studio's Awwwards page is titled "Awwwards SOTD" — [Awwwards](https://www.awwwards.com/sites/simonholm-studio). ViV's Awwwards page says the identity and site were made "to put its roster and production work front and centre" — [Awwwards ViV](https://www.awwwards.com/sites/viv); a search summary of that page credits design to Sam Dallyn (Lundqvist & Dallyn) and development to Luke Tounge and shows a conflict (Honorable Mention 3 Sep 2026 on the site page vs Site of the Day 6 Nov 2026 in the listing). COLLINS's own home page states "8x Agency of the Year: AdAge 2026, 2025, 2024, 2023, D&AD 2021, AdAge 2021, 2020, 2019" — [COLLINS](https://wearecollins.com/) (self-reported). Porto Rocha's own feed shows "Creative Boom Hotlist 2025: PORTO ROCHA ranked No. 2 by industry peers" and "named Independent Design Agency of the Year" (D&AD 2022) — [Porto Rocha](https://www.portorocha.com/) (self-reported). I found no award or press item about the websites of Mother Design, Pentagram, Manual, Base or Order themselves (see Gaps).

## Type: which typeface(s), how many sizes, the ratio between the biggest and smallest text, letter-spacing and line-height on big headings, use of a mono or secondary face

### Takeaway
The sites that read as expensive use one or two families, three to six sizes in total, and one large jump between "reading" sizes (12 to 18 px) and a single display size; big type is tracked tight (-0.02 to -0.04 em) with line-height 1.0 to 1.05, while small labels sit at neutral or slightly positive tracking. A mono face, where present, is confined to 9 to 12 px metadata.

### Cited Findings
- Mother Design: one family, "Basis", weights 400 and 600 only; a "Basis Mono" appears on just 5 elements at 10 and 14 px. Sizes on the home page: 10, 14, 16, 48, 60, 110, plus a 226.4 px footer wordmark (each letter its own span). Biggest:smallest = 11:1 without the footer wordmark, 22.6:1 with it. Tracking: -0.04 em at 60 and 226 px (-2.4 px and -9.056 px), -0.02 em at 16 px (-0.32 px), -0.01 em at 14 px (-0.14 px). Line-height 1.2 almost everywhere (19.2 px on 16 px), 1.0 on the 60 px case-study title. A case page uses only two sizes: 16 px (59 elements) and 60 px (2 elements). Phone sizes: 10, 12, 16, 40, 64, 70 — [Mother Design](https://www.motherdesign.com/)
- Pentagram: one sans family ("Plain") for all text; the logo is a separate serif wordmark drawn as SVG. Sizes 13, 16, 18, 32, 52 (five), ratio 4:1. The 52 px headings are weight 400, -1.04 px (-0.02 em), line-height 54.6 px (1.05). 13 px labels have normal tracking — [Pentagram](https://www.pentagram.com/)
- Manual: serif "ABC Otto" for statements (30, 45, 60 px) and sans "ABC Oracle" for labels and section heads (10, 11, 18, 45 px). Six sizes, ratio 6:1. The 60 px serif is weight 400, -1.8 px (-0.03 em), line-height 60 px (1.0). Labels are 10 px uppercase, weight 500, normal tracking — [Manual](https://manual.studio/)
- COLLINS: serif "COLLINS Portrait Text" for headings (36, 40, 72 px) and "COLLINS Graphik" sans (12, 14, 16, 28 px). Ratio 6:1. 72 px heading: weight 400, -1.44 px (-0.02 em), line-height 72 px (1.0). On phone the same headline is 37 px with line-height 36.8 px — [COLLINS](https://wearecollins.com/)
- Base Design: one family ("baseGrotesk"). Home page uses 12 px for 63 of 65 text elements (uppercase, weight 300, line-height 24 px) plus 14 and 18. A case page adds 17, 32 and a 60 px title in weight 100, uppercase, +0.6 px (+0.01 em), line-height 1.0, with its second line in grey — [Base Design](https://www.basedesign.com/)
- ViV: "Garamond Narrow" (a narrow serif) at 43.2 and 96 px, "Helvetica Now Display" at 14 and 24 px. Four sizes, ratio 6.9:1. 96 px: line-height 1.0, normal tracking. 43.2 px: line-height 0.9, +0.01 em, with single words set in italic. 14 px nav: weight 500, +0.14 px (+0.01 em) — [ViV](https://vivmgmt.com/)
- Porto Rocha: system-style "sf-pro-text" 14 px (630 elements) and "sf-pro-display" 23 px (256 elements). Two sizes, ratio 1.6:1. 23 px: +0.45 px (+0.02 em), line-height 27 px (1.17) — [Porto Rocha](https://www.portorocha.com/)
- Order: one monospace ("Pitch Sans") at 12 px for 404 of 405 text elements (one 10 px arrow), lowercase navigation, line-height 17.4 px (1.45). No display size at all; images carry all scale — [Order](https://order.design/)
- Signal-A: "GT America Mono" 12 px weight 300 (117 elements) for all labels, "Neue Haas Grotesk Text Pro" at 17 and 23 px. The home headline mixes a condensed serif in capitals with bold grotesk words; my probe did not capture its size. Case page title sizes measured 72 and 90 px — [Signal-A](https://signal-a.studio/)
- Simon Holm: "PP Neue Montreal" only. Sizes 10.7, 12.1, 13.5 and one 144.7 px project title (ratio 13.5:1), title at weight 400 and -4.69 px (-0.032 em). Nav 12.1 px, weight 500, +0.335 px (+0.028 em) — [Simon Holm](https://www.simonholm.studio/)
- Numbers only: Koto uses three cuts of one custom family (mono 9/11/12, text 14/16 at weight 350, condensed 38/48 at weight 300, -0.01 em, line-height 1.0) — [Koto](https://koto.com/). twks uses "GT Standard" at 15, 16, 20 and 52.8 px with 20 px as the body size (106 elements) and the 52.8 px heading at weight 600, -0.01 em, line-height 1.0 — [twks](https://twks.ch/en). Uncommon's home screen has exactly four words at 50 px, -0.04 em, line-height 1.0 — [Uncommon](https://www.uncommon.studio/)

### Inferences
- The "expensive" signal is the gap, not the count: Pentagram, Manual, COLLINS and ViV all jump straight from 14 to 18 px to 52 to 96 px with at most one size in between. Mid sizes (20 to 30 px) are rare.
- Tracking scales with size on the careful sites: Mother steps -0.01, -0.02, -0.04 em as type grows. Positive tracking appears only at 14 px and below (ViV, Simon Holm, Base at +0.01 em).
- Weight is kept light at display size (400 at Pentagram, Manual, COLLINS, Simon Holm; 300 at Koto; 100 at Base). Bold at display size appeared only on twks and in Signal-A's mixed headline.
- For a Geist + Geist Mono site: a scale such as 11 or 12 (mono labels), 15 or 16 (body), one display size in the 56 to 96 px range at weight 400 to 500, -0.03 em, line-height 1.0, is squarely inside what was measured. Mother's exact recipe (-0.04 em grotesk at 110 px plus a 226 px wordmark) is the part to avoid.

### Gaps
- Font names are the CSS `font-family` strings the sites declare; I did not verify foundries or licences.
- Signal-A's hero headline size and Pentagram's work-page type were not captured.

## Spacing and grid: gutters, how much empty space on the first screen, use of rules/hairlines, alignment of content edges

### Takeaway
Each site commits to a single outer margin (10, 20, 24, 32, 40, 98 or 112 px) and puts logo, text and images on that same edge; the first screen carries very little text (26 to 240 characters on most). Hairlines are either used heavily as the whole visual system (Mother, Base, Signal-A) or almost not at all (ViV, Porto Rocha, Order), rarely in between.

### Cited Findings
- Mother Design: text starts at x=20 and ends at x=1420 (20 px margins). Column starts at 20, 257, 493, 730, 967, 1203 px: six columns of about 217 px with 20 px gutters. First screen holds 10 text elements, 149 characters, on a #F4F4F4 stage with one horizontal strip of thumbnails centred vertically and a two-line caption pinned bottom-left. 19 hairlines, all pure black 1 px; border-radius 0 on all 58 links and images measured. On a case page a 572 px wide text column sticks at the left margin while images scroll — [Mother Design](https://www.motherdesign.com/)
- Pentagram: 24 px margins (115 text elements start at x=24; furthest right edge 1416). Three text columns start at 24, 492 and 960 px (468 px pitch). Only 4 to 7 hairlines on the whole 25,000 px page. Radius 0 on 344 elements, 4 px on small filter chips — [Pentagram](https://www.pentagram.com/)
- Manual: 32 px margins; the logo's left edge (x=32) equals the text edge; hero media is 1376 px wide (1440 minus 2x32). First screen: logo, one round menu button, a three-line 60 px statement (237 characters) and the top of the hero film. 16 hairlines, mostly ink-coloured, with single rules in orange rgb(255,120,37), green rgb(83,223,94) and blue rgb(79,140,255) — [Manual](https://manual.studio/)
- COLLINS: 98 px margins (logo x=98; right edge 1342). First screen: 119 characters in total: wordmark, two-line menu icon, one centred 72 px line at about 40% height, a row of 12 px award laurels, and the top 40 px of a rounded image card rising from the bottom edge. One visible hairline colour, rgb(81,76,73). Radius 16 px on image cards, 96 px on pill buttons — [COLLINS](https://wearecollins.com/)
- Base Design: 32 px margins, three columns starting at 32, 496, 961 px (432 px tiles, 32 px gutters). 70 hairlines, all rgb(18,18,18): every tile and every button is an outlined box, and fixed 56 px bars at top and bottom are closed by full-width rules. Radius 0 on all 104 elements — [Base Design](https://www.basedesign.com/)
- ViV: 10 px margins (text from x=10 to 1435), zero hairlines, radius 0, 60 characters of text on the first screen. Image tiles sit a few pixels apart and overlap the logo — [ViV](https://vivmgmt.com/)
- Porto Rocha: a sticky sidebar 395 px wide holds all navigation; the right pane uses three columns starting at 419, 764 and 1110 px. Zero hairlines; separation is done with 254 cards of 8 px radius filled with 4% black — [Porto Rocha](https://www.portorocha.com/)
- Order: 112 px margins on both sides (text from x=112 to 1343). The first image starts about 330 px down a 900 px screen, under a single 12 px line of project name and tags. First screen: 9 text elements, 72 characters. Two hairlines (grey underlines) — [Order](https://order.design/)
- Signal-A: 40 px margins; six navigation labels each sit under their own short rule across the top; 20 hairlines, black — [Signal-A](https://signal-a.studio/)
- Simon Holm: 9 px margins, full-bleed project image, hairlines at 30% white — [Simon Holm](https://www.simonholm.studio/)

### Inferences
- Margin size tracks tone: tight margins (9 to 24 px) read as "tool" or "editorial index" (Mother, Pentagram, ViV, Simon Holm); wide margins (98 to 112 px) read as "gallery" (COLLINS, Order). Either works when nothing breaks the edge.
- Mother's look is specifically: 20 px margin + pure black 1 px rules + zero radius + boxed controls. Base Design shares nearly all of that, so "boxed hairline UI" is a recognisable genre the improved site currently sits inside. Softening any one of the four (rule colour to a grey or warm ink at reduced opacity, or dropping boxes in favour of plain text links) moves it out of that genre.
- Emptiness on the first screen is created by letting one object own it (one line at COLLINS, one strip at Mother, one image at Order). The 3D ring can be that object if nothing else competes above the fold.

### Gaps
- I measured left edges of text, not image grids in detail; gutter values for image mosaics (ViV, Mother work index) are read from screenshots, not computed.

## Colour: background, ink, how many accents and where the accent is spent

### Takeaway
None of the ten sites has a UI accent colour in the usual sense: backgrounds are white or a barely warm off-white, ink is a near-black that is often warm, and there is exactly one secondary grey. Colour is left to the work, or spent in one tiny, deliberate place.

### Cited Findings
- Mother Design: body #FFFFFF, hero stage rgb(244,244,244), ink rgb(0,0,0) on 64 of 73 text elements, secondary rgb(128,128,128) on 9. No accent in the interface — [Mother Design](https://www.motherdesign.com/)
- Pentagram: white, ink rgb(26,26,26), secondaries rgba(0,0,0,0.56) and rgb(118,118,118); dark bands rgb(34,34,34); black footer with rgb(140,140,140) text. No accent — [Pentagram](https://www.pentagram.com/)
- Manual: background rgb(249,248,248), ink rgb(28,28,28), grey rgb(155,156,150); dark section in the same ink. Colour appears only in single section rules (orange, green, blue) and in individual letters of the footer line "Let's work together." and of one word in the opening statement while it reveals — [Manual](https://manual.studio/)
- COLLINS: page rgb(248,248,247), ink rgb(20,7,0) (a brown-black), secondary rgb(94,88,85), light grey rgb(208,208,200); dark sections reuse rgb(20,7,0) as the background. One full-width "stories" block measured rgb(255,69,0) at one moment and appears mauve-grey in a screenshot taken seconds later (its background changes with the slide). No fixed accent — [COLLINS](https://wearecollins.com/)
- Base Design: white, ink rgb(18,18,18), placeholder grey rgb(238,238,238). No accent — [Base Design](https://www.basedesign.com/)
- ViV: white and pure black; all 49 text elements are one colour; pale grey footer. No accent, no grey text at all — [ViV](https://vivmgmt.com/)
- Porto Rocha: white; text is black (314 elements) or 50% black (572 elements); cards 4% black. No accent — [Porto Rocha](https://www.portorocha.com/)
- Order: background rgb(20,20,20); text white (134 elements) or rgb(120,120,120) (271 elements) — grey is the default and white marks what is active or hovered — [Order](https://order.design/)
- Signal-A: white and black only (222 of 222 text elements black); case page on rgb(239,239,239); one small red dot/monogram seen top-right on a case page — [Signal-A](https://signal-a.studio/)
- Simon Holm: rgb(26,26,26) background, white text, grey rgb(163,163,163) — [Simon Holm](https://www.simonholm.studio/)

### Inferences
- Having one orange (#EB7823) already makes the improved site more coloured than every site studied. To keep it reading as restraint, the pattern to follow is Manual's: colour appears in one or two very small places and nowhere else. Candidates: the logo disc itself, and at most one state (the active filter, or the hover marker), never both plus headings.
- Warm near-blacks (COLLINS 20,7,0; Manual 28,28,28; Pentagram 26,26,26; Base 18,18,18) are more common than #000; pure black ink and pure black rules are a Mother trait.
- Order's inversion (grey by default, full ink only for the active or hovered item) is a cheap way to make a long work list feel calm.

### Gaps
- Dark-mode palettes were not captured (Mother's moon button did not change the measured body colour in my scripted click; Order's "change" item was not clicked).

## Logo: where it appears, how big, whether it animates or is used as a recurring device

### Takeaway
Header logos are small (15 to 24 px tall) and sit on the content margin; the brand is then shown once at very large scale, either at the start (ViV, Mother's loader) or at the very end (Mother, Pentagram, ViV, Simon Holm), not repeated through the page.

### Cited Findings
- Mother Design: a heart icon in a 52x43 px white box at the left end of the menu bar is the home link. The loader showed a different drawn wordmark on each of three loads (a geometric "MoTHER DESIGN", a graffiti-style "MD", a slab "MOTHER DESIGN" on phone), followed by a plain "Mother Design" set in Basis at 110 px. The footer repeats "Mother Design" at 226 px across the full width — [Mother Design](https://www.motherdesign.com/)
- Pentagram: serif wordmark 103x24 px top-left; repeated once as a very large white wordmark on the black footer — [Pentagram](https://www.pentagram.com/)
- Manual: wordmark 86x21 px top-left at x=32 in a transparent fixed header; a circular badge (disc with small glyphs around its edge) sits at the right of the footer and appears at two different rotations and two different fills (grey, black) in two captures — [Manual](https://manual.studio/)
- COLLINS: uppercase wordmark 93x15 px at x=98; not used anywhere else, including the footer — [COLLINS](https://wearecollins.com/)
- Base Design: the word "Base" as a small outlined button, same size as every other control — [Base Design](https://www.basedesign.com/)
- ViV: the "ViV" logo is the hero, roughly 580 px wide and 230 px tall on a 1440 px screen, drawn stroke by stroke during the first second (partly drawn at 1 s, complete at 2.5 s) with photographs overlapping it. A 45x23 px version in the nav is parked above the viewport on the home page and shows as a half-hidden shape at top centre on inner pages. The footer ends on the logo again at large size, bottom-left — [ViV](https://vivmgmt.com/)
- Porto Rocha: wordmark 166x35 px centred in the sidebar with a live date and clock under it that alternates between New York and London — [Porto Rocha](https://www.portorocha.com/)
- Order: lowercase wordmark 58x17 px at top right, opposite the nav — [Order](https://order.design/)
- Signal-A: no header logo; "( S-A STUDIO )" as a small text line above the headline, and a footer strip repeating the name in three different typefaces — [Signal-A](https://signal-a.studio/)
- Simon Holm: an "SH" monogram centred in the loader, small in the header, and large at the end of a case page — [Simon Holm](https://www.simonholm.studio/)

### Inferences
- Two uses, far apart in scale, is the pattern: a small mark that never moves, plus one big moment. ViV shows the most relevant version for a film duo: the symbol (not the typed name) is the big moment, and photographs are allowed to overlap it.
- Logo-as-device options seen that are not Mother's: a rotating badge in the footer corner (Manual), the mark as a half-hidden tab at the top of inner pages (ViV), a mark that only appears in the loader and the last screen (Simon Holm). For an orange disc with a black plus, the disc is already a strong device; using the disc large once would be closer to ViV and Simon Holm than to Mother's typed footer wordmark.
- Mother-specific and not to borrow: the multi-variant drawn wordmark loader, the heart-in-a-box home button, the typed studio name at 200+ px in the footer.

### Gaps
- Whether Manual's badge rotates continuously or with scroll, and how ViV's logo animates, cannot be told from stills.

## Hover and press behaviour on links, buttons and work thumbnails (as far as stills show)

### Takeaway
Hover is a change of state, not of geometry: a background tint, a grey-to-ink colour change, an extra caption line, an underline. Wherever the probe managed to hover a link or thumbnail (8 of 10 sites; not Pentagram's or Simon Holm's thumbnails) it found no computed `transform`, `scale` or `filter` change, and on no site did it find a distinct pressed style; the one visible size change was Mother's enlarging strip thumbnail, seen in the screenshot.

### Cited Findings
- Mother Design: menu items go from transparent to a white box on hover (transition 0.3 s cubic-bezier(0.4,0,0.2,1) on colour, background and border); the current page's item is inverted (black box, white text). In the home strip the thumbnail under the pointer is drawn about twice the size of its neighbours and its title and one-line description are shown bottom-left (element transition 0.75 s cubic-bezier(0.4,0,0.2,1)). On the work index the hovered image is dimmed and its title underlined. No computed change on press — [Mother Design](https://www.motherdesign.com/)
- Pentagram: links carry 0.2 s cubic-bezier(0.25,0.46,0.45,0.94) transitions; the wordmark does not change on hover. Work-thumbnail hover was not captured — [Pentagram](https://www.pentagram.com/)
- Manual: logo opacity 1 to 0.6 on hover (0.2 s). Hovering a case card makes 10 extra elements visible (a small pill label over the image); the image has an opacity transition of 0.3 s cubic-bezier(0.4,0,0.2,1) with 0.1 s delay; other links use 0.15 s ease. No press change — [Manual](https://manual.studio/)
- COLLINS: in the programmes list the hovered row becomes a dark rounded bar with white text and an arrow at the right, and the other rows drop to pale grey. Buttons use long transitions: 0.7 s cubic-bezier(0.215,0.61,0.355,1) and 0.8 s cubic-bezier(0.19,1,0.22,1) — [COLLINS](https://wearecollins.com/)
- Base Design: hovering a tile adds a second caption line under the client name (for example "The art of being very."); the image has a 0.15 s ease-out opacity transition and some tiles show a different image between captures. Controls use 0.15 s ease-out — [Base Design](https://www.basedesign.com/)
- ViV: hovering a news tile fades a hidden image in (opacity 0 to 1); the nav word "Artists" gains an underline; in the artists overlay a portrait floats over the name under the pointer — [ViV](https://vivmgmt.com/)
- Porto Rocha: the only hover change is the card background going from rgba(0,0,0,0.04) to rgba(0,0,0,0.08) over 0.5 s — [Porto Rocha](https://www.portorocha.com/)
- Order: hovering a project image turns its label and tag line from rgb(120,120,120) to white (text and underline colour); the image itself does not change — [Order](https://order.design/)
- Signal-A: hovering a case-study row reveals the project title in large serif type with an image floating over the row (179 additional elements become visible) — [Signal-A](https://signal-a.studio/)
- Simon Holm: system cursor hidden on 15 links and replaced by a 30 px custom cursor with mix-blend-mode difference — [Simon Holm](https://www.simonholm.studio/)

### Inferences
- The quiet, transferable hovers are the ones that act on text next to the image rather than on the image: Order (label lights up), Base (second caption line appears), Mother's work index (title underline). These fit an owner who has rejected tilts and zooms.
- Two speed families exist: instant-feeling 0.15 to 0.2 s ease-out for controls (Base, Manual, Pentagram), and slow 0.5 to 0.8 s curves for large surfaces (Porto Rocha, COLLINS). Mixing them by element size looks deliberate; one speed for everything looks default.
- Pressed states appear to be skipped on these sites (no style diff on mouse-down anywhere). A small pressed state would be an addition beyond what the references do, not a copy of them.
- Not to borrow from Mother: the enlarging strip thumbnail and the white-box / inverted-box menu states.

### Gaps
- Stills cannot show easing, overshoot or stagger. Touch behaviour was not tested. Pentagram's thumbnail hover could not be triggered by script.

## Navigation: how many items, labels, fixed or not, any tools (dark mode, sound, index)

### Takeaway
Navigation is four to six plain words, or one button. Tools (cursor picker, sound, dark mode, marquee) are a Mother signature; elsewhere the only "extra" that recurs is a small live clock (4 of 13 sites) or a view/filter control placed with the work rather than in the header.

### Cited Findings
- Mother Design: fixed, transparent 85 px header. Left: boxed bar of heart + Work, Information, News, Contact (each 43 px tall, 16 px text, 16 px side padding). Centre-right: a 500x45 px box with 1 px black border, 85% white fill and 4 px backdrop blur containing a scrolling line "We Have a Store in LA" that links out. Right: four 45x43 px icon buttons (a dot/target, a cursor arrow, a music note, a crescent moon). Clicking the cursor button replaces the marquee with a row of about ten alternative cursor icons. Work index has "View: Image / List" and "Filter by: Categories (27)". Phone: one bar with heart, marquee and a hamburger — [Mother Design](https://www.motherdesign.com/)
- Pentagram: Work, About, News, Contact, a search icon, Archive: six items at 13 px, right-aligned; header not fixed. A floating pill "We design [Everything] for [Everyone]" with two drop-downs stays on screen while scrolling and acts as the filter — [Pentagram](https://www.pentagram.com/)
- Manual: logo plus one 20 px round menu button; nothing else in the fixed 63 px transparent header — [Manual](https://manual.studio/)
- COLLINS: logo plus a two-line menu icon in a fixed 74 px transparent header. The opened menu is a full dark screen: Case Studies, Programs, Arts & Culture at 72 px serif; a pill "Work with us"; Team, Careers, Press; three story thumbnails; newsletter field; three social links — [COLLINS](https://wearecollins.com/)
- Base Design: fixed white top bar: "Base", a two-state PROJECTS / INDEX switch (active side filled black), search and menu icons, all as outlined boxes. Fixed white bottom bar: FILTER, plus and minus buttons, and NOW. Menu items: Projects, Index, About, Contact, Press, Jobs, Instagram, LinkedIn — [Base Design](https://www.basedesign.com/)
- ViV: fixed 41 px transparent bar split into corners: "+ Artists" far left, "News / About / All" right of centre, "Production +" far right. On phone the two corner labels are rotated vertical — [ViV](https://vivmgmt.com/)
- Porto Rocha: no top nav; the sticky left sidebar is the navigation: a "Show all projects" toggle switch, logo, clock, an "About us" card and the project list — [Porto Rocha](https://www.portorocha.com/)
- Order: work, contact, index, otf, change: five lowercase 12 px mono words at the left, logo right; header fixed, 195 px tall, rgba(20,20,20,0.85) with 9 px blur — [Order](https://order.design/)
- Signal-A: HOME, CASE STUDIES, ARCHIVE, ABOUT, CONTACT, FOLLOW as six columns under rules, fixed, 39 px, white; the current page is marked with a dot; local time and cities shown beside it — [Signal-A](https://signal-a.studio/)
- Simon Holm: Featured (06), Index (06), About, email and phone, role, local time "23:29 (CET)"; "[←] Prev / Next [→]" written as keyboard hints — [Simon Holm](https://www.simonholm.studio/)
- Live clocks also at Koto ("22:46 UTC+0") — [Koto](https://koto.com/)

### Inferences
- The improved site's boxed segmented menu is the single most Mother-like element (Base Design is the only other site with boxed controls, and it boxes everything). The non-Mother alternatives observed: plain words on the margin (Pentagram, Order), words under short rules (Signal-A), words pushed to the corners with a "+" (ViV), or one button (Manual, COLLINS). For a site with three or four destinations, plain words are the lowest-risk option.
- Item counts next to labels ("Featured (06)", "Categories (27)", "All (188)") are a recurring small detail that makes a list feel curated and exact.
- An "Index" as a second view of the same work (Base's PROJECTS / INDEX switch, Mother's Image / List, Order's index) fits a filterable work list well, and it places the control with the work instead of in a toolbar.
- Big-agency only: search, archive, sector filters, careers, press, programmes, shop/store links.

### Gaps
- Mother's dark-mode and sound buttons: my scripted clicks did not change the measured page background and no audio element was present, so I can confirm the icons exist but not what they do. Order's "change" and "otf" items were not opened.

## Loading and page changes: is there a loader, a transition between pages (say only what you can verify)

### Takeaway
Eight of ten sites show no loader: real layout is on screen within about a second, with images settling in through placeholders, blur-up or a short fade. Page changes are short fades through the page's own background colour. Mother's black logo loader and fade-through-black are the slowest and most theatrical of the set.

### Cited Findings
- Mother Design: full black screen at 0.35 s and 1 s; white logo variant at 2.5 s; plain "Mother Design" on white at about 5 s; work strip by 7 s. After clicking a project (same-document navigation): page dimmed at 0.4 s, almost black at 0.6 s, black at 1.3 s, new page drawn at 3.4 s (frame times include screenshot overhead) — [Mother Design](https://www.motherdesign.com/)
- Pentagram: no loader; header and filter pill on white at 0.35 s, hero imagery by 1 s. Page change not captured — [Pentagram](https://www.pentagram.com/)
- Manual: no loader; header only at 0.35 s, statement and hero at 1 s; on phone the statement's later words are paler than the earlier ones at first paint (a word-by-word reveal caught mid-way). Page change is a full document load: blank off-white with header, then title line and hero — [Manual](https://manual.studio/)
- COLLINS: no loader; the headline is on screen at very low opacity at 0.35 s and at full strength by 1 s. Page change is same-document: one frame of empty off-white, then the new page — [COLLINS](https://wearecollins.com/)
- Base Design: no loader; at 1 s the grid is laid out as outlined grey rgb(238,238,238) boxes with captions already in place, images filling in after. Page change is same-document: the new title is visible at low opacity with an empty image area, then complete — [Base Design](https://www.basedesign.com/)
- ViV: no loader screen; nav on blank white at 0.35 s, logo part-drawn with images at 1 s. Page change (uses swup): one small image centred on empty white, then the new page — [ViV](https://vivmgmt.com/)
- Porto Rocha: blank white at 0.35 s, complete at 1 s. Page change is same-document: sidebar stays put, right pane shows old and new content cross-faded in one frame — [Porto Rocha](https://www.portorocha.com/)
- Order: no loader; first image blurred at 0.35 s and sharp at 1 s. Page change is a full load with the same blur-to-sharp — [Order](https://order.design/)
- Signal-A: content present at 0.35 s; full document load between pages — [Signal-A](https://signal-a.studio/)
- Simon Holm: loader screen (name left, role right, monogram centre, small counter) visible from 0.35 s to at least 2.5 s; site at 7 s. Page change (uses Barba): one dark empty frame, then the new page — [Simon Holm](https://www.simonholm.studio/)

### Inferences
- "No loader, layout first, pictures settle" is the dominant restraint pattern. Base's version (captions and outlined boxes immediately, images later) and Order's (blur-up) both keep the page stable while media arrive, which matters for a site whose hero is a 3D ring of 29 stills: the ring's frame, labels and list can be present at once and the stills can settle in.
- When there is a page transition, it is a fade through the site's own background (off-white at COLLINS, dark at Simon Holm), never a coloured wipe; the persistent element (Porto Rocha's sidebar, every site's header) does not move.
- Mother-specific: black loader with drawn logo variants, fade through black.

### Gaps
- Exact durations and easings of loaders and page transitions cannot be verified from stills; frame times above are when a still was captured, and my first frame after a click was often later than intended. Reduced-motion behaviour was not tested.

## Footer: how the site ends

### Takeaway
There are three endings: the name or symbol at huge scale over compact contact columns (Mother, Pentagram, ViV, Simon Holm), one sentence of invitation (Manual), or nothing at all — the page simply stops after the last project or a "next project" block (Base, Order, Porto Rocha, Koto's single line).

### Cited Findings
- Mother Design: a full-screen (900 px) white footer: "Mother Design" at 226 px, a full-width hairline, three office columns (city with arrow in weight 600, address, grey email), a newsletter form set off by a vertical hairline with 10 px consent text, and a last row with a one-line statement that differed between two loads ("Mother Design smells like pie and cardstock." and "Mother Design is a small branding studio with massive heart."), "View Mother Family", social links, Privacy, copyright and Credit — [Mother Design](https://www.motherdesign.com/)
- Pentagram: black footer 1,687 px tall: news list, new-business emails for four offices, open positions, an about paragraph, the very large white wordmark, then a row of small links; text 13 px rgb(140,140,140) — [Pentagram](https://www.pentagram.com/)
- Manual: 382 px: "Let's work together." at 60 px serif with individual letters coloured (different letters in two captures), "Sign up for our newsletter", four 10 to 11 px uppercase links including the build credit, and the round badge at right. Case pages end with previous / next project cards and a "View All Work" pill — [Manual](https://manual.studio/)
- COLLINS: full-screen brown-black footer identical to the open menu: three 72 px serif links centred, one white pill, three small links, newsletter field, three social links. No logo, no address — [COLLINS](https://wearecollins.com/)
- Base Design: no footer on the home grid (only the fixed bottom bar). Case pages end with "NEXT" (one large image and title) and "RELATED" (two small ones) and a boxed "PRIVACY AND TERMS" — [Base Design](https://www.basedesign.com/)
- ViV: full-screen pale grey: four short lines at 43 px serif with italic emphasis ("ViV is artist management. ViV is production. We make beautiful work. Come create with us."), three 14 px link columns (Artists, Explore, Connect), the large logo bottom-left, a copyright line bottom-right — [ViV](https://vivmgmt.com/)
- Porto Rocha: no footer; the home page is a 49,715 px feed; a case page ends with a credits list and "Download Project Images" — [Porto Rocha](https://www.portorocha.com/)
- Order: no footer element; the page ends with a press list in 12 px mono columns — [Order](https://order.design/)
- Signal-A: contact columns and "Schedule a discovery call", then a scrolling strip of the studio name in three typefaces — [Signal-A](https://signal-a.studio/)
- Simon Holm: case page ends with two next-project images, then the large monogram and a one-line row of contact details — [Simon Holm](https://www.simonholm.studio/)
- Koto: a 66 px single line, "© 2015-2026 Privacy Policy Terms of Use Cookies", 14 px rgb(89,89,89) — [Koto](https://koto.com/)

### Inferences
- A giant typed wordmark across the footer is shared by Mother and Pentagram and is the most quoted "studio site" ending; the improved site's giant "Hugo + Dean" is therefore read as Mother. The non-Mother endings that would suit two people: Manual's single invitation line with the brand colour touched into it, ViV's and Simon Holm's symbol (the disc) at scale instead of the typed name, or COLLINS's footer-as-menu (three big destinations).
- Project pages nearly always end by handing the visitor to the next project (Mother, Manual, Base, Simon Holm) before any footer; this matters more for a portfolio than the footer design.
- Big-agency only: office columns, newsletter forms, job listings, news lists, legal link rows.

### Gaps
- Whether Mother's footer letters animate (they are separate spans) and whether Manual's letter colours respond to the pointer cannot be told from stills.

## Which of these details would suit a two-person writer/director brand with real client work, and which are specific to a big agency?

### Takeaway
What transfers is discipline, not furniture: one margin, four or five type sizes with a single display jump, ink plus one grey, the orange spent in one place, hovers that change text rather than move pictures, no loader, a quick fade between pages, and an ending that hands over to the next project. What should not transfer is Mother's toolbar-and-wordmark kit and the apparatus of scale (offices, news, sectors, careers, programmes, awards).

### Cited Findings
- Sites of small practices in the sample keep the first screen almost wordless: ViV 60 characters, Order 72, Simon Holm one project title, Uncommon 26 — [ViV](https://vivmgmt.com/), [Order](https://order.design/), [Simon Holm](https://www.simonholm.studio/), [Uncommon](https://www.uncommon.studio/)
- Order labels each project with one 12 px mono line: project name followed by underlined discipline tags (for example "Salt Lick on Salt Creek  Identity  Packaging  Website"), grey until hovered — [Order](https://order.design/)
- Base Design shows client name only, and adds the one-line idea on hover; Mother's work index shows a bold title and a grey one-line description under every thumbnail — [Base Design](https://www.basedesign.com/), [Mother Design](https://www.motherdesign.com/)
- Mother's and Manual's case pages put scope and credits in a short labelled block near the top (Mother: "What we did", "Industries"; Manual: "SCOPE", "CREDITS" with named photographers, illustrators and client team) and keep all running text at one size (16 px at Mother, 18 px at Manual) — [Mother Design](https://www.motherdesign.com/), [Manual](https://manual.studio/)
- ViV, a roster-and-production company closest in trade to a director duo, uses no accent colour, no grey text, no hairlines and four type sizes, and lets a filter line with counts ("All (188) / Lifestyle (39) / Footwear (13) / ... / Motion (05)") do the organising — [ViV](https://vivmgmt.com/)
- Agency-scale apparatus observed: three or four office address blocks (Mother, Pentagram), newsletter forms (Mother, Manual, COLLINS), job listings (Pentagram, Manual, Base), news feeds (Pentagram, Porto Rocha, Manual), sector and discipline filters with dozens of categories (Pentagram, Mother 27, twks), awards laurels (COLLINS), a programmes catalogue (COLLINS), cookie-consent panels (Pentagram, Manual, Base, Koto, twks, Uncommon), a shop or store link (Mother, Uncommon) — respective sites linked above
- Details the owner has already rejected were present on these reference sites: tickers / marquees (Mother header, Signal-A footer), custom cursors (Mother's cursor picker, Simon Holm), a sound control (Mother), a narrow display serif (ViV), a condensed display face (Koto, Signal-A), an introductory tagline sentence (Manual, twks, Signal-A, Porto Rocha's "About us" card) — respective sites linked above

### Inferences
Suits a two-person writer/director site (principles, with the site each was seen on):
- One outer margin used by logo, menu, list and footer alike; pick it once (20 to 32 px for a tool-like feel, about 100 px for a gallery feel) and never break it (all ten sites).
- A four- or five-step type scale with one display size; Geist at 400 to 500, about -0.03 em, line-height 1.0 for the display step; Geist Mono only at 11 to 12 px for credits, counts and dates (Pentagram, Manual, Order, Signal-A).
- Ink plus exactly one grey; consider a slightly warm near-black instead of #000 for ink and rules (COLLINS, Manual). Grey-by-default list rows with full ink on the active or hovered row (Order).
- Orange in one place only. The references spend zero UI colour, so every orange element will be noticed: the logo disc, and at most one small state marker (Manual's single coloured rule and coloured letters are the model of "small").
- Work list as a credits list: client, title, role (written / directed), year, as one mono line per project, with counts on the filters ("Directed (12)") (Order, ViV, Simon Holm, Mother's Categories (27)).
- Hover acts on the words: second line appears, label goes from grey to ink, title underlines (Base, Order, Mother's work index). No motion on the still itself.
- No loader; frame, labels and list on screen immediately, stills settle in via neutral placeholders or blur-up (Base, Order). If the 3D ring needs time, the rest of the page should not wait for it.
- Page change as a short fade through the off-white stage with the menu staying still (COLLINS, Porto Rocha).
- Project page: full-bleed lead image or film frame, title and one line at display size, a small labelled credits block, one text size for everything else, and "next project" before the footer (Mother, Manual, Base, Simon Holm).
- An ending that is not a typed wordmark: one invitation line with contact, or the disc symbol large once (Manual, ViV, Simon Holm).
- Optional small "alive" detail that is not a ticker or sound: item counts, or a single local time for the pair (Porto Rocha, Koto, Signal-A, Simon Holm). This is a mild trend; use at most one.

Distinctive to Mother Design and NOT to borrow (the improved site already overlaps on the first and last of these):
- The boxed, segmented menu bar with hard 1 px black borders, white-box hover and inverted active state.
- The row of tool icons (cursor picker, sound, dark mode) and the boxed marquee link.
- The heart-in-a-box home button and the multi-variant drawn-logo loader on black.
- The pale grey stage with a single horizontal strip of small thumbnails where the hovered one enlarges, caption pinned bottom-left.
- The 2x2 grid of single words ("Rigor / Rebellion / Depth / Care") divided by hairlines over a photograph, and the stacked capability list in grey with one black item.
- Fade-through-black page changes.
- The full-width typed studio name at 200+ px above a hairline and contact columns as the footer.
- The exact type recipe: one grotesk, -0.04 em at 60 to 226 px, pure #000 rules, zero radius everywhere.

Specific to big agencies (skip): office columns, newsletter and careers blocks, news and press feeds, sector / discipline taxonomies, awards laurels, programme catalogues, search, archives, shops, cookie panels, and very long case studies (Mother's case page is 30,257 px; Manual's 25,705 px).

### Gaps
- I did not find design-press or award write-ups that explain the reasoning behind these sites (searches returned only listings; the one interview found, about ViV, returned 403), so every "why" above is my inference from what is on screen.
- No site in the sample belongs to a writer/director duo; ViV (artist management + production) and Simon Holm (solo designer) are the nearest in scale. Production-company and director sites were outside this brief.
- Mother Design's own site was not found in any 2025 to 2026 award listing or press piece in my searches, so its standing as a reference rests on the owner's choice, not on recognition I could verify.
