# Noyack Cottage: 3D shoppable house. Plan

The source is the Noyack Cottage deck (43 pages): the brand (wordmark, mermaid marks, "Live Stay Shop", "Leave with the pieces you love"), about 25 room photos, and the guest book. The idea it sells is that everything in the rental can be bought. This feature turns that into a website: you scroll and the camera walks you through the house, and every piece you see can be clicked and bought.

## 1. What the visitor gets

1. **Arrival.** A loader with the mermaid mark, then an aerial view of the cottage as a cut-away "dollhouse": pool, lawn, pool house, and both floors with their roofs lifted off. The title reads "Noyack Cottage / Shoppable Rental Home".
2. **Scroll to walk through.** Each scroll step moves the camera along a fixed path, room by room. The camera holds still in each room for part of the scroll, so there is time to shop, then glides to the next room.
3. **Click anything.** Each product has a pulsing pin. Hovering a product in 3D highlights it and shows its name. Clicking the pin or the object opens a product card with the real photo from the deck, the room, a description, the price (or "price on request"), quantity and Add to bag. The camera also eases in toward that piece. Closing the card returns to the walk.
4. **Bag.** A bag drawer lists items with quantities and a subtotal. It survives reloads, and checkout is configurable (see §6).
5. **Finale.** "Leave with the pieces you love": a full catalog grid grouped by room, plus the Noyack merch (key ring, cocktail napkins, guest book, candle).

Room order: Arrival (exterior) → Living room → Dining → Kitchen → Breakfast nook → upper floor: Bedroom → "Dream of Me" pink suite → Checker guest room → Bath → outside: Pool ("Jump in") → Pool house / Zen room → Finale.

## 2. Where it lives

- A new folder, `noyack/`, in this repo, served at `https://limitlessgamingunblocked.github.io/idk/noyack/`. The Sugar Shapes game at the site root is not touched.
- No build step, like the game: plain HTML, CSS and ES modules. Three.js r170 is vendored in `noyack/vendor/`, so the page never depends on a CDN being up.
- `.github/workflows/pages.yml` copies `noyack/` into the published site.
- The game's service worker (`sw.js`) controls the whole `/idk/` scope. Left alone, it would cache the house's 3D files and, when offline, answer house URLs with the game. It gets one line that skips `/noyack/`, and its `VERSION` is bumped.

## 3. How it is built

| File | Job |
| --- | --- |
| `noyack/index.html` | Page shell: canvas, scroll track, chapter text, hotspot layer, product card, bag, catalog, fallback |
| `noyack/css/style.css` | Brand look: cream, sea-glass teal, mermaid navy, coral, sage, blush; thin wide-tracked type like the deck |
| `noyack/js/config.js` | Store settings: currency, Shopify domain, order email |
| `noyack/js/products.js` | The catalog: id, name, room, price, description, photo, model, and its position in the house |
| `noyack/js/house.js` | Builds the cottage: rooms, walls with the real wallpapers from the photos, furniture, windows, pool, garden |
| `noyack/js/journey.js` | Camera stops and the scroll-to-camera mapping |
| `noyack/js/shop.js` | Bag state, persistence and checkout |
| `noyack/js/main.js` | Renderer, loop, hotspots, picking, UI wiring, fallbacks |
| `noyack/models/*.glb` | The Higgsfield-generated 3D products, compressed |
| `noyack/img/` | Logos and product photos cut from the deck |
| `noyack/tools/check.mjs` | Data check: every product has a photo, a room and a placement, and every model exists |
| `noyack/tools/e2e.mjs` | Browser test that walks the whole site (§8) |

**The dollhouse trick.** Walls are one-sided and face into their room. From inside a room you see the walls; from outside you see straight through the near wall. So the camera can fly in and out of rooms without doorway paths or clipping, and the arrival shot reads as an architectural cut-away. The upper floor floats a little above the ground floor (an exploded axonometric view), so both floors read from the air. As you scroll the intro, the upper floor lifts off.

**Real surfaces from the deck.** The walls use the actual wallpapers and stones from the photos: green checker, brushstroke, sea-arc, pink watercolour, Calacatta Viola marble, verde quartzite and terrazzo. They are tiled with mirrored repeat, so there are no seams. Art and windows use the photos directly.

**Scroll mapping.** Progress `t = scrollY / scrollable` maps to `k = t × (stops − 1)`. Within each step, the first 45% holds on the room with a slow drift, and the rest travels to the next room along a curved path with ease-in-out. The camera is damped toward that target each frame, so wheel, trackpad and touch all feel smooth. With reduced motion turned on, the damping and drift are off.

