# Shaurya's Linktree Clone

A client-side React page for Shaurya's profile and links, based on the original
class project. It includes a profile photo and short bio, five icon-labeled
link buttons, a light/dark theme toggle, and a responsive layout.

## Requirements

- A currently supported Node.js LTS release
- npm (included with Node.js)

## Install and run

From the project folder:

```text
npm ci
npm run dev
```

Open the local URL printed by Vite in your browser.

## Check and build

```text
npm test
npm run build
npm run preview
```

`npm run build` creates the static production site in `dist/`.
`npm run preview` serves that build locally for a final check.

## Test on a phone

For development testing, run Vite with LAN access enabled:

```text
npm run dev -- --host 0.0.0.0
```

Connect the phone and computer to the same trusted Wi-Fi network. Open the
Network URL printed by Vite on the phone. If Vite does not show one, use the
computer's local network IP address with Vite's port (default `5173`).

## Link destinations

All labels, destinations, and icons are maintained in `src/data/links.js`.
Replace the project `#` placeholders and the social service homepages with
Shaurya's confirmed destinations before publishing.

There is no backend, database, or API service. The production app consists of
static files and can be deployed to any static web host.
