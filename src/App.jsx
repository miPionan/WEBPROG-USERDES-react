import { useState } from "react";
import Header from "./components/Header.jsx";
import Breadcrumb from "./components/Breadcrumb.jsx";
import BackButton from "./components/BackButton.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import HomePage from "./pages/HomePage.jsx";
import StoryPage from "./pages/StoryPage.jsx";
import DungeonPage from "./pages/DungeonPage.jsx";
import AreasPage from "./pages/AreasPage.jsx";
import AreaPage from "./pages/AreaPage.jsx";
import CharactersPage from "./pages/CharactersPage.jsx";
import CharacterPage from "./pages/CharacterPage.jsx";
import MediaPage from "./pages/MediaPage.jsx";
import AudioPage from "./pages/AudioPage.jsx";
import SpritesPage from "./pages/SpritesPage.jsx";
import ArtPage from "./pages/ArtPage.jsx";
import { childrenOf } from "./data/siteData.js";
import { BACKGROUND_IMAGE } from "./config.js";

const HOME = { label: "Home", view: "home" };

export default function App() {
  // trail is used to track the pages from Home to where we are, e.g. [Home, Characters, Yi Sang]
  const [trail, setTrail] = useState([HOME]);
  // history is used to track the trails we visited before (used by the back button)
  const [history, setHistory] = useState([]);

  const [frameAlpha, setFrameAlpha] = useState(1);
  const [panelAlpha, setPanelAlpha] = useState(1);
  const [bgImage, setBgImage] = useState(BACKGROUND_IMAGE || null);

  const current = trail[trail.length - 1];

  function goTo(newTrail) {
    setHistory([...history, trail]);
    setTrail(newTrail);
    window.scrollTo(0, 0);
  }

  // Logo
  function goHome() {
    if (trail.length > 1) goTo([HOME]);
  }

  // Open a child page of the current page
  function openPage(item) {
    goTo([...trail, item]);
  }

  // Breadcrumb piece when clicked: go back to that page
  function goToCrumb(index) {
    if (index < trail.length - 1) goTo(trail.slice(0, index + 1));
  }

  // Yellow horse button on the bottom left: previous page
  function goBack() {
    if (history.length === 0) return;
    setTrail(history[history.length - 1]);
    setHistory(history.slice(0, -1));
    window.scrollTo(0, 0);
  }

  // Decide which page to show
  let page;
  if (current.view === "home") page = <HomePage />;
  else if (current.view === "story") page = <StoryPage />;
  else if (current.view === "dungeon") page = <DungeonPage />;
  else if (current.view === "areas") page = <AreasPage onOpen={openPage} />;
  else if (current.view === "area") page = <AreaPage id={current.id} />;
  else if (current.view === "characters") page = <CharactersPage onOpen={openPage} />;
  else if (current.view === "character") page = <CharacterPage id={current.id} />;
  else if (current.view === "media") page = <MediaPage onOpen={openPage} />;
  else if (current.view === "audio") page = <AudioPage />;
  else if (current.view === "sprites") page = <SpritesPage />;
  else if (current.view === "art") page = <ArtPage />;

  return (
    <div
      className="min-h-screen font-body"
      style={{ "--frame-alpha": frameAlpha, "--panel-alpha": panelAlpha }}
    >
      {/* Page background */}
      <div
        className="fixed inset-0 -z-10 flex items-center justify-center bg-neutral-800 text-neutral-500 font-display text-3xl text-center p-4"
        style={bgImage ? { backgroundImage: "url(" + bgImage + ")", backgroundSize: "cover", backgroundPosition: "center" } : {}}
      >
        {!bgImage && "BACKGROUND IMAGE PLACEHOLDER"}
      </div>

      <div className="frame mx-auto max-w-5xl my-3 sm:my-6 rounded-2xl border border-black p-4 sm:p-6 pb-28">
        <Header
          currentLabel={current.label}
          isHome={current.view === "home"}
          items={childrenOf[current.view] || []}
          onHome={goHome}
          onOpen={openPage}
        />

        {current.view !== "home" && (
          <div className="mt-4">
            <Breadcrumb trail={trail} onNavigate={goToCrumb} />
          </div>
        )}

        <main className="mt-2">{page}</main>
      </div>

      <BackButton onBack={goBack} disabled={history.length === 0} />
      <SettingsPanel
        frameAlpha={frameAlpha}
        setFrameAlpha={setFrameAlpha}
        panelAlpha={panelAlpha}
        setPanelAlpha={setPanelAlpha}
        setBgImage={setBgImage}
      />
    </div>
  );
}
