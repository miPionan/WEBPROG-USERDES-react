import Placeholder from "../components/Placeholder.jsx";
import { dungeonText } from "../data/storyText.js";

export default function DungeonPage() {
  return (
    <div>
      <h2 className="panel inline-block rounded-2xl font-display text-2xl px-6 py-3 mt-4 text-black">
        About the Dungeon
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mt-4">
        <div className="panel rounded-2xl p-5 font-body text-black space-y-4">
          {dungeonText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Placeholder text="Dungeon map image" src="img/Story/dungeon-img.png" className="rounded-2xl min-h-64" />
      </div>
    </div>
  );
}