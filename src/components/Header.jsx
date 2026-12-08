import { useState } from "react";
import Placeholder from "./Placeholder.jsx";

// Top bar contains logo (home button) and page buttons.
export default function Header({ currentLabel, isHome, items, onHome, onOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const pillClass =
    "bg-cream text-black font-display rounded-full px-5 py-1 text-lg hover:brightness-90";

  function handleOpen(item) {
    setMenuOpen(false);
    onOpen(item);
  }

  return (
    <header className="border-b border-neutral-300 pb-4">
      <div className="flex items-center gap-4">
        <button onClick={onHome} aria-label="Go to home page" title="Home" className="shrink-0">
          <Placeholder text="LOGO" src="img/Misc/lcb-logo.png" className="w-14 h-16 rounded" />
        </button>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden ml-auto bg-cream rounded px-3 py-1 font-display"
        >
          {menuOpen ? "Close ✕" : "Menu ☰"}
        </button>

        <nav className={(menuOpen ? "flex" : "hidden") + " sm:flex flex-wrap gap-4 max-sm:basis-full max-sm:order-last"}>
          {!isHome && <span className={pillClass + " cursor-default"}>{currentLabel}</span>}
          {items.map((item) => (
            <button key={item.view} onClick={() => handleOpen(item)} className={pillClass}>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}