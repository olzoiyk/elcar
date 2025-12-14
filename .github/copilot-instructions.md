## Project Summary
- **Type:** Small static single-page app (no build step)
- **Purpose:** Browse and compare electric vehicle specs
- **Run:** Open `index.html` in a browser (no server required)

## Key Files
- `index.html`: app markup, modal, and filter inputs (IDs are referenced by `script.js`)
- `data.js`: single in-memory dataset `electricCars` (array of objects) and helpers (`getUniqueMakes`, bounds helpers, `filterCars`)
- `script.js`: `ElectricCarApp` class (app state, event wiring, rendering, modal logic)
- `styles.css`: base styling; `script.js` appends a small dynamic style tag for compare cards

## Architecture & Data Flow (what matters to an agent)
- Single source of truth: `electricCars` in `data.js`. Most UI behavior reads and filters that array.
- Filtering is implemented in `filterCars(filters)` and consumed by `ElectricCarApp.applyFilters()`.
- UI actions are event-driven: `script.js` wires DOM events to methods on `ElectricCarApp`.
- Comparing is maintained in-memory via `this.compareList` (max 3 items: enforced in `toggleCompare`).
- Modal details are populated from the same car objects in `showCarDetails(car)`.

## Project-specific patterns & conventions
- Keep car objects consistent: required fields used across code include `id`, `make`, `model`, `year`, `price`, `range`, `batteryCapacity`, `dimensions` (with `length`, `width`, `height`, `wheelbase`, `weight`), `features`.
- DOM IDs are predictable (`compare-{id}`, `details-{id}`, `modal...`, filter inputs). Use those exact IDs when adding or selecting elements.
- Numeric bounds and placeholders are set from dataset helpers (`getRangeBounds`, `getBatteryBounds`, `getPriceBounds`) — update these helpers when adding new numeric filters.
- Formatting utilities: use `formatPrice(price)` for currency consistency.

## Integration & External Dependencies
- None. This repo has no package manager, build tools, or external APIs.

## Actionable examples for edits
- Add a new car: append an object to `electricCars` in `data.js` with the same shape (ensure unique numeric `id`).
- Add a filter: add an input in `index.html`, update `currentFilters` in constructor of `ElectricCarApp`, read input in `setupEventListeners`, and incorporate into `filterCars()`.
- Change compare limit: update the constant in `toggleCompare` (currently `if (this.compareList.length >= 3)`).

## Testing & Debugging tips
- Run locally by opening `index.html` and using devtools console. There are no automated tests.
- Use `console.log` or breakpoints inside `ElectricCarApp` methods (`applyFilters`, `renderCars`, `toggleCompare`) to trace behavior.

## When proposing patches
- Keep changes focused and minimal (single responsibility per patch).
- Preserve DOM ID names and data shape unless you update all consumers (`script.js` and `index.html`).
- Prefer editing `data.js` and `script.js` directly — there is no build step.

## Notes / TODOs for contributors
- Consider adding a tiny test harness and a `package.json` if you want automated testing or linting.

## Questions for the repo owner
- Should the dataset be moved to an external JSON or API for easier updates?
- Any desired accessibility or localization requirements to enforce (currency/units)?

If anything in these notes is unclear or missing, tell me where you'd like more detail and I'll iterate.