**Hotspots.** Each product has a world-space anchor. An HTML button is projected onto it every frame, so the pins are real buttons: focusable, labelled and screen-reader friendly. Only the current room's pins show, and only while the camera is holding, so pins never float through walls. Raycasting on the product meshes gives hover highlight and click-to-open as a second way in.

## 4. Higgsfield's role

- **Image to 3D (Meshy 7)** turns 10 signature pieces into real 3D models from the deck photos: purple glass orb, mustard lidded vessels, champagne pebble, blush "Bloom" vases, scalloped footed bowl, bouclé dining chair, ceramic chain chandelier, verde quartzite vanity, bouclé ball pillow and the mermaid key ring. Each is 8k to 20k triangles and textured. That cost 380 credits (38 each).
- Each GLB is cleaned for the web (`gltf-transform`: weld, simplify where needed, WebP textures at 1024 px or less, meshopt compression). Budget: under 1 MB each.
- Everything else (architecture, sofas, tables, lights, kitchen) is modelled in code from simple shapes, so it is light, editable and consistent.
- If a model fails or looks wrong, the item falls back to a coded stand-in with the same click target. A bad generation can never break the page.

## 5. Catalog

There are about 40 shoppable items taken from the photos. Each has an id, name, room, description, a photo crop from the deck, and either a GLB model or a coded mesh. The deck names one price ("Bloom 3, $2,900"). Every other price is `null` and shows as **Price on request**. Prices are never invented. Filling them in means editing one line per product in `products.js`.

## 6. Checkout (works today, upgrades later)

`config.js` picks the first option that is set up:

1. **Shopify cart link.** Set `shopifyDomain` and a `variantId` on each product. Checkout then sends the shopper to `https://<domain>/cart/<variant>:<qty>,…` (Shopify's cart permalink), which is real payment with no backend.
2. **Order by email.** Set `orderEmail`. Checkout opens the shopper's email with the order filled in.
3. **Neither set (the default).** Checkout shows an order summary with Copy, and says the order goes through your host. Nothing pretends to take payment.

## 7. Performance, devices and fallbacks

- Budgets: under 15 MB total; first view under 3 MB before the models stream in; 60 fps on a laptop, 30 fps or better on a recent phone. The pixel ratio is capped at 2 on desktop and 1.5 on mobile. No real-time shadows: soft contact-shadow textures sit under furniture instead.
- Models load after first paint, nearest room first. The loader covers only the core scene.
- No WebGL (or it fails to start): the canvas and scroll track are hidden, and the page shows a photo hero and the full catalog grid, so it is still a working shop.
- `prefers-reduced-motion`: no damping or drift, and pins don't pulse.
- Phones: pins are 44 px tap targets, the product card becomes a bottom sheet, the bag is full screen, and the camera framing is wider on tall screens.
- Keyboard: room dots jump between rooms, and every pin and button is reachable with Tab. Esc closes cards. Focus is trapped in open dialogs and returns to where it was.

## 8. The ten checks

The plan was reviewed ten times before building, and each pass looked for a different way it could fail. What each pass changed:

1. **Fit with the repo.** The repo is the Sugar Shapes game, so the house gets its own folder and URL and leaves the game alone. Pages deploys only from the default branch, so the feature goes live once this branch is merged.
2. **Service worker.** The game's worker covers `/idk/` and would hijack the house pages. Added the `/noyack/` skip and the version bump.
3. **Honest data.** Prices and maker links aren't in the deck. Use "Price on request" rather than made-up numbers, and keep descriptive names instead of guessing brands.
4. **Checkout.** A site that only collects a bag is a dead end. Added three checkout paths, each of which works with no server.
5. **Walls versus camera.** Flying through a solid house means fiddly doorway paths and clipping. Switched to one-sided dollhouse walls.
6. **Pins through walls.** Pins for every product all the time would show through walls and clutter the screen. Now only the current room's pins show, only while holding.
7. **Generated models.** These can fail, be huge, or come out at the wrong scale or orientation. Each model gets a fixed budget, compression, normalisation to a real-world height, and a coded fallback.
8. **Phones and accessibility.** Tap sizes, bottom sheet, reduced motion, keyboard and screen readers, and a no-WebGL shop.
9. **Load time.** Lazy model streaming, compressed textures, small photo crops, a vendored library, and no runtime CDN dependency for 3D.
10. **Proof.** "Done" means an automated browser run (`tools/e2e.mjs`) passes on desktop and phone. It checks no console errors and no missing files, visits every room with a screenshot, opens every product's pin, runs bag add/change/remove/reload, builds every checkout mode, and checks the no-WebGL fallback and reduced motion.

## 9. What you still need to supply

- Real prices (or Shopify variant IDs) for each piece in `noyack/js/products.js`.
- Where orders go: `shopifyDomain` or `orderEmail` in `noyack/js/config.js`.
- Optional maker or retailer links per product (`url`).
