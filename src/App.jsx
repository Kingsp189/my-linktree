import { useState } from "react";
import LinkList from "./components/LinkList.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

// Compose the profile page and keep the active theme in React state.
function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Switch between the two available colour themes.
  function handleThemeToggle() {
    setIsDarkMode(!isDarkMode);
  }

  return (
    <div
      className="app-shell"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <main className="page">
        <div className="page__toolbar">
          <ThemeToggle
            isDarkMode={isDarkMode}
            onToggle={handleThemeToggle}
          />
        </div>
        <ProfileCard />
        <LinkList />
      </main>
    </div>
  );
}

export default App;
