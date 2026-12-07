import Carousel from "../components/Carousel.jsx";
import Placeholder from "../components/Placeholder.jsx";
import { characters } from "../data/charactersText.js";

// Character Sprites is a carousel of character cards
export default function SpritesPage() {
  return (
    <div className="mt-4">
      <p className="text-right">
        <span className="inline-block bg-cream text-black font-body text-sm rounded-full px-4 py-0.5">
          Click &amp; Drag to see other photos --&gt;
        </span>
      </p>

      <Carousel
        items={characters}
        renderItem={(character) => (
          <div className="flex flex-col items-center gap-3 w-44">
            <Placeholder text={character.name + " sprite"} className="w-44 h-96 rounded-2xl" />
            <span className="bg-cream text-black font-body text-sm rounded-full px-4 py-0.5">{character.name}</span>
          </div>
        )}
      />
    </div>
  );
}