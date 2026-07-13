# Tickets: Sidebar with Filtering

Build a responsive sidebar with filtering capabilities for the pizza catalog page. Users can filter by price range, ingredients, dough type, new items, and custom pizza options. Filters persist in URL params for shareability.

Work the **frontier**: any ticket whose blockers are all done. For this linear chain, that means top to bottom.

## Foundation: Types, Mock Data, and Page Layout

**What to build:** A working page shell with sidebar container, pizza card grid, and all mock data/types ready for implementation. No filtering logic yet.

**Blocked by:** None — can start immediately.

- [ ] TypeScript types defined (`Pizza`, `Ingredient`, `DoughType`, `FilterState`) in `types.ts`
- [ ] Mock data in `lib/mock-data.ts` (8-10 sample pizzas with all fields, full ingredient list, dough types)
- [ ] Page layout: flex container with `aside` (sidebar area, `w-80`) + `main` (pizza grid, `flex-1`)
- [ ] `PizzaCard` component displaying image, name, price, and badges (new, customizable)
- [ ] Pizza grid component rendering cards from data (responsive grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`)
- [ ] Sidebar shell component (empty `aside` with footer area reserved for Apply/Reset buttons)
- [ ] Mobile layout: hidden sidebar on `< md`, placeholder for filter trigger button

## Complete Sidebar with All Filters + Filtering Logic

**What to build:** Fully functional sidebar where all filters work together, filter state persists in URL params, and the pizza grid updates reactively when filters are applied.

**Blocked by:** Foundation: Types, Mock Data, and Page Layout

- [ ] **Price filter:** two `Input` components ("От" / "До") with `type="number"`, numeric validation
- [ ] **Ingredients filter:** `Checkbox` list from mock data, first 6 visible + "Показать все" button expands list
- [ ] **Dough type filter:** `RadioGroup` (Тонкое / Традиционное), mutually exclusive selection
- [ ] **New items filter:** single `Checkbox` ("Новинки")
- [ ] **Custom pizza filter:** single `Checkbox` ("Можно собрать из нескольких частей")
- [ ] Filter state management via URL params (use `useSearchParams` or `nuqs` library)
- [ ] "Apply" button reads filter state from URL params and filters pizza grid (AND between filter types, OR within ingredients)
- [ ] "Reset" button clears all URL params and resets grid
- [ ] Sidebar footer with Apply/Reset buttons (sticky to bottom of sidebar)
- [ ] All categories always expanded; only list items collapse after 6

## Mobile Responsive Sheet

**What to build:** Mobile users can access the same filters via a slide-in Sheet panel triggered by a hamburger/menu button.

**Blocked by:** Complete Sidebar with All Filters + Filtering Logic

- [ ] Extract sidebar content to shared component (`SidebarContent`) for reuse
- [ ] `Sheet` component from shadcn/ui integrated (side="left")
- [ ] Filter icon button (`SlidersHorizontal` icon) visible on mobile only (`md:hidden`)
- [ ] Desktop sidebar hidden on mobile (`hidden md:block`)
- [ ] Sheet content uses `SidebarContent` (reuse from Ticket 2)
- [ ] Apply/Reset buttons work inside Sheet
- [ ] Sheet closes on Apply/Reset (optional: add `SheetClose`)

## Polish and Edge Cases

**What to build:** Production-ready sidebar with proper validation, empty states, and accessibility.

**Blocked by:** Mobile Responsive Sheet

- [ ] Price validation: "От" ≤ "До", show inline error if invalid (disable Apply or show warning)
- [ ] Empty state: "No pizzas match your filters" message with Reset button
- [ ] Smooth transitions on filter apply (optional: `animate-fade-in` from Tailwind v4 theme)
- [ ] Keyboard accessibility: Tab order through filters, Enter/Space to toggle checkboxes/radios
- [ ] Active filter indicator: badge with count on mobile filter trigger button
- [ ] URL params: clean up invalid/empty params on Reset
