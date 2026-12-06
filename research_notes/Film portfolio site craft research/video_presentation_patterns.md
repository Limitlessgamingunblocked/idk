# How film, commercial and music-video portfolio sites present video (observed 2026-12-05)

Method note (not a section): every "Cited Findings" bullet below is an **Observed** fact from a headless Chromium run in the research sandbox on 2026-12-05 (1440x900 desktop, 390x844 phone), read from `report.json` / my click script output and from the screenshot contact sheets (`/home/user/research/out/r3_*` and `r3c_*` in the sandbox). Every "Inferences" bullet is **Inferred**. Limits that apply to everything: screenshots are stills taken at fixed moments (first paint, +2s, +5s, hover, scroll; for clicks +0.7s and +3.5s), so animation timing and easing cannot be seen; sound cannot be heard (only the `muted` property and control labels are read); the sandbox browser forces autoplay on, so "playing" on arrival could in principle be an artefact, although every home-page video reported here was also `muted`, which real browsers allow to autoplay. "Playing with sound" was only ever observed after a real click, which real browsers also allow.

Sites opened and used (13): Biscuit Filmworks, PRETTYBIRD, Somesuch, Iconoclast, Division, Stink Films, Park Pictures, Caviar, Academy Films, Smuggler, Riff Raff Films (production companies / director rosters); Moxey and Ciel Rose (small studios; Ciel Rose is a two-person director + DoP duo). Could not open: listed under Gaps of the first question.

## Home page: is footage playing on arrival, how (muted, looping, full-bleed or tiles), and how many videos load?

### Takeaway
Moving film footage on arrival is the norm: 10 of 13 sites had footage moving by the +5s capture (most by +2s; the exceptions were Somesuch's editorial home page, Smuggler's drawn animation, and Riff Raff, where it could not be confirmed). It is always muted, always without visible controls, and never accompanied by a sound control on the home page. The split is between one full-bleed film at a time (Biscuit, Iconoclast, Division, Academy, Park, Moxey) and a scrolling feed of autoplaying tiles (PRETTYBIRD, Stink, Caviar, Riff Raff, Somesuch); the better-engineered ones only play what is in view.

