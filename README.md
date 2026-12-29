# VEYA — The Formulation Atelier

An elegant, installable personal archive for homemade product formulations and essential-oil fragrance blends.

## Pages

- **Home** — `index.html`: introduction to the atelier with links to Formulations, Fragrances and Inventory.
- **Products & Formulations** — `products.html`: individual product bases, ingredients, method, notes, and a **fragrance dropdown** in each recipe.
- **Fragrance Library** — `fragrances.html`: independent fragrance accord records with precise essential-oil quantities.
- **Inventory** — `inventory.html`: owned ingredients and essential oils, To explore, Restock and supplier directory. Changes are saved in the current browser.
- `styles.css` provides the shared design. `app.js` stores the currently recorded formulas and makes the archive interactive.

## Current product base recipes

**Everyday Hygiene Cleaner**, 500 ml: coco glucoside 3 tsp (15 ml); Durosoft PG10CY-M just over ½ tsp; 70% rubbing alcohol 15–20 tsp (75–100 ml); distilled water to a 500 ml *final total*. Originally paired with Warm Luxe. Next batch trial: 10 ml coco glucoside (2 tsp) instead of 15 ml, all else unchanged.

**Yoga Mat Cleaner**, 500 ml: coco glucoside ½ tsp; Durosoft PG10CY-M ¼ tsp; 70% rubbing alcohol 10 tsp (50 ml); distilled water to a 500 ml *final total*. Originally paired with Namaspray.

**Reed Diffuser**, 180 ml (two 90 ml fills): 162 ml Candle Shack Augeo Clean Multi and 18 ml ZEST fragrance (10% by volume). Start with three reeds per bottle after safety review. Development trial; safety not validated.

**RENEW**, nominal 500 g, in progress: distilled or deionised water 383.3 g; 70% rubbing alcohol 85 g; caprylyl/capryl glucoside 7.5 g; 80% lactic acid 12.5 g (2% nominal active lactic acid); sodium lactate 60% solution approximately 9 g (titrate to pH 3.3–3.5); optional GLDA 47% solution 2 g; Warm Luxe 15 drops (approximately 0.7 g). No Durosoft. Water is the reference with GLDA and Warm Luxe: reserve some and top up to 500 g by weight after actual fragrance/lactate quantities are known; re-check pH. If GLDA is omitted, allow an extra 2 g of water. See the recipe card for the full mixing method and care notes. Development goal: antibacterial kitchen spray, especially after raw-chicken preparation; efficacy and shelf life not validated.

**PAWS**, nominal 500 g, in progress: distilled or deionised water 377.8 g; 70% rubbing alcohol 85 g; caprylyl/capryl glucoside 10 g; 80% lactic acid 12.5 g; sodium lactate 60% solution approximately 9 g (titrate to pH 3.3–3.5); citric acid 5 g; Warm Luxe 15 drops (approximately 0.7 g). Same buffered lactic acid system as RENEW, re-tuned for litter trays and wee/poo accidents on vinyl/lino floors. Blot first, 5-minute wet dwell, damp-wipe then plain-water wipe, dry before cats walk on it. Efficacy and shelf life not validated.

There are five formulations. Product bases and essential-oil recipes are separate. The Everyday, Yoga Mat, RENEW and PAWS dropdowns offer Warm Luxe, Namaspray and no added fragrance; RENEW and PAWS preselect Warm Luxe, while the other two begin blank. The Reed Diffuser offers ZEST only and starts blank. Each selected blend scales to the entered final batch size, and Copy Recipe and Print include the current selection. RENEW and PAWS use grams as their reference; tsp/ml conversions are approximate. The existing internal ID `pure` and `#pure`/`#prep` deep links continue to work, `#renew` is supported as an alias, and `#paws` opens PAWS.

## Current fragrance library

**Warm Luxe**, 15 drops: bergamot 5; sandalwood 4; cedarwood 3; ho wood 2; vetiver 1.

**ZEST**, 10-drop trial: grapefruit 3; bergamot 2; ho wood 2; lemon 1; geranium 1; clary sage 1. For the 180 ml diffuser batch: 5.4, 3.6, 3.6, 1.8, 1.8 and 1.8 ml respectively. Drop counts are approximate; use volume measurements. Preliminary safety screening only.

**Namaspray**, 10 drops: lavender 3; petitgrain 2; ho wood 2; cypress 1; sandalwood 1; vetiver 1.

To add a new blend permanently, append a fragrance object to the `fragrances` array at the top of `app.js`. It then appears in the Fragrance Library and becomes available according to the product compatibility filter. Add new products to the `products` array. The website no longer advertises the local-only recipe creation form; new recipes can be committed directly in GitHub.

Previously saved entries from the original browser-only form are still read from the existing local storage key `veya.atelier.entries.v1` on the same browser and will continue to appear in the two libraries. They are *not* synchronized with the repo.

## Install / offline access

This site includes a manifest, 192 px and 512 px application icons and a service worker. Install with supported browser's **Add to Home screen / Install app** option. The service worker caches the core pages and assets for offline access (current cache: **veya-studio-v10**).

## Hosting

GitHub Pages: **Settings → Pages → Deploy from a branch → main → /(root)**. GitHub Pages eligibility for a private repo depends on your GitHub plan. Changing the repository to public would expose these formulas. When correctly published, the intended URL is https://cybercorina29.github.io/Veya/.

## Care and safety

This is a personal formulation notebook, not validation of antimicrobial efficacy, long-term stability, surface suitability or pet safety. Test each surface and follow yoga-mat manufacturer recommendations. Essential oils may be harmful to cats: avoid spraying around them and allowing contact with wet treated surfaces. Never mix these formulas with bleach.

