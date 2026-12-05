import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App.jsx";
import links from "./data/links.js";

// Verify the profile identity and accessible portrait are visible.
function rendersProfileInformation() {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Shaurya", level: 1 }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Full-stack developer in training/),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "Portrait photo of Shaurya" }),
  ).toBeInTheDocument();
}

// Verify that configured destinations render with their labels and icons.
function rendersConfiguredLinks() {
  render(<App />);

  const linkNavigation = screen.getByRole("navigation", { name: "My links" });

  for (const link of links) {
    const renderedLink = within(linkNavigation).getByRole("link", {
      name: link.label,
    });

    expect(renderedLink).toHaveAttribute("href", link.href);
    expect(renderedLink.querySelector("svg")).toBeInTheDocument();
  }

  expect(within(linkNavigation).getAllByRole("link")).toHaveLength(5);
}

// Verify that the theme button changes to dark mode and then back.
function togglesBetweenLightAndDarkThemes() {
  const { container } = render(<App />);
  const page = container.querySelector(".app-shell");
  const darkModeButton = screen.getByRole("button", {
    name: "Switch to dark mode",
  });

  expect(page).toHaveAttribute("data-theme", "light");
  fireEvent.click(darkModeButton);
  expect(page).toHaveAttribute("data-theme", "dark");

  fireEvent.click(
    screen.getByRole("button", { name: "Switch to light mode" }),
  );
  expect(page).toHaveAttribute("data-theme", "light");
}

test("renders profile information", rendersProfileInformation);
test("renders the configured links", rendersConfiguredLinks);
test("toggles between light and dark themes", togglesBetweenLightAndDarkThemes);
