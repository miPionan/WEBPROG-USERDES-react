import Carousel from "../components/Carousel.jsx";

const IMG = "/img";

const sprites = [
  { id: "yi-sang", name: "Yi Sang", file: "yisang-sprite.png" },
  { id: "faust", name: "Faust", file: "faust-sprite.png" },
  { id: "don-quixote", name: "Don Quixote", file: "donquixote-sprite.png" },
  { id: "ryoshu", name: "Ryōshū", file: "ryoshu-sprite.png" },
  { id: "meursault", name: "Meursault", file: "meursault-sprite.png" },
  { id: "hong-lu", name: "Hong Lu", file: "honglu-sprite.png" },
  { id: "heathcliff", name: "Heathcliff", file: "heathcliff-sprite.png" },
  { id: "ishmael", name: "Ishmael", file: "ishmael-sprite.png" },
  { id: "rodion", name: "Rodion", file: "rodion-sprite.png" },
  { id: "sinclair", name: "Sinclair", file: "sinclair-sprite.png" },
  { id: "outis", name: "Outis", file: "outis-sprite.png" },
  { id: "gregor", name: "Gregor", file: "gregor-sprite.png" },
];

// Carousel of character cards
export default function SpritesPage() {
  return (
    <div className="mt-4">
      <p className="text-right">
        <span className="inline-block bg-cream text-black font-body text-sm rounded-full px-4 py-0.5">
          Click &amp; Drag to see other photos --&gt;
        </span>
      </p>

      <Carousel
        items={sprites}
        renderItem={(sprite) => (
          <div className="flex flex-col items-center gap-3 w-44">
            <img
              src={IMG + "/Sprites/" + sprite.file}
              alt={sprite.name + " sprite"}
              draggable="false"
              loading="lazy"
              className="w-44 h-96 object-contain rounded-2xl bg-[#ddd0d3]"
            />
            <span className="bg-cream text-black font-body text-sm rounded-full px-4 py-0.5">{sprite.name}</span>
          </div>
        )}
      />
    </div>
  );
}