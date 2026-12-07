import { useState } from "react";
import CharacterTile from "../components/CharacterTile.jsx";
import { characters } from "../data/charactersText.js";

// Interactive feature that supports live search with filter
export default function CharactersPage({ onOpen }) {
  const [search, setSearch] = useState("");

  const results = characters.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
  const sinners = results.filter((c) => c.group === "sinner");
  const cast = results.filter((c) => c.group === "cast");

  const groups = [
    { title: "Limbus Company Bus Sinners", list: sinners },
    { title: "Main Canto VII Cast", list: cast },
  ];

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search characters..."
        className="mt-4 w-full max-w-sm rounded-full px-4 py-2 font-body bg-cream text-black outline-none"
      />

      {results.length === 0 && <p className="text-white font-body mt-6">No characters found.</p>}

      {groups.map(
        (group) =>
          group.list.length > 0 && (
            <section key={group.title} className="mt-6">
              <h2 className="inline-block bg-cream text-black font-display text-xl rounded-full px-5 py-1">
                {group.title}
              </h2>
              <div className="panel rounded-2xl p-4 mt-3 grid grid-cols-3 sm:grid-cols-6 gap-4">
                {group.list.map((character) => (
                  <CharacterTile
                    key={character.id}
                    character={character}
                    onOpen={(c) => onOpen({ label: c.name, view: "character", id: c.id })}
                  />
                ))}
              </div>
            </section>
          )
      )}
    </div>
  );
}