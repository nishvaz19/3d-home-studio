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
