import { useState } from "react";

export default function SettingsPanel({ frameAlpha, setFrameAlpha, panelAlpha, setPanelAlpha, setBgImage }) {
  const [open, setOpen] = useState(false);

  function handleImage(e) {
    const file = e.target.files[0];
    if (file) setBgImage(URL.createObjectURL(file));
  }

  return (
    <div className="fixed bottom-4 right-4 z-20 font-body text-sm text-black">
      {open && (
        <div className="mb-2 w-64 rounded-lg bg-cream border border-black p-3 shadow-lg">
          <label className="block mb-3">
            Background (red) opacity: {Math.round(frameAlpha * 100)}%
            <input
              type="range"
              min="0"
              max="100"
              value={frameAlpha * 100}
              onChange={(e) => setFrameAlpha(e.target.value / 100)}
              className="w-full"
            />
          </label>

          <label className="block mb-3">
            Container (gray) opacity: {Math.round(panelAlpha * 100)}%
            <input
              type="range"
              min="0"
              max="100"
              value={panelAlpha * 100}
              onChange={(e) => setPanelAlpha(e.target.value / 100)}
              className="w-full"
            />
          </label>

          <label className="block mb-2">
            Page background image:
            <input type="file" accept="image/*" onChange={handleImage} className="w-full mt-1" />
          </label>
          <button onClick={() => setBgImage(null)} className="underline">
            Use placeholder background
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="ml-auto block bg-cream border border-black rounded-full px-4 py-2 font-display shadow-lg hover:brightness-95"
      >
        {open ? "Close ✕" : "⚙ Settings"}
      </button>
    </div>
  );
}