# Linktree-Style Portfolio App

## Purpose

Rebuild the existing class project as a polished, responsive React page. Keep
the personal profile and link-hub feel while preserving the content and
behavior people already use.

## Existing page

The source project is in `docs/old-site/`.

- **Name:** Shaurya
- **Profile photo:** `docs/old-site/images/profile.jpg`
- **About:** Full-stack developer in training interested in clean, responsive
  websites and modern web technologies.
- **Skills:** HTML & CSS, JavaScript, and Python.
- **Projects:** Temperature Converter and Even Numbers API, each with a
  “View Project” link.
- **Social links:** Instagram, GitHub, and Snapchat.
- **Navigation:** About, Projects, and Socials links jump to page sections.
- **Theme control:** A “Dark Mode” button toggles between light and dark
  colour themes.

The existing project links are placeholders, and the social links currently
point to the services’ general homepages. Confirm the intended destinations
before treating these as final personal links.

## Rebuild requirements

### Core features

1. Recreate the profile, about text, skills, projects, and social links listed
   above.
2. Provide clear navigation to the About, Projects, and Socials sections.
3. Preserve the light/dark theme toggle and keep text readable in both themes.
4. Make the page work well on mobile and desktop screen sizes.
5. Use the existing photo and provide descriptive alternative text.

### Quality expectations

- Build the page with React and organize the content into understandable,
  reusable UI pieces where appropriate.
- Use semantic, valid HTML and accessible controls with clear labels and
  visible keyboard focus.
- Keep link destinations configurable so placeholder URLs can be replaced
  easily.
- Respect reduced-motion preferences when motion effects are introduced.

## Future enhancements

These are ideas for later iterations, not requirements for the initial rebuild:

- Add tasteful animations and smooth transitions.
- Experiment with a changing/custom cursor, with a usable standard cursor as
  the fallback.
- Add a QR code that opens the page or a selected profile link.

## Initial acceptance checklist

- [ ] The page shows the profile, name, about text, skills, projects, and
  social links.
- [ ] Navigation links reach their matching sections.
- [ ] The theme button switches between readable light and dark themes.
- [ ] The layout and controls are usable on narrow and wide screens.
- [ ] The profile image has meaningful alternative text.
- [ ] Future enhancements remain out of scope until separately selected.

## Decisions and open items

- React is the requested implementation direction.
- Keep the initial rebuild focused on the existing page and dark mode; treat
  animations, cursor effects, and QR code as future enhancements.
- Confirm final project and social URLs when they are available.
- The specific React tooling and visual design details can be chosen during
  implementation.
