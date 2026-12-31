# Release notes

## Kitchen, extras and quotation-to-3D highlighting

- Kitchen layout selections now select the actual newly-created kitchen fittings and bring them into the 3D/plan view.
- Wizard add-ons, priced luxury options, terrace options, Cribs features and the Backlog kitchen layout now spotlight the components they add.
- Re-selecting a kitchen layout spotlights the installed kitchen instead of appearing to do nothing.
- Quotation-linked components use a clear red outline and red quotation selection card rather than the previous yellow highlight.
- Selection handling keeps the 3D scene on the relevant floor and makes the selected service layers visible.

## Validation

- Added focused unit coverage for new kitchen items, re-selected kitchens and roof-based terrace extras.
- Full test/build execution could not be completed in this packaging environment because `npm ci` timed out and left an incomplete `node_modules` tree. Run `npm ci`, `npm test`, and `npm run build:local` in Codespaces.


## README design gallery — 70 reference-matched 3D components

- Inspected all 70 unique WebP images in the README Design Gallery across Grecian, Spanish, London and Luxury families.
- Added 52 new parametric 3D modules; the other 18 gallery images were already connected to existing 3D signature components.
- All 70 gallery references now appear as image-backed choices in the Design Library, with independent selection state and quote pricing through the existing signature-design pipeline.
- Added distinct family-specific geometry variants: Grecian porticos/terraces/courtyards, Spanish hacienda/loggia/patio structures, London façades/stair/landscape modules, and Luxury glazed pavilions/pools/arrival features.
- Added `docs/design-component-library.md` with the full image-to-component index and reuse contract.
- Added focused tests covering complete README image mapping, generated geometry, unique component keys and independent toggle behaviour.

### Validation

- `node --test tests/design-gallery.test.js`: 3 tests passed.
- `node --check src/catalog/signature.js` and `node --check tests/design-gallery.test.js`: passed.
- Full app build and browser tests were not run in this packaging pass; run the project test scripts in Codespaces.
- Gallery component rates remain placeholders. The parametric geometry is a visual concept model, not construction-ready BIM.

## 2D architectural flooring update
- Replaced the plain 2D plan backdrop with a finish-aware floor surface using the selected flooring material and a tile, stone, or staggered-plank pattern.
- The floor surface is clipped to the largest closed architectural wall boundary, so it follows the building outline instead of filling a rectangular bounding box.
- Added an always-accessible Show/Hide 2D flooring control beside the floor selector. Flooring is visible by default and can be toggled without changing the selected finish or the 3D model.
- The 2D flooring remains a presentation layer; wall geometry and editing interactions are unchanged.