### Cited Findings
- Biscuit: first paint is black; by +2s one full-bleed `<video>` (1440x900; autoplay, muted, loop, no controls; 1 video element, 0 iframes) plays behind a three-column list of 30 director names; the logo is the only large type (76px). While the pointer rested over the name list during the scroll steps, three different backgrounds were captured (two different films and a flat grey frame) and the name under the pointer was dimmed — [Biscuit Filmworks](https://biscuitfilmworks.com/us/commercial/)
- PRETTYBIRD: first paint is black with the logo only (loader); then a 21,938px-tall feed in which film tiles (director name 100px uppercase, client + title 36px, set over the moving picture) alternate with news headlines (60px). 12 `<video>` elements, all autoplay/muted/loop/no controls and all 12 reported playing at once (first 1344x742, the rest 1280 wide) — [PRETTYBIRD](https://prettybird.co/us/)
- Somesuch: white editorial page, very large black headlines, pictures and clips at varied sizes and positions; only 1 `<video>` in the DOM at load (840x675, muted, loop, autoplay attribute false, not yet playing when measured); page is 25,652px tall. Its Archive page is where the motion is (next question) — [Somesuch](https://somesuch.co/)
- Iconoclast: footage is visible at the very first screenshot (0.6s). One full-bleed video (1440x900; autoplay, muted, loop=false, no controls) with a numbered index "1 2 3 … 10" bottom-left and "CLIENT (bold) / DIRECTOR" bottom-right; later screenshots show index 2 with a different film, i.e. a 10-film sequence, no page scroll (page height = viewport) — [Iconoclast U.S.](https://iconoclast.tv/us/)
- Division: dark first paint showing only the title line, picture arrives by +2s. Full-bleed preview with "Director" in 84px serif white and the client in the same size in grey. 11–12 `<video>` elements (muted, loop, autoplay attribute false), but exactly 1 playing at any time; page height = viewport and scrolling moves to the next film — [Division](https://us.division.global/)
- Stink: black screen with small logo for more than 2s (loader), then an edge-to-edge mosaic of tiles of mixed sizes (960x540, 480x540, 480x720, 480x270). 90 `<video>` elements in the DOM, only 2 playing at the top of the page (the ones in view); client + director in 10px type bottom-left of each tile; some tiles are type-only cards ("WELCOME DARIUS MARDER") — [Stink Films](https://stinkfilms.com/united-kingdom)
- Park Pictures: six full-bleed films stacked vertically (each 1600x900 at y = 0, 900, 1800 …), each a **Vimeo iframe** `player.vimeo.com/video/ID?muted=1&controls=0&dnt=1&loop=1&quality=1080p`; first paint shows a heavily blurred poster with the wordmark, a spinner at +2s, sharp moving picture by +5s; "Client - Title" and director in small type bottom-left of each — [Park Pictures](https://parkpictures.com/)
- Caviar: intro shows the CAVIAR wordmark as a window with footage visible through the letters, then a light-grey feed of clips; 16 `<video>` elements (autoplay, muted, loop), 11 playing; caption centred under each clip: "Client – Title" 26px, "By – Director" 16px — [Caviar](https://caviar.tv/los-angeles/)
- Academy: full-bleed slideshow with centred small-caps "CLIENT 'TITLE'" and director beneath, prev/next arrows at the edges; 8 `<video>` elements (autoplay, muted, loop) of which only 2 had a source loaded and were playing; the other 6 were empty — [Academy Films](https://usa.academyfilms.com/)
- Smuggler: no film footage on the home page at all; one full-bleed muted autoplay video (loop=false) of an animated charcoal drawing of a bird on a cream ground, navigation appears after it; news list below — [Smuggler](https://smugglersite.com/)
- Riff Raff: dense mosaic with a fixed left sidebar; 613 `<video>` elements in the DOM, the first 12 measured had no source and zero size (lazy), page is 112,767px tall — [Riff Raff Films](https://www.riffrafffilms.tv/)
- Moxey: black first paint, then one full-bleed muted looping video with the project list as small bracketed text lines that include each film's client and running time ("[ LYSE ] [ 00:30 ]") — [Moxey](https://moxey.no/)
- Ciel Rose (two-person duo): gradient loader, then one centred 16:9 frame occupying roughly half the viewport width on a pale gradient ground (not full-bleed), a numbered 01–10 index beneath it and an "OPEN PROJECT" label on the frame; 21 `<video>` elements, 1 playing — [Ciel Rose](https://cielrose.tv/)
- No home page exposed any sound/mute/volume control (the `soundUi` scan was empty on all 13; the two matches were film titles containing the word "sound") — e.g. [Division](https://us.division.global/), [PRETTYBIRD](https://prettybird.co/us/)

### Inferences
- Inferred: on Biscuit the background film is swapped to the hovered director's film (the backgrounds changed only while the pointer sat on different names); I did not isolate this with a controlled hover.
- Inferred: "one thing moving at a time" (Division, Iconoclast, Biscuit, Academy, Moxey, Ciel Rose) reads as more controlled than "everything moving" (PRETTYBIRD 12/12, Caviar 11/16). For a restrained two-person brand whose hero is already a 3D ring of stills, the transferable principle is not "add a hero film" but "if anything moves on arrival, let exactly one thing move, silently, with no controls".
- Inferred: black/blank loaders of 2s+ (Stink, PRETTYBIRD, Biscuit) are the cost of waiting for video before revealing the page; Iconoclast shows that footage at first paint is achievable. Timing here may be slower than real life because of the sandbox network.

### Gaps
- Could not open (never described from memory): `https://www.lawebdecanada.com` (CANADA) — `net::ERR_SSL_VERSION_OR_CIPHER_MISMATCH`; `https://www.objectandanimal.com` — `net::ERR_NAME_NOT_RESOLVED`; `https://www.salomonligthelm.com` — `net::ERR_NAME_NOT_RESOLVED`; `https://nakedcityfilms.com` — HTTP 429 "Vercel Security Checkpoint — Failed to verify your browser"; `https://mjz.com` — HTTP 200 but only the words "DIRECTORS CONTACT SALES" rendered, 0 videos, effectively blank in headless; Codrops articles (`tympanus.net`) — Cloudflare "Just a moment…" challenge, so the write-ups below are quoted from search-result summaries only.
- `https://www.jasonbergh.com` opened (140 `<video>` elements, self-hosted on CloudFront, Webflow + GSAP + Lenis per report.json) but I did not review its screenshots, so it is not described.
- How long each loader really lasts and how the footage fades in cannot be read from stills.

## Work listing: stills or moving previews, and what happens on hover?

### Takeaway
Listings are mostly moving, not still: either tiles that silently loop when in view (no hover needed) or a text list where the hovered/active line decides which single film plays behind or beside it. Pure stills-until-hover grids exist (Park Pictures, Academy, Smuggler's visible tiles) and look calmer; nobody observed uses zoom/tilt on hover — hover feedback is a title overlay, dimming of the other items, corner marks or a play triangle.

### Cited Findings
- Somesuch Archive: justified rows 250px high with mixed aspect ratios (444x250, 311x250 and vertical 141x250 side by side); 17 `<video>` elements, 7 playing (those in view) without any hover; caption under each in 14px: "Director: Client, Title"; filters "All / Commercial / Music / Stills". Hover on the first project changed nothing measurable (same 7 playing) — [Somesuch Archive](https://somesuch.co/archive)
- PRETTYBIRD work list: a stacked text list (director 100px, client and title 36px) over one large shared picture area; 13 `<video>` elements all reported playing, but only the active item's video has a size (the rest are 0x0); the next item's text is shown greyed bottom-right — [PRETTYBIRD Brand Content](https://prettybird.co/us/work/brand-content/)
- Biscuit director page: a horizontal full-screen slider — 28 `<video>` elements (14 reported playing), two of them 1440x900 side by side at x=0 and x=1440; director name and client at 80px over the picture, "See More" link, prev/next arrows at the screen edges, a thin progress bar along the bottom, "Reel" and "Bio" links in 18px bottom-left — [Biscuit / Andreas Nilsson](https://biscuitfilmworks.com/us/commercial/andreas-nilsson/)
- Iconoclast directors page: three columns of names over one full-bleed looping muted film; on hover the hovered name stays white and all other names dim; still 1 video playing — [Iconoclast directors](https://iconoclast.tv/us/directors)
- Iconoclast director page: a 1440x603 hero film plus a row of three 480x297 film tiles and a "VIEW MORE" control; the tile videos are muted/loop with autoplay off and were not playing until interacted with — [Iconoclast / Akinola Davies Jr](https://iconoclast.tv/us/directors/akinola-davies)
- Division home/list: `videosPlayingAfterHover` = 1; before the pointer moved the Apple preview was the one playing, after moving to the Moncler item the Moncler preview was the one playing — always exactly one — [Division](https://us.division.global/)
- Stink: `videosPlayingAfterHover` = 2 in the standard run; tiles in view loop on their own; the hovered tile gains thin white corner brackets and its caption — [Stink Films](https://stinkfilms.com/united-kingdom)
- Park Pictures work list: two-column grid of **stills** (0 `<video>`, 0 iframes on the page), title and director in 18px under each; hovering a tile shows a small play triangle in its centre; `videosPlayingAfterHover` = 0 — [Park Pictures Work](https://parkpictures.com/work)
- Academy director page: three-column grid of 408x230 stills (one tile is an autoplaying muted loop); hovering a tile darkens it and shows the title in small caps centred on it — [Academy / Jonathan Glazer](https://usa.academyfilms.com/jonathan-glazer)
- Smuggler work list: three-column grid of 447x251 tiles on cream; the 20 visible tiles are `<video>` elements with autoplay off and not playing (they read as stills), each duplicated by a hidden 0x0 video that is playing; caption in very small uppercase: client left, director right, title on a second line — [Smuggler Work](https://smugglersite.com/work/)
- Caviar feed: clips loop in place (11 of 16 playing) with no hover dependency — [Caviar](https://caviar.tv/los-angeles/)
- `videosPlayingAfterHover` from the standard script, for completeness: Division 1, Stink 2, Park 0, mjz 0, Smuggler 1 and Caviar 16 (in the last two the script hovered a navigation link, not a work item, so the number is just "what was already playing"); Biscuit, PRETTYBIRD, Somesuch, Iconoclast, Academy, Riff Raff returned null because the hover target could not be reached within 3s — [Biscuit](https://biscuitfilmworks.com/us/commercial/), [Caviar](https://caviar.tv/los-angeles/)

### Inferences
- Inferred: the owners' existing pattern (a still, then the silent film, follows the pointer over a text list) sits in the same family as Biscuit / Iconoclast / PRETTYBIRD / Division: text list + exactly one silent moving picture chosen by the pointer. It is a mainstream pattern at the top of the industry, not an oddity; the differences are that the leaders pin the picture (full-bleed or a fixed stage) rather than letting it follow the pointer, and that they dim the non-hovered lines.
- Inferred: "dim the other names on hover" (Iconoclast, Biscuit) is the cheapest restrained hover signal observed and needs no video work at all.
- Inferred: Smuggler's hidden duplicate videos are probably a preload/pre-decode trick so the visible tile can start instantly on hover; I did not observe the hover itself there.

### Gaps
- Whether Somesuch, Smuggler and Iconoclast tiles do anything further on hover (cross-fade, sound) is not visible in single stills.
- The standard script's hover step failed on 6 of 13 sites; hover behaviour there comes only from my own click script's hover screenshot.

## Opening a film: in place, overlay or own page? Custom player or standard embed? Visible transition?

### Takeaway
Every site where I managed to open a film (9 of 9) gives each film its own URL and shows it alone on a dark (or plain) stage with a clear Close/Back; none opened a film inline inside the list. Players split almost evenly: standard Vimeo iframe with the branding switched off (Biscuit, PRETTYBIRD, Caviar), a standard YouTube embed (Academy), or a custom-drawn control row (Somesuch, Iconoclast, Division, Stink, and Park Pictures, which draws its own controls over a chromeless Vimeo iframe). No thumbnail-to-film "morph" was visible; what was captured mid-transition is a plain fade or a loader.

### Cited Findings
- Biscuit film page: own URL; black page; **standard Vimeo iframe** 1380x727 with `byline=0&portrait=0&autoplay=1&color=ffffff&playsinline=1&title=0&autopause=1` (the page passes `controls=undefined`); the normal Vimeo control bar is visible (play/pause, scrubber, volume, settings, fullscreen); one caption line centred beneath: `Andreas Nilsson "Apple"`; "Close" top-right; Vimeo's spinner was showing at +2s and the first frame by +5s — [Biscuit / Apple](https://biscuitfilmworks.com/us/commercial/andreas-nilsson/apple-garrett/)
- PRETTYBIRD: clicking a film changes the URL (`/us/featured/apple-the-dreamer/`) but the list page stays loaded underneath (same 12 videos, same page height) — it is a routed **overlay**: a black "video-stage" 1216x720 containing a standard Vimeo iframe (`byline=0&portrait=0&autoplay=1&color=ffffff&controls=1&playsinline=1&title=0&autopause=1`, unlisted videos carry an `h=` hash); at +0.7s the stage is black with the credit line and a circled × already in place, at +3.5s the Vimeo control bar is in, picture follows; a sliver of the neighbouring project shows at the right edge — [PRETTYBIRD / Apple – The Dreamer](https://prettybird.co/us/featured/apple-the-dreamer/)
- Caviar: own URL; light-grey page; standard Vimeo iframe 1167x652 with the same parameter set as PRETTYBIRD; title 26px above, "By – Director" 16px below; "PREV / × / NEXT" stacked at the right edge in 12px; the feed's 16 videos are gone from the DOM — [Caviar / Chili's – Lizzo](https://caviar.tv/los-angeles/featured/chilis-lizzo/)
- Academy: own page; a **standard YouTube embed** 1248x702 (via an oEmbed proxy) with YouTube's title bar, red play button and "Watch on YouTube" badge visible; title and director in 15px small caps below; "More Jonathan Glazer work" row of three stills — [Academy / Gentle Monster](https://usa.academyfilms.com/portfolio/intelligent-eyewear-gentle-monster)
- Somesuch: own page (`/projects/…?slide=1`); at +0.7s the archive grid was captured mostly faded to white (a cross-fade between pages); film at 1400x788, nearly full width, on white; **custom player**: Pause bottom-left, "0:00 / 1:27" in 14px, Mute and Fullscreen bottom-right; header line "Director: Client, Title" in 14px and "Back to Archive" — [Somesuch project](https://somesuch.co/projects/willrobson-scottnikexlegoshootingforthestars?slide=1)
- Iconoclast: own URL per film; black full-viewport stage with a `<video>` 1440x900 (no native controls); **custom controls**: play/pause bottom-left, a hairline timeline across the bottom, mute icon and fullscreen bottom-right, × top-right, director name and film title top-left; a non-widescreen film was shown centred with rounded corners; at +0.7s the stage was black with the controls already drawn — [Iconoclast film](https://iconoclast.tv/us/directors/akinola-davies/kokoroko-da-du-dah)
- Division: own URL; at +0.7s a dark screen with a small ring loader; then the film full-bleed 1442x900; **custom controls as words** in 10px uppercase: "PAUSE" bottom-left under a hairline timeline, "Gabriel Moses MONCLER" 16px bottom-centre, "SOUND ON" and "FULLSCREEN" bottom-right, "CLOSE" top-right; in the later screenshot (pointer idle) no controls are visible — [Division film](https://us.division.global/videos/moncler-andre-3000)
- Stink: own page; black; film 1440x810; **custom controls**: pause and mute bottom-left, progress bar, "01:41" in 12px, fullscreen bottom-right; no title or credit visible on screen besides the controls — [Stink / KOKO](https://stinkfilms.com/project/koko)
- Park Pictures: URL changes to `/video/slug`; a "full-video-player" fills the viewport; the picture is a **Vimeo iframe with Vimeo's controls off** (`muted=1&controls=0&dnt=1&loop=1&quality=540p`), with the site's own controls drawn over it: Pause, timeline with times in 15px, "Unmute", "Full Screen"; along the bottom a strip of thumbnails and titles of other films; the site calls Vimeo's oEmbed endpoint for each film — [Park Pictures film](https://parkpictures.com/video/nike-chance)
- Smuggler and Riff Raff: opening a film was not observed (my click target was not found / not visible) — [Smuggler Work](https://smugglersite.com/work/), [Riff Raff](https://www.riffrafffilms.tv/uk/directors/the-sacred-egg)
- Second-hand (search summary of a Codrops write-up I could not open): the builders of director Jason Bergh's site call "the transition from a thumbnail to a full-screen video … the most critical moment for a director's site" and say they "ditched standard embeds for a custom-built engine using GLightbox as a base" — [Codrops: Cinematic Presence – Jason Bergh](https://tympanus.net/codrops/2026/02/20/cinematic-presence-the-directors-cut-of-the-jason-bergh-experience/)

### Inferences
- Inferred: a standard Vimeo embed is not a mark of a lesser site. Biscuit (described in LBB search-result summaries as a 2026 British Arrows and AdAge production-company-of-the-year winner; not independently verified here) and PRETTYBIRD both use it; what they do is strip Vimeo's byline, portrait and title, set the accent colour to white, put it on pure black, autoplay it, and reduce the page to player + one caption line + Close. That is fully available to the owners today with their existing embeds.
- Inferred: the visible "transition" on these sites is mostly a short fade to a dark/blank stage and then the player appearing (Somesuch's faded grid, Division's loader, PRETTYBIRD's black stage with the caption already present). A consistent quick fade to a dark stage is the common denominator; an elaborate thumbnail-to-player morph was not seen on any production-company site (it may exist between the two capture moments, so absence is not proven).
- Inferred: PRETTYBIRD's routed overlay keeps the list alive underneath, which should make Close/Back instant and preserve scroll position; the others reload the listing on return.
- Inferred: showing the caption and Close immediately while the embed is still loading (PRETTYBIRD, Iconoclast) hides Vimeo's load delay better than an empty black box with a spinner (Biscuit).

### Gaps
- Easing, duration and whether any shared-element animation happens between 0 and 0.7s are unknown.
- I did not test browser Back, Esc-to-close or keyboard control on any player.
- Vimeo playback itself did work in the sandbox for Biscuit, PRETTYBIRD and Caviar (frames visible), contrary to the warning; for Park Pictures' chromeless iframe the timeline read 00:00 in every capture, so whether it was actually advancing could not be confirmed.

## Sound: is there a mute/unmute control, where, and what is the default?

### Takeaway
Previews are silent everywhere and carry no sound control. Sound belongs only to the opened film: four of five custom players start with sound on after the click and put the mute toggle bottom-right beside fullscreen (Stink puts it bottom-left beside pause); Park Pictures is the exception, starting muted with a visible "Unmute".

### Cited Findings
- All preview/background videos on all sites had `muted: true`; no listing or home page had a sound control — e.g. [PRETTYBIRD](https://prettybird.co/us/), [Stink](https://stinkfilms.com/united-kingdom), [Somesuch Archive](https://somesuch.co/archive)
- Somesuch film player: `muted: false` after the click; "Mute" button at x≈1324 of 1440 (bottom-right), next to fullscreen — [Somesuch project](https://somesuch.co/projects/willrobson-scottnikexlegoshootingforthestars?slide=1)
- Iconoclast film player: `muted: false`, playing; mute icon at x≈1335 (bottom-right), fullscreen at x≈1373 — [Iconoclast film](https://iconoclast.tv/us/directors/akinola-davies/kokoroko-da-du-dah)
- Division film player: `muted: false`, playing; a text toggle reading "SOUND ON" at x≈1272 (bottom-right), 10px uppercase, left of "FULLSCREEN" — [Division film](https://us.division.global/videos/moncler-andre-3000)
- Stink film player: `muted: false`, playing; mute button at x≈76 (bottom-left, immediately right of pause) — [Stink / KOKO](https://stinkfilms.com/project/koko)
- Park Pictures film player: iframe opened with `muted=1`; the custom control reads "Unmute" (i.e. default is silent), placed right of the timeline, left of "Full Screen" — [Park Pictures film](https://parkpictures.com/video/nike-chance)
- Biscuit, PRETTYBIRD, Caviar: sound is whatever the standard Vimeo control bar provides (volume control at the right of the bar); the iframes are opened with `autoplay=1` and no `muted` parameter — [Biscuit / Apple](https://biscuitfilmworks.com/us/commercial/andreas-nilsson/apple-garrett/), [Caviar film](https://caviar.tv/los-angeles/featured/chilis-lizzo/)
- Vimeo's documentation (read via a search summary of Vimeo help-centre articles, not opened directly; the exact article for each statement is not certain): `background=1` hides all controls, autoplays, loops and mutes; adding `muted=0` restores sound; browsers allow muted autoplay but not reliable autoplay with sound without a user interaction — [Vimeo Help: Autoplay and loop embedded videos](https://help.vimeo.com/hc/en-us/articles/12426486963857-Autoplay-and-loop-embedded-videos)

### Inferences
- Inferred: "sound on after a click" works because the click that opened the film counts as the user gesture when the film opens in the same page session (overlay or client-side route). On a cold landing directly on a film URL the same players would likely be blocked or start muted; I did not test cold landings for sound.
- Inferred: for standard Vimeo iframes with `autoplay=1`, whether sound starts depends on the browser's autoplay policy at that moment; Vimeo may fall back to muted autoplay or a play button. The owners' project pages are separate page loads, so a click-to-play poster (or accepting Vimeo's own fallback) is the honest default.
- Inferred: there is an industry consensus that hover/preview sound is not done — consistent with the owners' rejection of sound effects.

### Gaps
- Actual audio could not be heard; "sound on" is read from the `muted` property and button labels only.
- Whether any site remembers the mute choice between films was not tested.

## Where is the video hosted?

### Takeaway
Vimeo is behind most of these sites, but mostly not as an iframe: 7 of 13 pull Vimeo's direct file links into their own `<video>` tags (a paid-plan feature), three use the Vimeo iframe for the full film, one uses a chromeless Vimeo iframe for everything, and the rest self-host or use Simian/Bunny. Previews are almost always separate, shorter or lower-resolution assets from the full film.

### Cited Findings
- Vimeo direct file links in `<video>` (`player.vimeo.com/progressive_redirect/playback/ID/rendition/1080p/file.mp4`, served from `download-video-ak.vimeocdn.com` / `vod-progressive-ak.vimeocdn.com`): Biscuit (backgrounds and slider), PRETTYBIRD (all tiles, 1080p and 720p), Iconoclast (backgrounds 720p–1080p, thumbnails 360p/SD, full film 1080p), Smuggler (home and work grid), Caviar (feed), Stink (full film only), Moxey (home background) — [Biscuit](https://biscuitfilmworks.com/us/commercial/), [Iconoclast](https://iconoclast.tv/us/), [Moxey](https://moxey.no/)
- Vimeo iframe for the full film, direct files for previews: Biscuit, PRETTYBIRD, Caviar — [PRETTYBIRD film](https://prettybird.co/us/featured/apple-the-dreamer/)
- Vimeo iframe for everything (backgrounds at `quality=1080p`, film player at `quality=540p`, both with `controls=0&muted=1&loop=1&dnt=1`), plus Vimeo oEmbed lookups: Park Pictures — [Park Pictures](https://parkpictures.com/)
- Vimeo adaptive stream inside a custom player (`blob:` source with requests to `vod-adaptive-ak.vimeocdn.com`) for the film, and self-hosted short loops for previews (`assets.yesstud.io/…_loop_lq.mp4?start=48.14&length=10`, lengths seen from 1.3s to 10s): Somesuch — [Somesuch Archive](https://somesuch.co/archive)
- Simian (`germany-cdn.gosimian.com`) with separate "…_Preview-….mp4" files for the list and a different full file for the film: Division — [Division](https://us.division.global/)
- Bunny CDN: Stink self-hosts tile clips named "…clip.mp4" / "…thumbnail.mp4" on `films-stink.b-cdn.net`; Ciel Rose uses Bunny Stream (`vz-….b-cdn.net`) — [Stink](https://stinkfilms.com/united-kingdom), [Ciel Rose](https://cielrose.tv/)
- Self-hosted mp4 on the portfolio platform's storage (`blob.fabrik.io`) for loops, YouTube for the full film: Academy — [Academy Films](https://usa.academyfilms.com/)
- Self-hosted on object storage with 360p/480p renditions (`riffraff-r2.jere.app/…renditions/480p.mp4`): Riff Raff — [Riff Raff](https://www.riffrafffilms.tv/)
- Caviar uploads dedicated preview cuts to Vimeo and links their files (file names such as "lowes_nba_thumbnail_video.mp4", "chili's_trim (1080p).mp4") — [Caviar](https://caviar.tv/los-angeles/)
- Mux was not seen on any site opened — [Division](https://us.division.global/)
- Vimeo's help centre (via search summary): direct links to video files for third-party players require a Standard, Advanced, Pro, Business, Premium or Enterprise plan, stop working if the account is downgraded, do not expire, and give only approximate play counts — [Vimeo Help: Direct links to video files](https://help.vimeo.com/hc/en-us/articles/12426150952593-Direct-links-to-video-files)
- Second-hand (search summary of a Codrops write-up): the Moxey site's developer used Vimeo's "Direct links to video files" to get streamable links "easily controlled with JavaScript" for hover previews and a custom player — [Codrops: Developing Moxey](https://tympanus.net/codrops/2024/11/15/developing-moxey-a-behind-the-scenes-look-at-the-process/)

### Inferences
- Inferred: the single most common recipe is "Vimeo account as the asset store, own `<video>` tags for anything silent and looping, Vimeo's own player (or a thin custom one) for the film with sound". If the owners' Vimeo plan includes direct file links, their existing hover preview can use the same approach without leaving Vimeo; if not, it needs short self-hosted preview files or chromeless iframes.
- Inferred: cutting a dedicated 5–10 second low-bitrate preview per film (Somesuch `_loop_lq`, Division `Preview-`, Stink `clip`, Caviar `_trim`) is what makes hover/tile previews start fast; pulling the start of the full 1080p file (PRETTYBIRD, Smuggler) is the lazier variant. For 29 projects this is a one-off batch job.

### Gaps
- Which Vimeo plan the owners have was not part of this task; direct-link availability depends on it.
- File sizes and bitrates of the preview assets were not measured.

## Credits and metadata around a film: what is shown and how large?

### Takeaway
Almost nothing is shown, and it is the same three facts everywhere: director, client/artist, title — as one line. On the film page it is small (10–26px) and sits just under or over the edge of the picture; the large type (80–100px) lives on listings, where the name is the navigation. No year, agency, crew list or description was seen on any film page sampled.

### Cited Findings
- Biscuit film page: single centred line `Andreas Nilsson "Apple"` in small bold type under the player; listing uses 80px for director and client — [Biscuit / Apple](https://biscuitfilmworks.com/us/commercial/andreas-nilsson/apple-garrett/)
- PRETTYBIRD film overlay: one line bottom-left, 24px, weight carries the hierarchy: **Director** regular-weight client **Title**; listings use 100px director / 36px client and title — [PRETTYBIRD film](https://prettybird.co/us/featured/apple-the-dreamer/)
- Somesuch: "Director: Client, Title" in 14px, both under each archive tile and in the film page header — [Somesuch Archive](https://somesuch.co/archive)
- Iconoclast: director name and film title top-left over the stage in small uppercase; home page gives "CLIENT (bold) / DIRECTOR" bottom-right — [Iconoclast film](https://iconoclast.tv/us/directors/akinola-davies/kokoroko-da-du-dah)
- Division: "Director CLIENT" 16px centred in the control row; home uses 84px serif with the client in grey — [Division film](https://us.division.global/videos/moncler-andre-3000)
- Stink: nothing but the running time (12px) on the film page; tiles carry client + director at 10px — [Stink / KOKO](https://stinkfilms.com/project/koko)
- Caviar: "Client – Title" 26px above the player, "By – Director" 16px below — [Caviar film](https://caviar.tv/los-angeles/featured/chilis-lizzo/)
- Academy: title and director in 15px letter-spaced small caps under the embed — [Academy film](https://usa.academyfilms.com/portfolio/intelligent-eyewear-gentle-monster)
- Park Pictures and Smuggler listings: title/client and director in small type under each still (Park 18px; Smuggler very small uppercase with client left and director right) — [Park Pictures Work](https://parkpictures.com/work), [Smuggler Work](https://smugglersite.com/work/)
- Moxey lists each film's running time next to its client in the project list ("[ 00:30 ]", "[ 04:56 ]") — [Moxey](https://moxey.no/)
- No year appeared in any caption or film page captured on any of the 13 sites — e.g. [Somesuch Archive](https://somesuch.co/archive), [Division](https://us.division.global/)

### Inferences
- Inferred: rosters omit the year deliberately (work should not look dated) and omit crew because the site sells the director. A two-person writer/director site has a different job — writing credits, festivals and collaborators may matter — so the principle to take is the hierarchy (one quiet line next to the film; anything longer goes below the fold or behind an "Info" control), not the omission.
- Inferred: running time in the list (Moxey) and on the timeline (Somesuch, Stink) is the one extra datum these sites consider worth showing; it helps a viewer decide whether to click.

### Gaps
- I did not scroll below the player on every film page; Biscuit, Division, Iconoclast and Stink film pages were exactly one viewport tall (page height ≈ 900), so nothing is hidden below on those; Academy shows related work below.

## Phone (390px wide): how does the same thing behave?

### Takeaway
On a phone hover disappears and each site makes a blunt choice: keep silent loops playing in a single column (PRETTYBIRD, Somesuch, Stink), keep one full-height film (Division, Iconoclast, Park), or drop video from the list entirely (Biscuit). Opened films sit in a small 16:9 box near the top or middle of a dark page; Division hands over to the phone's native controls.

### Cited Findings
- Biscuit phone home: 0 `<video>` elements and no media requests at all — only the director names in a single column on black — [Biscuit](https://biscuitfilmworks.com/us/commercial/)
- PRETTYBIRD phone home: same feed in one column, 12 videos at 370px wide, all 12 playing; director name still large (52px on the work list), client/title 20px — [PRETTYBIRD](https://prettybird.co/us/)
- PRETTYBIRD phone film: same routed overlay; Vimeo iframe 308x720 (a tall stage with the film letterboxed inside), Vimeo spinner still showing at +3.5s, caption line below, × at the right edge — [PRETTYBIRD Brand Content](https://prettybird.co/us/work/brand-content/)
- Somesuch phone archive: single column, each tile full width at its own aspect ratio (366x206 landscape, 256x455 vertical), 2 of 4 loaded videos playing (those in view), caption 12px under each — [Somesuch Archive](https://somesuch.co/archive)
- Somesuch phone film: player 366x206 at the top of a white page with the same custom controls (Play, time, Mute, Fullscreen); it was **not** playing 3.5s after the tap (spinner over a grey box); title line at the bottom of the screen; "Back to Archive" top-right — [Somesuch project](https://somesuch.co/projects/willrobson-scottnikexlegoshootingforthestars?slide=1)
- Division phone home (redirected to the APAC region site): preview cropped to full height 392x844, director 34px with client beneath in grey, 1 of 13 videos playing — [Division](https://us.division.global/)
- Division phone film: video 390x219 centred vertically on a dark page with **native controls** (`controls: true`), unmuted, playing; the custom PAUSE/SOUND/FULLSCREEN row is gone; only "CLOSE" remains top-right — [Division film](https://us.division.global/videos/apple-all-day-long)
- Park Pictures phone home: each film is a full-height 390x844 panel; the first panel was still the blurred poster at +5s, later panels were sharp; cookie banner covers the lower fifth — [Park Pictures](https://parkpictures.com/)
- Park Pictures phone work list and film: single column of stills, each with a play triangle and an "EXPAND" label; tapping opens the full-screen player showing the poster cropped to full height with a play triangle (not playing at +3.5s) — [Park Pictures Work](https://parkpictures.com/work)
- Stink phone: single column of full-width tiles (390x219, 390x293), 3 playing in view of 90 in the DOM; page 30,277px tall — [Stink Films](https://stinkfilms.com/united-kingdom)
- Iconoclast phone: one film cropped to 390x816, logo scaled to the full screen width, index reduced to 1–5, caption "CLIENT DIRECTOR" in one small line — [Iconoclast U.S.](https://iconoclast.tv/us/)

### Inferences
- Inferred: the safest phone principle on show is Biscuit's and Park's work list — text or stills in the list, video only once a film is opened — because it avoids autoplay, data and battery cost; the owners' follow-the-pointer preview has no phone equivalent anyway, so a stills list with a clear tap target is the direct translation.
- Inferred: custom players are weakest on phones (Somesuch not starting, Park needing a second tap, tiny hit areas); Division's switch to native controls, or simply keeping the standard Vimeo embed, is the more robust choice at 390px.
- Inferred: cropping landscape films to full-height portrait panels (Division, Iconoclast, Park) looks striking in a still but shows less than a third of the frame; a writer/director pair who care about composition may prefer the letterboxed 16:9 box.

### Gaps
- Headless Chromium with a phone viewport is not iOS Safari: Low Power Mode, data-saver and iOS inline-playback rules were not exercised, and "not playing after tap" on Somesuch/Park may be a sandbox artefact (network or missing touch gesture semantics).
- Orientation change and true fullscreen were not tested.

## For each technique: does it work with plain Vimeo embeds, and would it suit a restrained two-person brand?

### Takeaway
The techniques that matter most — a dark, emptied-out film page; a stripped Vimeo embed; one caption line; a clear Close; silent previews with sound reserved for the opened film; one moving thing at a time — all work with plain Vimeo embeds and suit a restrained brand. The techniques that need more than plain embeds are fast hover/tile previews (direct file links or separate preview clips) and a custom control row (Vimeo Player SDK over a `controls=0` iframe, as Park Pictures does).

### Cited Findings
- Stripped standard embed on a black stage (works with plain Vimeo embeds as-is): Biscuit, PRETTYBIRD and Caviar all use `byline=0&portrait=0&title=0&color=ffffff&autoplay=1&playsinline=1` and surround it with nothing but a caption line and Close — [Biscuit / Apple](https://biscuitfilmworks.com/us/commercial/andreas-nilsson/apple-garrett/), [PRETTYBIRD film](https://prettybird.co/us/featured/apple-the-dreamer/), [Caviar film](https://caviar.tv/los-angeles/featured/chilis-lizzo/)
- Custom controls over a Vimeo iframe (works with Vimeo embeds plus scripting): Park Pictures loads `controls=0` iframes and draws Pause / timeline / Unmute / Full Screen itself — [Park Pictures film](https://parkpictures.com/video/nike-chance)
- Silent looping Vimeo iframes as backgrounds (works with plain embeds, with a cost): Park Pictures' six `muted=1&controls=0&loop=1` iframes showed a blurred poster and spinner for 2–5s on desktop and longer on phone before the picture sharpened — [Park Pictures](https://parkpictures.com/)
- Vimeo documents a `background=1` embed mode (no controls, autoplay, loop, muted) and recommends `autopause=0` when several embeds autoplay on one page; a third-party help page says `background=1` is limited to paid plans — [Vimeo Help: Autoplay and loop embedded videos](https://help.vimeo.com/hc/en-us/articles/12426486963857-Autoplay-and-loop-embedded-videos), [Studio.Design help: Embed a Vimeo video](https://help.studio.design/en/articles/4064951-embed-a-vimeo-video)
- Fast hover/tile previews (not plain embeds): every site with instant-looking previews uses `<video>` tags fed by Vimeo direct file links or separate preview files, not iframes — Biscuit, PRETTYBIRD, Iconoclast, Smuggler, Caviar, Somesuch, Division, Stink — [Smuggler Work](https://smugglersite.com/work/), [Somesuch Archive](https://somesuch.co/archive)
- Routed overlay that keeps the list underneath (independent of host; needs client-side routing): PRETTYBIRD — [PRETTYBIRD film](https://prettybird.co/us/featured/apple-the-dreamer/)
- Text-only controls in the site's own typeface ("PAUSE", "SOUND ON", "FULLSCREEN", "CLOSE" at 10px): Division; on phone it reverts to native controls — [Division film](https://us.division.global/videos/moncler-andre-3000)
- Prev/Next between films from inside the film view: Caviar (PREV / × / NEXT at the right edge), Park Pictures (thumbnail strip), PRETTYBIRD (edge of next project visible) — [Caviar film](https://caviar.tv/los-angeles/featured/chilis-lizzo/)
- Dimming non-hovered names in a text list (no video dependency): Iconoclast, Biscuit — [Iconoclast directors](https://iconoclast.tv/us/directors)
- Second-hand (search summaries of Codrops write-ups I could not open): Ciel Rose keeps one persistent `<video>` element alive across page changes and assigns it the hovered/clicked project's source so the picture carries through navigation; Naked City Films starts hover playback only after a short buffer while a shader transition runs — [Codrops: Case Study Ciel Rose](https://tympanus.net/codrops/2025/04/07/case-study-ciel-rose/), [Codrops: Naked City Films](https://tympanus.net/codrops/2026/01/19/naked-city-films-designing-and-building-a-website-that-refuses-to-stand-still/)

### Inferences
Suitability for this site (29 projects, 3D ring hero, pointer-following still→silent film on the list, standard Vimeo embeds on project pages; already rejected: reel player, novelty 3D TV player, "now playing" box, sound effects, custom cursors, tilt/zoom on hover). All of the following are my judgement:

- **Empty the project page around the film — suits; plain embeds: yes.** Pure dark stage, embed as large as the viewport allows, Vimeo byline/portrait/title off and accent colour set to the site's ink colour, one caption line, one Close/Back. This is exactly what the top roster sites do with the same embed the owners already use. Highest value, lowest risk.
- **Show caption + Close instantly, let the embed arrive into the reserved 16:9 box — suits; plain embeds: yes.** Use the project still as the poster in the reserved box so there is never an empty black rectangle with a spinner (the weakness seen on Biscuit). This is the closest honest equivalent to a "thumbnail becomes the film" transition without a custom player.
- **Sound only after an explicit open; previews permanently silent; no sound control outside the film — suits; plain embeds: yes.** Matches both the industry pattern and the owners' rejection of sound effects. On a separate page load, prefer a click-to-play poster over relying on autoplay-with-sound.
- **One moving picture at a time — suits; plain embeds: n/a.** The current pointer-following preview already obeys this. The refinement seen at the top end is to dim the other list lines while one is hovered; that adds focus without adding motion and is not on the rejected list.
- **Dedicated short, light preview clips (5–10s) per film — suits; plain embeds: no.** Needs Vimeo direct file links (plan-dependent) or small self-hosted mp4s. Worth doing only if the current hover preview is slow to start; it is invisible craft, not a new feature.
- **Running time shown quietly in the list or caption — suits; plain embeds: yes.** One extra number; consistent with a writer/director brand where films vary in length.
- **Prev/Next film from inside the project page — probably suits; plain embeds: yes.** Keeps a viewer watching through 29 projects without returning to the list; should be two words of text, not a thumbnail strip (a strip edges toward the rejected "reel player" feel).
- **Routed overlay that keeps the list underneath — suits in principle; plain embeds: yes; build cost: medium.** Gives instant Close and preserved scroll position. Only worth it if returning to the list currently feels slow or loses position.
- **Custom text controls over a `controls=0` Vimeo iframe — borderline; plain embeds: yes with the Vimeo Player SDK.** Division's four quiet words are the most restrained custom chrome observed, but it means rebuilding scrubbing, buffering, keyboard, fullscreen and phone behaviour, and the observed custom players were the least reliable on phones. It is also adjacent to things already rejected (a bespoke player). Recommend against unless the standard Vimeo bar is felt to clash badly; if done, revert to Vimeo's/native controls on phones as Division does.
- **Full-bleed autoplay film on arrival / slideshow hero — does not fit as-is.** It would compete with or replace the 3D ring hero, and a cycling sequence is functionally a reel (rejected). Principle to keep: nothing with sound, nothing with controls, at most one thing moving.
- **Feed of many simultaneously playing tiles — does not suit.** It is the loudest pattern observed (PRETTYBIRD 12 at once) and the heaviest to load; wrong for a restrained brand and for 29 projects.
- **Silent looping Vimeo iframes as list previews — avoid.** Technically "plain embeds", but observed to be slow and blurry on arrival, worse on phone.
- **Portrait-cropped full-height film panels on phone — does not suit.** Crops the directors' framing; prefer stills in the list and a letterboxed player.
- **Phone: stills-only list, film plays only when opened, standard embed — suits; plain embeds: yes.** The existing hover preview has no touch equivalent; do not simulate it with tap-to-preview.

### Gaps
- A web search surfaced generic tutorial advice (treat hover previews as optional; keep a poster and an explicit play affordance for touch and keyboard users; confirm `muted` before calling `play()`; add `playsinline` for iOS), but the search summary did not tie each statement to a specific page and I could not open the pages to verify, so it is recorded here rather than as a finding.
- No published, authoritative 2026 write-up specific to "how director/production-company sites should present video" was found; the Codrops case studies are builder accounts (and could only be read as search summaries), and the general best-practice pages are vendor or tutorial material.
- I did not measure load weight, time-to-first-frame or Core Web Vitals for any pattern, so "fast"/"slow" judgements rest on what the fixed-time screenshots showed in the sandbox network.
- Accessibility behaviour (reduced-motion handling, keyboard focus, captions) was not tested on any site.
- The owners' own site was not opened in this task; suitability judgements are based on the description given in the brief.
