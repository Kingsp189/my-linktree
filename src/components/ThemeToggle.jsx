import { FaMoon, FaSun } from "react-icons/fa";

// Provide an accessible button for switching between light and dark themes.
function ThemeToggle({ isDarkMode, onToggle }) {
  const ThemeIcon = isDarkMode ? FaSun : FaMoon;
  const nextTheme = isDarkMode ? "light" : "dark";
  const buttonLabel = isDarkMode ? "Light mode" : "Dark mode";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={isDarkMode}
      onClick={onToggle}
    >
      <ThemeIcon aria-hidden="true" focusable="false" />
      <span>{buttonLabel}</span>
    </button>
  );
}

export default ThemeToggle;
