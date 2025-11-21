import { useState } from "react";
import PlayersList from "./components/PlayersList";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <h1 className="app-title">Football Players</h1>

      {/* Dark Mode Toggle */}
      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : " Dark Mode"}
      </button>

      {/* Player Cards with Search & Sort */}
      <PlayersList />
    </div>
  );
}

export default App;
