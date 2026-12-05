# Linktree Clone MVP

## Goal

Rebuild the existing Linktree-style page in React as a simple, polished page
for sharing Shaurya's profile and links. Keep the first release focused on the
core experience and make it comfortable to use on a phone.

## Build now

- **Profile:** Show Shaurya's photo from `docs/old-site/images/profile.jpg`,
  name, and a short description based on the existing bio.
- **Link buttons:** Show the links from the old page as clear, easy-to-tap
  buttons with recognizable icons and visible text:
  - Temperature Converter
  - Even Numbers API
  - Instagram
  - GitHub
  - Snapchat
- **Dark mode:** Provide a control to switch between light and dark themes;
  keep text, buttons, and icons readable in both.
- **Phone-friendly layout:** Center and space the profile and buttons so they
  fit small screens without horizontal scrolling and are easy to tap.

The two project links in the old page are placeholders, and the social links
currently lead to service homepages. Confirm the final destinations before
launch. Icons should support the visible link labels rather than replace them.

## Later

Keep these out of the first release:

- Animations and smooth transitions
- A changing/custom cursor
- A QR code

## How to tell it is done

- [ ] The page is built in React and shows Shaurya's existing photo, name, and
  a concise profile description.
- [ ] All five links above appear as buttons with recognizable icons and
  visible labels; each opens its confirmed destination.
- [ ] The dark-mode control switches themes, and all content remains readable
  in both.
- [ ] At a 320 px-wide viewport, the page has no horizontal scrolling and
  every button is fully visible and easy to tap.
- [ ] The layout is balanced and usable on both phone and desktop widths.
- [ ] Animations, custom cursor effects, and the QR code are not required for
  this release.
