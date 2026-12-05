# Linktree Clone: Build Specification

## 1. Scope

Build the MVP described in [MVP.md](./MVP.md) as a client-side React app using
Vite, plain JavaScript, and npm. It must work in laptop and phone browsers on
macOS and Windows.

“No server” means no backend, database, API, or account service. Vite's local
development/preview server is used to run and test the app; the production
output is static files in `dist/`.

Build only the profile, link buttons, dark mode, and responsive layout. Do not
add animations, smooth transitions, a custom cursor, or a QR code.

## 2. Page requirements

- Show Shaurya's existing portrait, name, and a concise version of the current
  description in `docs/old-site/index.html`.
- Use `docs/old-site/images/profile.jpg` as the image source. Give it
  descriptive alternative text and a circular crop, consistent with the old
  page.
- Show these five links as prominent buttons with recognizable icons and
  visible text:
  - Temperature Converter
  - Even Numbers API
  - Instagram
  - GitHub
  - Snapchat
- Put every link's label, destination, and icon reference in one data file:
  `src/data/links.js`. Render the buttons from this data; do not duplicate
  destinations in components.
- The project destinations are currently `#`, and the social destinations are
  service homepages, not Shaurya's personal pages. Keep these values easy to
  replace and confirm the intended destinations before release.
- Include a clearly labelled dark-mode toggle. Both themes must have readable
  text, links, and icons. Persistence across reloads is not required.
- Keep the page simple and centered, with a circular profile image and
  full-width link buttons. Use the existing light/dark palette as a starting
  point, while ensuring sufficient contrast and a polished Linktree-style
  appearance.
- At 320 px viewport width, all content must fit without horizontal scrolling.
  Buttons must be comfortably tappable (at least 44 px high).
- Use semantic HTML, keyboard-operable controls, visible keyboard focus, and
  meaningful accessible names. Icons supplement labels and must not be the
  only way to identify a link.

## 3. Project structure

Keep each UI part, the link data, styles, and tests in separate files:

```text
index.html
package.json
package-lock.json
vite.config.js
README.md
src/
  main.jsx
  App.jsx
  styles.css
  assets/
    profile.jpg
  components/
    ProfileCard.jsx
    LinkList.jsx
    LinkButton.jsx
    ThemeToggle.jsx
  data/
    links.js
  App.test.jsx
```

Copy the portrait into `src/assets/profile.jpg`; do not make the running app
depend on the old-site folder. `main.jsx` mounts the React app and imports the
global stylesheet. `App.jsx` composes the components and owns the theme state.
`links.js` is the only source of link destinations and icon choices.

Use React and Vite with plain JavaScript (JSX is required for React), npm, and
`react-icons`. Use Vitest **version 5** for tests, with a DOM test environment
and React Testing Library for rendering and interaction checks. Record exact
resolved package versions in `package-lock.json` and use `npm ci` for a clean,
repeatable install.

## 4. Code comments

- Put a short explanatory comment immediately above every function, including
  React components, helpers, and event handlers. Name handlers instead of
  hiding logic in anonymous inline callbacks.
- Add brief comments at important boundaries: React mounting, the single
  source of link data, the theme switch, and test setup. Comments should explain
  intent, not narrate obvious syntax.

## 5. Tests

Add a small Vitest suite in `src/App.test.jsx` that verifies:

1. The profile name, description, and portrait with useful alt text render.
2. All five configured links render with visible labels, icons, and their
   configured destinations.
3. The theme control switches to dark mode and switches back to light mode.

Use `jsdom` and `@testing-library/react`; use `@testing-library/jest-dom` for
readable DOM assertions. Tests should exercise the rendered UI rather than
implementation details.

## 6. README requirements

Create a root `README.md` with:

- A short project description and feature list.
- Prerequisites: a currently supported Node.js LTS release and npm.
- Setup from a fresh checkout: `npm ci`.
- Commands to run the local app (`npm run dev`), tests (`npm test`), production
  build (`npm run build`), and local production preview (`npm run preview`).
- A note explaining that the app has no backend and the production build is
  static.
- Instructions for phone testing: run Vite with LAN access enabled, connect
  the phone and computer to the same trusted Wi-Fi, then open the computer's
  LAN address and Vite port in the phone browser. This is for development
  testing only.
- A reminder to replace and verify the placeholder project and social URLs in
  `src/data/links.js`.

## 7. How to check it

### Automated checks

From the project root:

```text
npm ci
npm test
npm run build
```

All tests must pass and the production build must finish successfully. Also
run `npm run dev` and open the URL Vite prints in a browser.

### Manual feature checks

| Feature | Check | Done when |
| --- | --- | --- |
| Profile | Open the page on desktop and phone | The correct portrait, name, and concise description appear; the image has useful alt text. |
| Link buttons and icons | Inspect all five buttons; activate each after confirming its URL | Every button has a visible label and recognizable icon, and opens its intended destination. |
| Dark mode | Activate the theme control, then activate it again | The page switches both ways, with readable content and a clearly named control. |
| Phone layout | Test at 320 px wide and on a real phone using the README LAN steps | No horizontal scrolling; the profile and all buttons fit and are easy to tap. |
| Keyboard access | Tab through the page and activate the theme control | Focus is visible; links and the theme control are reachable and operable. |
| Desktop layout | Open the page at a laptop-sized viewport | Content is centered, balanced, and not stretched awkwardly. |
| Scope | Review the page and controls | No animations, custom cursor, or QR code has been added. |

Finally, repeat the browser checks in at least one browser on macOS and one on
Windows. Test a phone browser separately; a narrow desktop viewport alone does
not verify real-device usability.
