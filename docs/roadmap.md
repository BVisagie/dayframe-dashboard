# Dayframe roadmap

Dayframe is a glanceable dashboard for AI agent usage, calendar, weather and
feeds. It runs as a static site on GitHub Pages, with realistic simulated data
where live data would need accounts or credentials.

It doubles as a long-running Bootstrap 6 demo. It tracks Bootstrap from the
first alpha to stable, and records what each release changes in a real
application.

## Principles

- **Static only.** Dayframe has no server, accounts, credentials or analytics.
  Every live request goes from the visitor's browser straight to a public API.
- **Simulated, not faked.** Simulated data moves over time, follows real-world
  shapes, and stays the same for a given date and seed.
- **Bootstrap first.** Dayframe is a Bootstrap 6 demonstrator. Every feature
  uses whatever Bootstrap provides for it: components, JavaScript plugins,
  layout, utilities, helpers, tokens, colour modes and icons. Custom code covers
  only what Bootstrap cannot. See [Bootstrap first](#bootstrap-first).
- **Themes are first-class.** Adding a theme means adding one folder, and the
  automated checks decide whether it is complete.
- **Every screen size.** Desktop displays from 1080p to 6K are the primary
  target. Laptops, tablets and phones remain usable.

## Decisions

| Topic         | Decision                                                                                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name          | Dayframe                                                                                                                                                                                          |
| Repository    | `dayframe-dashboard`, public; visibility verified on 2026-10-22                                                                                                                                   |
| Licence       | MIT                                                                                                                                                                                               |
| Hosting       | GitHub Pages, deployed from `main` by GitHub Actions                                                                                                                                              |
| Stack         | Svelte 5, Vite, Bootstrap 6 (exact version pinned). See [Stack](#stack)                                                                                                                           |
| Interactivity | Bootstrap's own JavaScript plugins, attached through Svelte actions                                                                                                                               |
| Icons         | Bootstrap Icons                                                                                                                                                                                   |
| Browsers      | Bootstrap 6's support floor: Chrome and Edge 138+, Firefox 147+, Safari and iOS 26+                                                                                                               |
| Agent names   | Real product names as plain text, no logos. All usage data is simulated                                                                                                                           |
| Before launch | Deployed but marked `noindex`, and `robots.txt` disallows crawling                                                                                                                                |
| AI agents     | `AGENTS.md` is read by Codex directly and by Claude Code through `CLAUDE.md`. UI design follows Anthropic's frontend-design skill; a copy in `.agents/skills/` is synced from upstream every week |

## Bootstrap first

### The rule

For each piece of UI, work down this list and stop at the first step that
covers it:

1. A Bootstrap component, with its JavaScript plugin where it has one.
2. Bootstrap's layout, utilities and helpers.
3. Bootstrap configuration: root and theme tokens, Sass module options, extra
   theme colour roles, or the utilities API.
4. Custom CSS or JavaScript in the `app` layer, with a short comment saying what
   Bootstrap lacks.

Every step-4 gap is recorded in `docs/bootstrap-log.md`. If the gap is a
limitation or bug in Bootstrap, rather than something specific to the
dashboard, it is also reported upstream. Dayframe never reimplements a
component that Bootstrap ships.

### Feature map

This table shows how the dashboard uses Bootstrap `6.0.0-alpha.2`. It is
reviewed with every Bootstrap release.

| Dashboard need                               | Bootstrap 6                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Page shell and view layouts                  | CSS grid (`.grid`) with its `--rows` token so rows share the viewport, `g-col-*` and responsive column utilities (container queries against the nearest `.grid`), gap utilities, `h-100`, `d-grid` on `tab-content`; view headings are `visually-hidden`                                                                       |
| Agent readings that adapt to panel size      | Container-query breakpoint mixins                                                                                                                                                                                                                                                                                              |
| Panels and agent cards                       | `card` in three grades: the hero as `card-subtle theme-<role>` for its situation, instrument panels with `card-header`, and outlined quiet panels with a transparent `card-header`; agent cards take `card-subtle theme-danger/warning/secondary` only for exceptions                                                          |
| Header                                       | `navbar` with `navbar-brand`; the brand mark is an inline SVG filled with theme tokens                                                                                                                                                                                                                                         |
| View navigation                              | `nav` with `nav-overflow` inside the navbar; views are `tab` panes shown by the Tab plugin, which also handles arrow keys and the fade; delegated clicks reach cloned menu items, and clones drop their tab semantics                                                                                                          |
| Header controls                              | `vr`, responsive gap and flex utilities, `tooltip`; `gap-3` separates Theme and Settings; `md:column-gap-6` separates brand, nav and controls; `sm:gap-5` spaces the clock divider; `font-tabular-nums` stabilizes readings; tooltip titles follow shortcut settings; `kbd` shortcut keycaps on the view pills from `2xl`; the Replay or scenario badge beside the date |
| Remaining allowance meters                   | `progress`, filled by percentage left and coloured by theme roles                                                                                                                                                                                                                                                              |
| Status and simulation labels                 | `badge`: only for exceptions (healthy agents carry visually hidden text), outline for Live, Demo and Replay, subtle for the release in use and the scenario; the lens labels are badges too                                                                                                                                    |
| Agent marks                                  | `avatar theme-<agent>` with initials instead of logos, plus `avatar-status` for the connection state                                                                                                                                                                                                                           |
| Agenda, headlines and story lists            | `list-group`, `list-group-item-action`, `icon-link`; story rows carry a `border-start border-3 border-<series>` rule                                                                                                                                                                                                           |
| About content                                | `prose`                                                                                                                                                                                                                                                                                                                        |
| Seven-day forecast and hourly details        | `table table-borderless` rows with `progress-stacked` temperature ranges on the week's scale; the hourly strip is a table laid out as `list-group list-group-horizontal` with a `progress` rain bar per hour; `hstack`/`vstack`                                                                                                |
| Event details on the calendar                | `popover`; month cells show event titles as `badge badge-subtle theme-<series>` at desktop heights and series-coloured dots elsewhere; agenda items carry a `border-start` rule in their calendar's series colour                                                                                                              |
| Jumping to a date                            | `datepicker` on a `form-control-sm` field with a `form-adorn` calendar icon in the month panel's header; top-layer popup with automatic placement, locale and first weekday; Tab enters controls and ArrowDown focuses the selection                                                                                                                             |
| Feed and hourly forecast paging              | `pagination`; feed pages are windowed with ellipses, and compact desktop views reduce rows per page                                                                                                                                                                                                                            |
| Initial source loading and refresh           | `placeholder placeholder-glow` skeletons for weather and the Bootstrap rail; `spinner-border spinner-sm` for refresh                                                                                                                                                                                                           |
| Reminders                                    | `toast` with 12-second autohide, fade and hover/focus pause; visit-local dismissal; `hide.bs.toast` hands focus to main when needed                                                                                                                                                                                            |
| "Demo data" notice, offline and stale states | `alert`                                                                                                                                                                                                                                                                                                                        |
| Settings, About and the full agenda          | `dialog dialog-scrollable`, or `drawer` on narrow screens; Settings uses `tab` with `nav-pills-vertical`, `form-field`, `form-text`, `input-group` and `card card-subtle` theme choices; About lists components as `badge` links                                                                                               |
| Theme and navigation overflow menus          | `menu` with headers, dividers, swatch icons, descriptions and check marks; the header menu switches theme and colour scheme                                                                                                                                                                                                    |
| Hero aside                                   | `progress`, `avatar-stack`, `badge` (subtle and outline) and `list-group` for what to use instead or who is attending                                                                                                                                                                                                          |
| Surface mapping                              | Sass module options re-point the list group, table, nav, pills, navbar, dialog, menu, popover, toast and datepicker token maps, because Dayframe's canvas is `--bg-body` and its raised surface `--bg-1`                                                                                                                       |
| City search                                  | Single-select `combobox` with its own Menu on the same toggle and results from an explicit search                                                                                                                                                                                                                         |
| Display scale                                | `form-range` and `form-range-input`, with the Range plugin; programmatic resets update its fill through the Sass token bridge                                                                                                                                                                                                                                |
| Toggles, choices and numbers                 | `switch`, `check`, `form-field`, `form-control`                                                                                                                                                                                                                                                                                |
| Feed categories                              | `chip` buttons with `chip-icon` and native chip focus rings for mutually exclusive filters; "Manage sources" opens Settings at Feeds through the Tab plugin                                                                                                                                            |
| Colour schemes                               | `data-bs-theme`, `color-scheme` and `light-dark()`                                                                                                                                                                                                                                                                             |
| Theme colours                                | Bootstrap's theme roles and `.theme-*` classes. See [Token tiers](#token-tiers)                                                                                                                                                                                                                                                |
| Focus and motion                             | Focus-ring tokens, component `:focus-visible` styles and reduced-motion support                                                                                                                                                                                                                                                |
| Icons, including weather                     | Bootstrap Icons                                                                                                                                                                                                                                                                                                                |

Available but unused, and reconsidered with each release: `accordion`,
`breadcrumb`, `carousel`, `otp-input`, `strength`, `stepper`, `stretched-link`,
`form-floating`, validation states and `hover-lift`. Rotation switches whole
views, so it isn't a carousel. Keep `?view=` as the single URL override for
views. Hash tabs would add a second route for the same state. The dashboard
needs neither custom multi-value entry nor a wider `dialog-2xl`. `stepper` could suit a first-visit tour.

### Showing Bootstrap at work

- **Bootstrap lens.** Settings → Demo, or `?lens=1`, outlines each Bootstrap
  component on screen. Each outline is labelled with the component name and a
  link to its Bootstrap documentation, so visitors can see what Bootstrap
  renders and what is custom. Dialog elements are excluded so inspection
  positioning cannot override modal or drawer positioning.
- **About Bootstrap.** Shows the bundled version, the components and plugins in
  use, and the latest Bootstrap releases.
- **Build credits.** A subdued footer line shows the exact installed Bootstrap,
  Svelte and Vite versions used to build the dashboard. About Bootstrap shares
  those build-time values, so upgrades update both automatically.
- **App SCSS footprint.** Every build records the bytes of
  `src/styles/app.scss`, including comments, and the gzip size of that source.
  It excludes `layout.css`, themes, Bootstrap and compiled CSS. Compare the
  same metric on each Bootstrap upgrade; it should shrink as Bootstrap grows.

## Stack

- **Svelte 5.** Templates are plain HTML, so Bootstrap's markup and classes read
  exactly as they do in Bootstrap's documentation. Runes update only what
  changes, which suits a live dashboard, and the compiled output is small.
- **Bootstrap's JavaScript through Svelte actions.** Svelte’s `fromAction` adapter
  attaches each action to the element it enhances, for example
  `{@attach fromAction(menu)}`. A callback supplies reactive options. Svelte
  owns state and teardown, and Bootstrap owns component behaviour.
- **Vite.** Builds the static site and compiles Bootstrap through its Sass
  module API. Bootstrap is configured with Sass module options, not by
  overriding its compiled CSS.
- **CSS target.** `build.cssTarget` matches Bootstrap's browser floor. Vite's
  default CSS minifier is Lightning CSS. With a lower target it rewrites
  `light-dark()` as a polyfill, and colours stop following `data-bs-theme`.
- **Types.** The theme API (`defineTheme`, the registry and the token list) is
  written in TypeScript, so theme authors get autocomplete and errors. Other
  modules can use TypeScript or typed JSDoc; `svelte-check` checks both.
- **Considered and rejected:**
  - Astro: worth it only if Dayframe grows many content pages, and it could host
    these Svelte components later.
  - React or Vue: their wrapper libraries replace Bootstrap's JavaScript and
    hide its markup.
  - Web Components: shadow DOM blocks Bootstrap's global styles.

## Architecture

### Application

The app is a single page with five views: Summary, Agents, Calendar, Weather
and Feeds. Settings open from any view. Arrow keys, number keys and the existing
single-key shortcuts (`s`, `a`, `c`, `w`, `f`) navigate between views, and `,`
opens Settings. Settings → Display → Keyboard shortcuts disables the
single-character shortcuts, including numbers and comma; arrow navigation stays
available. Shortcuts ignore modified keys, including Shift, editable controls,
open dialogs and active popup controls. Optional rotation cycles through the
views and pauses during interaction. Summary's "Coming up" panel contains only
today's all-day and unfinished timed events, matching the Calendar's initial
day.

### Data sources

Live adapters implement one small contract; views receive data and status
rather than issuing requests themselves:

```ts
interface Source<T> {
  readonly id: string;
  readonly status: SourceStatus;
  subscribe(listener: (snapshot: SourceSnapshot<T>) => void): () => void;
  refresh(force?: boolean): Promise<void>;
  destroy(): void;
} // SourceStatus: loading | fresh | stale | offline | reconnect
```

Snapshots include data, status, the last update time and a nullable error.
Before an initial load succeeds or fails, an uncached source reports `loading`;
the views show a spinner and loading text rather than a failure warning.
Refreshing expired data also uses a neutral loading state. A failed load
reports `offline` without a saved response, or `stale` with one. An interrupted
initial request restored from storage reports `offline` while its persisted
rate limit prevents another attempt; it does not claim to be loading.

| View                    | Source                                                         | Fallback                         |
| ----------------------- | -------------------------------------------------------------- | -------------------------------- |
| Agents                  | Simulated                                                      | —                                |
| Calendar                | Simulated                                                      | —                                |
| Weather                 | Live: Open-Meteo forecast and geocoding APIs                   | Simulated forecast               |
| Feeds: Bootstrap        | Live: Bootstrap blog feed and `twbs/bootstrap` GitHub releases | Last cached copy, then simulated |
| Feeds: other categories | Simulated stories                                              | —                                |

Open-Meteo, the Bootstrap blog feed and the GitHub REST API all allow
cross-origin requests from any site. Responses are cached in `localStorage`.
GitHub release data is refreshed at most hourly, which stays well within the
unauthenticated limit of 60 requests per hour per originating IP. Shared networks
can exhaust that allowance, so rate limits trigger backoff and cached fallbacks.
The blog feed provides headlines, dates and links, without article excerpts.
The Bootstrap feed rail shows day, month and year in the visitor's locale,
including for cached items, so its history stays clear across years.
Source and location requests have a default ten-second deadline, covering both
the request and response-body reading. Expiry settles pending state, retains
validated cached data or labelled simulated fallbacks, and respects backoff.
Cancellation and late responses cannot overwrite a disposed source.
Live Bootstrap stories sort first in Summary; Feeds lists every story newest
first and leads its rail with the live Bootstrap posts and releases.

### Weather location

- **Default:** the city in the browser's time zone (for example `America/Chicago`
  gives Chicago), resolved through Open-Meteo geocoding. Candidates must match
  the browser's zone after IANA alias canonicalisation. Common legacy city
  segments are searched using their modern names before this validation.
  This needs no permission prompt.
- **Fallback:** a fixed, neutral location when the time zone has no city, such
  as `UTC`, or geocoding finds no matching zone.
- **Alternatives:** visitors can search for a city, or choose "Use my location".
  Search results retain the optional region (`admin1`) and country for labels
  that distinguish cities with the same name. The browser asks for permission
  only after "Use my location" is clicked.
- **Source lifetime:** while live sources are active, only location or unit
  changes replace the weather source; unrelated appearance and display
  settings keep its data and subscription.
- **Privacy:** Dayframe sends coordinates only to Open-Meteo, and stores them
  only in the visitor's browser.
- **Attribution:** every live weather panel credits Open-Meteo and links its
  data licence; city search also credits GeoNames.

### Simulated data

- **Agents:** Codex, Claude, Cursor, Grok, OpenCode and Antigravity all show
  percentage remaining, named allowances and a reset countdown for each
  window. Codex has session and weekly windows plus reset credits; Claude
  adds a weekly model pool; Cursor has monthly and model pools; Grok has a
  shared weekly pool; OpenCode has session, weekly and monthly windows; and
  Antigravity has independent model quotas. These are illustrative shapes,
  not contractual plan limits. Model pool names are illustrative. All numbers
  are invented; there are no message, request or token counts. Each allowance
  decreases independently and replenishes on its own schedule. Card headlines,
  Summary and capacity status cues use the tightest shared window or the
  selected independent model. The named main allowance supplies context when
  it differs. An exhausted optional model pool does not exhaust unrelated
  models. Last update times and occasional stale/reconnect states remain
  simulated. Unavailable readings reflect the recorded update instant; reset
  countdowns continue to follow the current schedule.
- **Calendar:** several calendars with invented people, places and
  organisations. Includes repeating meetings, all-day and multi-day events,
  overlapping events, and an event inside the reminder window. Events are
  generated relative to the current date, so today and this week always look
  plausible. All-day dates use exclusive end dates and date-only membership,
  so browser time zones cannot shift them onto adjacent days. Timed events
  intersect local midnight boundaries, including daylight-saving transitions.
- **Feeds:** invented headlines and excerpts in a few categories, attributed to
  fictional publications.
- **Determinism:** the seed is the ISO week plus an optional `?seed=` value.
  `?clock=2026-11-03T09:30` freezes time, and the tests and screenshots use it.
  Replay clocks accept valid ISO date-times with `Z`, an explicit `±HH:mm`
  offset, or no offset; no offset means UTC. Invalid dates and other formats
  are ignored, leaving the normal clock running.
  A frozen clock also selects simulated sources so a replay never depends on
  changing live responses. Other scenarios likewise use controlled demo data.
- **Simulation wall time:** `simulate(now, seed, scenario, offsetMinutes = 0)`
  and `simulateWeather(now, seed, offsetMinutes = 0)` accept a fixed integer
  offset using `Date#getTimezoneOffset`'s sign (UTC+2 is `-120`). Ordinary visits
  pass the viewer's current offset so timed meetings and simulated weather's
  daily cycle follow local wall-clock hours. Frozen replays always pass zero
  for reproducible UTC simulation data; the viewer's locale and time zone still
  control display formatting. The fixed offset is not an IANA-zone rule set
  for daylight-saving changes within the generated window.
- **Scenarios:** Settings → Demo, or `?scenario=`, switches between `steady`,
  `running-low`, `reconnect`, `reminder-due`, `stale` and `offline`. Each
  scenario shows UI states a visitor would rarely see otherwise.
- **Disclaimer:** the footer's visible "Demo data" note explains that agent, account and
  calendar data is simulated. It also states that product names belong to their
  owners and Dayframe is not affiliated with them.

### Settings and URL parameters

All settings live in the browser under one versioned `localStorage` key, with
migrations between versions. Settings has six sections:

- Appearance
- Display: scale, keyboard shortcuts, startup view and rotation
- Weather: location and units
- Calendar: first day of the week and reminders
- Feeds: categories
- Demo: scenario and reset

Locale, date format, 12- or 24-hour time, first day of the week and units
default to the browser's locale. Settings can override each one.
Date format is persisted independently of locale and time format: locale
default, day/month/year, month/day/year or ISO. It updates the header and
selected-day heading while preserving semantic month and weekday headings.

URL parameters override stored settings for that visit only, so any state can
be shared as a link: `?view=`, `?theme=`, `?scheme=`, `?scale=`, `?scenario=`,
`?clock=` and `?seed=`.

## Theme system

### Goals

- A theme sets Bootstrap's own root tokens. App tokens derive from those, so a
  single theme definition styles Bootstrap's components and Dayframe's panels
  together.
- A minimal theme needs only a few seed values. An elaborate theme can override
  any derived token, add effects, or choose a different layout.
- Themes are self-contained folders, discovered automatically.
- Automated checks catch an incomplete or inaccessible theme before it merges.

### Axes

The following choices are independent:

| Axis          | Values                                                                       | Owner                                                                    |
| ------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Theme         | `default`, `nebuchadnezzar`, …                                               | Theme folder                                                             |
| Colour scheme | light, dark, system, auto (sunrise and sunset), applied with `data-bs-theme` | Visitor, limited to the theme's supported schemes                        |
| Layout        | `standard`, `console`, …                                                     | The theme names a layout. Layouts are separate modules any theme can use |
| Theme options | Declared by each theme, such as a CRT finish                                 | Visitor                                                                  |
| Display scale | 70–150%                                                                      | Visitor                                                                  |

### Theme folder

```text
src/themes/<id>/
  theme.js      manifest
  theme.css     Bootstrap and app tokens, scoped to the theme
  effects.css   optional finishes (glow, scanlines, textures)
  brief.md      the theme's brief and design plan: palette, type, layout, principles
  fonts/        optional self-hosted fonts, with their licences
```

```js
export default defineTheme({
  id: 'nebuchadnezzar',
  name: 'Nebuchadnezzar',
  description: 'Phosphor green, void black and olive glass.',
  schemes: ['dark'],
  layout: 'console',
  options: {
    crt: { type: 'boolean', label: 'CRT finish', default: true },
  },
  preview: {
    canvas: '#010301',
    surface: '#141b0c',
    ink: '#a8c39a',
    accent: '#3cbf5c',
  },
});
```

- **Registry:** `src/themes/registry.ts` discovers themes with
  `import.meta.glob('./*/theme.js', { eager: true })` and validates each
  manifest. Validation checks for a unique `id`, known schemes and layouts, a
  well-formed options schema, and the required preview colours.
- **Generated settings controls:** Settings → Appearance builds its theme
  picker and option controls from the registry.
- **Option attributes:** options become attributes such as `data-theme-crt="on"`
  on the root element.

### Token tiers

Bootstrap's own tokens are the theme API. A theme sets them and Bootstrap's
components follow. Dayframe adds tokens only where Bootstrap has no equivalent.

1. **Bootstrap tokens**, set by each theme:
   - surfaces and text: `--bg-body`, `--bg-1` to `--bg-4`, `--fg-body`, `--fg-1`
     to `--fg-4`, and the border tokens;
   - theme roles: `primary`, `accent`, `secondary`, `success`, `warning`,
     `danger`, `info` and `inverse`. Each role has `base`, `fg`, `fg-emphasis`,
     `bg`, `bg-subtle`, `bg-muted`, `border`, `focus-ring` and `contrast`
     values;
   - type and shape: `--body-font-family`, `--font-mono`, and the radius,
     border-width and shadow tokens.

   A minimal theme sets only the body surface, body text and each role's `base`.
   The shared `theme-base` layer derives the rest with
   `color-mix(in oklch, …)`, much as Bootstrap derives its defaults. Themes that
   support both schemes can use `light-dark()`.

2. **Dashboard roles**, added to Bootstrap's `$theme-colors` map through its
   Sass module API:
   - one role per agent: `codex`, `claude`, `cursor`, `grok`, `opencode` and
     `antigravity`;
   - six chart series.

   Bootstrap generates their tokens and `.theme-*` classes. Each role's values
   point at CSS custom properties, so themes can recolour them at runtime. For
   example, `.theme-claude` on an agent card colours its progress bars, badges
   and borders without any custom CSS.

3. **App tokens**, only where Bootstrap has no equivalent: for example,
   calendar weekend and outside-month surfaces, the clock face, and theme
   effects. These derive from tiers 1 and 2.

Status colours map to Bootstrap's roles, so alerts, badges and progress bars
show status with no extra styling:

| Status           | Bootstrap role |
| ---------------- | -------------- |
| Healthy          | `success`      |
| Running low      | `warning`      |
| Nearly exhausted | `danger`       |
| Stale            | `secondary`    |
| Notices          | `info`         |

Token names follow the pinned Bootstrap release. If an alpha renames a token,
the contract checks fail and the release log records the change.

### Cascade layers

```css
@layer bootstrap, theme-base, theme, app, layout, theme-effects, bootstrap-utilities;
```

- Bootstrap's own sub-layers sit inside `bootstrap`.
- Utilities load last, so utility classes keep working as Bootstrap intends.
- Hero card background and border defaults live in `theme-base`, so a theme's
  component token overrides in `theme` take precedence.
- Themes never need extra specificity or `!important`.

### Loading and persistence

- **Prepaint selection:** a small inline script, generated at build time from
  the registry, applies the stored theme, scheme and layout before first paint.
  Auto initially uses the local 07:00–19:00 fallback. It may briefly differ
  from the cached or live solar-time choice applied when the app initializes.
- **Fonts:** themes load fonts with `@font-face`, which the browser downloads
  only when that font is used. All theme CSS can ship in one bundle while each
  visitor downloads only the active theme's fonts.
- **Accessibility:** effects switch off under `prefers-reduced-motion` and
  `forced-colors`.

### Contract checks

Each theme must pass these checks in every scheme it supports:

- every required Bootstrap token, dashboard role and app token resolves to a
  valid value;
- text and surface pairs meet WCAG 2.2 AA contrast: 4.5:1 for body text, 3:1
  for large text and interface elements;
- state colours meet 3:1 against their surface, and every state also has a
  text or icon cue;
- the required CI screenshots match their approved baselines; broader
  standard-viewport comparisons remain available for optional local review.

Tooling:

- `npm run new-theme <id>` creates a starter folder that passes these checks.
- `docs/themes.md` documents the contract.

## Display scaling

- **Scale through the root font size.** Bootstrap sizes its type, spacing and
  components in `rem`. Dayframe therefore sets the root font size from the
  viewport, using `min(100vh / 1080, 100vw / 1920)` multiplied by the visitor's
  display scale. Bootstrap's components and the dashboard then scale together,
  with no upper limit. Dayframe's own sizes use `rem` and Bootstrap's spacing
  and type tokens, not pixels.
- **Root floor:** the root font size stays at or above `0.875rem` (14 CSS pixels
  with the default browser font size). Fitting never lowers that floor.
- **Fitting:** desktop views fill the viewport. Summary's agent, agenda,
  headline and forecast lists, the Calendar's "Later this week" list and the
  Feeds page show as many rows as their panel fits, measured by a small
  `fitRows` action, with controls to reach the rest. Compact desktop mode,
  which depends on usable height in root units, also steps down the hero's
  type, limits the selected-day agenda and pages hourly rows. All five views fit at 1280×720 and
  1920×1080 at the default display scale in all three themes; this is local
  fitting evidence.
- **Narrow windows:** below about 1100 CSS pixels wide, the dashboard switches
  to a scrolling layout for laptops in split view, tablets and phones.
- **Container queries:** panels adapt to their own size, so layouts can
  rearrange without global breakpoints.
- **Ultrawide (21:9 and wider):** uses the extra width with additional columns
  rather than side margins.

Standard test viewports, in CSS pixels:

| Viewport          | Represents                    |
| ----------------- | ----------------------------- |
| 1280×720          | 1080p at 150% scaling         |
| 1920×1080         | 1080p at 100%, 4K at 200%     |
| 2560×1440         | 1440p, 4K at 150%, 5K at 200% |
| 3008×1692         | 6K at 200%                    |
| 3440×1440         | Ultrawide                     |
| 3840×2160         | 4K at 100%                    |
| 1024×768, 390×844 | Tablet, phone                 |

Optional screenshot projects cover each viewport at device pixel ratios of 1
and 2. Required CI selects 1280×720 and 390×844 at DPR 1.

## Tracking Bootstrap

- **Pinned version:** Bootstrap is pinned to an exact version and excluded from
  Dependabot updates. A dedicated weekly registry check prepares an upgrade
  branch and issue for newer 6.x releases, including pre-releases.
- **Upgrade checks:** require the same three CI jobs and 34 browser cases as
  every change. Manually review affected components, themes and viewports,
  including keyboard operation, visible focus, contrast, reduced motion and
  forced colours. Broader engine and screenshot projects remain optional local
  tools. Review the diffs to see what the release changed.
- **Release log:** `docs/bootstrap-log.md` records, per Bootstrap release, what
  changed in Dayframe. That covers renamed tokens, adopted components,
  workarounds added or removed, and issues reported upstream.
- **Feature map review:** each upgrade reviews the
  [feature map](#feature-map). It adopts new or changed components, and removes
  custom code that Bootstrap now covers.
- **Following upstream:** Dayframe follows Bootstrap's v6 milestones, pull
  requests and Discussions, and tries new capabilities soon after they land.
  Where Bootstrap's approach differs from Dayframe's, Dayframe moves to
  Bootstrap's approach, even if that means reworking its own code.
- **Upstream bugs:** each bug Dayframe finds in Bootstrap is reported upstream
  with a minimal reproduction and linked from the log.

## Quality

- **Unit tests** (`node:test`) cover the simulation engine, date and recurrence
  handling, formatting, settings migrations and the theme registry.
- **Browser tests** (Playwright):
  - `npm run test:browser` selects 34 existing cases tagged `@smoke`: 18 Chromium
    functional cases and 16 screenshots across the 1280×720 and 390×844 DPR 1
    projects. This is the complete CI browser requirement for all changes,
    including upgrades and substantial theme changes;
  - broader tests, engine projects and screenshot baselines remain optional
    local tools. Use the direct CLI for focused extra coverage, for example
    `npx playwright test tests/browser/dashboard.spec.ts --project=firefox`;
    the npm default appends its fixed project and tag selection;
  - screenshots use Chromium, a fixed `?clock` and `?seed`, and Playwright's
    pinned container for consistent fonts. Existing projects retain the full
    view × theme × scheme × standard viewport matrix for optional local use;
  - browser tests run against the production build;
  - screenshot projects fix font positioning and Skia's CPU path and disable
    partial rasterization to keep the footer repaint consistent. Functional projects
    keep normal browser rendering. The explicitly approved colour
    threshold is `0.005` with `maxDiffPixels: 0` and the existing antialiasing
    heuristic. Tiny colour differences may pass; counted pixels beyond the
    tolerance and image-dimension changes fail. This is not exact pixel
    equality. Intentional baseline updates require review of CI failure
    actuals and traces, copying only the exact needed actuals; local baseline
    updates use the pinned container and existing guards. No tags, assertions
    or tolerances are weakened. See
    [CI and review evidence](ci.md#screenshot-comparison-and-review).
- **Accessibility:** keyboard-only operation, visible focus, reduced motion,
  forced colours and the contrast checks above.
- **Bootstrap-first review:** the pull request template asks two questions.
  Does a Bootstrap component, utility or token already cover this? Does every
  new custom rule carry a comment saying what Bootstrap lacks?
- **Routine CI** has three jobs: Quality (types, lint, unit tests and build),
  Browser and screenshots, and Secret history. It runs on pull requests and
  pushes to `main`; feature-branch pushes do not duplicate PR runs.
  Concurrency groups include event name and branch, so manual dispatches do not
  cancel pull-request or push runs, or get cancelled by those runs.
- **Privacy checks** run with routine CI, and before every
  deploy through the trusted listener installed on `main`:
  - `gitleaks` scans the complete reachable history for secrets;
  - the trusted listener fetches the exact candidate and complete history as
    passive Git objects, then repeats the secret scan using trusted `main`
    policy. Candidate configuration and suppressions cannot bypass it;
  - the legacy required status `Privacy / private history` now certifies only
    that trusted secret scan. No `DAYFRAME_DENYLIST`, personal access token or
    provider account is needed. See [CI and privacy](ci.md) for the independent
    trusted full-history scan required before the listener's first merge.
- **Content privacy:** keep private credentials, private contact details and
  addresses, home-directory paths, private hostnames, private account/project
  IDs and private repository references out of tracked content, commits and
  PR text.
  Public author credits, attribution and legal notices are allowed. Simulated
  data uses invented people, organisations and places; never connect real
  accounts or read local credentials.
- **Commits** use a GitHub noreply address.

## Deployment and launch

The implemented workflows build and test pushes to `main`. A trusted listener
then scans the exact candidate and permits Pages deployment only when every
required job and privacy status succeeds. Vite's `base` is
`/dayframe-dashboard/`. Pull request builds are configured as workflow artifacts.
The historical 400-image replacement set was reviewed and all comparisons
passed at `8c58cba`. Every candidate still requires three-job CI, the trusted
full-history secret scan and separately approved Pages setup before deployment.

Prelaunch builds exclude search engines with `noindex` and `robots.txt`. A
single build flag controls both. Pages setup/deployment, repository settings,
enabling indexing, making the repository public and public announcements each
require separate maintainer approval.

The public demo is live at
[Dayframe](https://bvisagie.github.io/dayframe-dashboard/) with indexing enabled.
At launch commit `8358b7e`, all three CI jobs passed, and the trusted listener
passed its full-history secret scan, published `Privacy / private history` on
that exact commit and deployed the tested artifact. On 2026-10-22, the live
HTML and `robots.txt` both returned HTTP 200 over HTTPS and matched that
artifact byte for byte, with `index, follow` and `Allow: /`. See the
[launch evidence](ci.md#public-launch).

Pages uses GitHub Actions, and only the `main` branch can deploy to the
`github-pages` environment. The solo-maintainer policy requires pull requests,
all four checks, an up-to-date branch and resolved review conversations, and
applies to administrators. Required approvals, Code Owner reviews and approval
of the most recent push are disabled so the maintainer can merge their own PRs
after checking the diff and passing CI. Force pushes and branch deletion are
disabled. Revisit mandatory approvals when another reviewer joins.

On 2026-10-22, the maintainer approved enabling indexing, deploying the launch
build and completing the release record. The maintainer published the
announcement and upstream feedback that day. Maintenance draft permission changes,
fork/Dependabot verification and recovery of historical scan evidence were
removed from this launch's scope. Existing CI, privacy and deployment gates
remain required. See the [launch record](ci.md#public-launch).

### Launch checklist

All six items are complete. Deployment was verified on 2026-10-22 against
launch commit `8358b7e`. The publication links were verified on 2026-12-22.

- [x] README has dedicated showcase screenshots, a live link and a short tour
      of all three themes and five views.
- [x] `docs/themes.md` and `docs/bootstrap-log.md` describe the current theme
      contract, Bootstrap pin, component use and known gaps. At launch the feature map
      described `6.0.0-alpha.1`.
- [x] Full-history privacy checks pass. Main
      [CI run `39768826113`](https://github.com/BVisagie/dayframe-dashboard/actions/runs/39768826113)
      passed all three jobs; trusted
      [run `39768982683`](https://github.com/BVisagie/dayframe-dashboard/actions/runs/39768982683)
      repeated the scan, published `Privacy / private history` on the exact SHA
      and deployed the tested artifact.
- [x] Enable indexing with `DAYFRAME_PUBLIC_LAUNCH=true` and deploy a fresh
      tested main build. The live HTML contains `index, follow`, and `robots.txt`
      permits crawling. Both match the tested main artifact; the deployed SHA and
      successful runs are recorded in the [launch evidence](ci.md#public-launch).
- [x] Repository is public. Protection of `main` still requires PRs, all four
      checks, an up-to-date branch and resolved conversations, with administrator
      enforcement and no force pushes or deletion. Pages still deploys only from
      `main` over HTTPS.
- [x] The maintainer published the [Show & Tell announcement](https://github.com/orgs/twbs/discussions/43152)
      and [confirmed both reports](https://github.com/twbs/bootstrap/discussions/43152#discussioncomment-19131029)
      on 2026-10-22. See the [nav overflow issue](https://github.com/twbs/bootstrap/issues/43162)
      and [surface discussion](https://github.com/orgs/twbs/discussions/43163).
      The [alpha.2 follow-up drafts](plans/upstream-feedback.md#show--tell-launch-draft)
      are available for maintainer review.

Hosted [weekly maintenance run `39766411779`](https://github.com/BVisagie/dayframe-dashboard/actions/runs/39766411779)
passed both jobs: the skill bytes match upstream and the Bootstrap pin is
current. Neither job needed an update PR. Since December 2026 an update
pushes a branch and opens an issue; Actions still may not create pull requests.

Open-Meteo's [current terms](https://open-meteo.com/en/terms) were reviewed on
2026-10-22. The free API is for non-commercial use with attribution and rate
limits. Dayframe is a free demo without subscriptions or advertising; live
weather already links Open-Meteo and CC BY 4.0 and identifies rounded values.
Reassess the terms if the project's purpose or usage changes.

### Launch procedure

Indexing and deployment were approved on 2026-10-22. The release procedure is:

1. Prepare the launch documentation PR: replace the README's prelaunch notice
   with the released state and record the approved operation here.
2. Set the repository variable `DAYFRAME_PUBLIC_LAUNCH` to the literal `true`.
   Merge the launch PR only after its required checks pass. Its push to `main`
   builds a new artifact with indexing enabled. A manual `CI` dispatch alone
   does not deploy: the gate requires a push to the current `main` commit.
3. Require successful main CI, the trusted full-history scan, exact-SHA status
   publication and Pages deployment. Verify the live HTML says `index, follow`
   and `robots.txt` says `User-agent: *` and `Allow: /`, with HTTP 200 over HTTPS.
   Record the commit and run URLs and check off indexing only after that proof.
4. The maintainer publishes the announcement and feedback. Record the
   public links in the checklist to complete M5.

To restore the prelaunch crawl policy, set the variable to `false` and deliver
another checked main push through the same deployment gate. Changing the
variable alone does not change the deployed site.

## Milestones

### Implementation evidence

Pinned Noble [run `39643918557`](https://github.com/BVisagie/dayframe-dashboard/actions/runs/39643918557)
at `8c58cba` passed 188 functional tests per browser plus all 400 screenshot
comparisons (964 browser tests total), 84 unit tests, types, lint, build and
secret scanning. GitGuardian also passed. These results are historical;
current CI requires the 34-case selection for all changes. The
[baseline review evidence](ci.md#screenshot-comparison-and-review) records the
400-image replacement set and the approved comparison tolerance.

That run predates the current review fixes. Local checks at `a2a4926` passed
type, lint, tooling, build and all 104 unit checks, plus 48 targeted Chromium
and Firefox cases.
Pinned Noble capture run `39656395929` supplied all 400 intended baseline
updates. Independent visual review and root hash verification accepted the
complete set. Routine CI passed all three jobs and 34 selected browser cases
at `0556e33` in run `39660061306`. The subsequent dependency/environment
upgrade is tracked in the [dependency audit](dependencies.md). Resolute capture
run `39665070867` leaves 399 images byte-identical and updates only Default
dark Summary at 1280×720 DPR 1 for reviewed rounded-edge rasterization. The
[CI evidence](ci.md#screenshot-comparison-and-review) records exact provenance.
The pull request records current three-job CI results under the reduced
policy.

| Area                   | Implemented                                                                                                                                                  | Pending proof or external setup                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Views and state        | All five views, Settings, navigation, rotation and deterministic scenarios; independent persisted date format; full three-browser checks passed at `8c58cba` | Routine CI on later changes                                                                 |
| Bootstrap integration  | Real plugins through Svelte actions; Datepicker updates and NavOverflow clone navigation/active-state synchronization; historical full browser checks passed | Three-job CI and targeted manual upgrade review                                             |
| Layout and themes      | Default, Nebuchadnezzar and Tideline; historical reviewed 400-image set passed at `8c58cba`; all six desktop dimensions fit without lowering the root floor  | Three-job CI and targeted manual review of affected themes and viewports                    |
| Sources                | Allowed live adapters, caching, fallbacks, backoff and default ten-second deadlines; hosted adapter checks passed                                            | No real account connections are needed                                                      |
| Bootstrap tracking     | Exact `6.0.0-alpha.2` pin, lens, About panel, gap log, measured app CSS footprint and hosted maintenance checks at `989c971`                                 | Maintenance updates arrive as a branch and an issue; the maintainer opens the PR            |
| Privacy and deployment | Public repository; indexed Pages launch, full-history scans and exact-SHA status at `8358b7e`; live artifact match, HTTPS and branch protection verified     | M5 complete. See the [launch checklist](#launch-checklist) for publication links.          |

Milestone completion requires the proof in each definition below. Implemented
code and local fitting checks do not complete pending CI, privacy or launch work.

| #   | Milestone               | Done when                                                                                                                                                                                                                                                                   |
| --- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M0  | Scaffold                | Licence, README, `AGENTS.md` and `CLAUDE.md`, and a Svelte, Vite and Bootstrap build. CI runs the tests and privacy checks, and the weekly skill-sync workflow is in place. The complete prelaunch dashboard supersedes the placeholder and deploys to Pages with `noindex` |
| M1  | Views on simulated data | All five views, Settings, keyboard navigation, rotation and scenarios work on simulated data. They are built from Bootstrap components and plugins as the feature map lists. A fixed clock gives identical renders                                                          |
| M2  | Token architecture      | Theme registry, token tiers, layers, scale unit, and the `standard` and `console` layouts. Default and Nebuchadnezzar built from their recorded briefs. Theme contracts hold and required CI browser checks pass                                                            |
| M3  | Live sources            | Weather and Bootstrap feeds are live, with caching and fallbacks. They degrade gracefully offline and under rate limits                                                                                                                                                     |
| M4  | Bootstrap tracking      | The dedicated weekly registry check and release log are running. The Bootstrap lens and About Bootstrap panel are built, and the app SCSS source footprint is recorded                                                                                                      |
| M5  | Launch                  | Launch checklist complete                                                                                                                                                                                                                                                   |
| M6  | New theme               | A third theme built only through the theme contract                                                                                                                                                                                                                         |

## Risks

| Risk                                                | Mitigation                                                                                                                |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Bootstrap alphas make breaking changes              | Expected. The pinned version, upgrade pull requests and screenshot diffs make each change visible, and the log records it |
| Open-Meteo or GitHub is unavailable or rate-limited | Cached responses, then simulated fallbacks; the source's status appears in the UI                                         |
| Open-Meteo terms                                    | Free for non-commercial use with attribution; review them again before launch                                             |
| Product names and trademarks                        | Plain-text names only, no logos, with a visible disclaimer                                                                |
| Font licences                                       | Self-host only fonts licensed under the SIL Open Font License, and keep each licence beside its font                      |
| Unreliable screenshots                              | Fixed clock and seed, pinned container image, and fonts bundled with the app                                              |

## Out of scope

Real agent accounts, calendars, email, OAuth, credentials, servers, analytics,
user tracking, and server-side feed proxies.
