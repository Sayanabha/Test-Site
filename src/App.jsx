import { useState } from "react";
import Hero from "./components/Hero";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Night Mode"}
      </button>

      <Hero />
    </div>
  );
}

export default App;
