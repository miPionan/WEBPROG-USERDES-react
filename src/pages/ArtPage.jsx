import Carousel from "../components/Carousel.jsx";

const IMG = "/img";

const artCategories = [
  { id: "district-16", title: "District 16", folder: "District 16", prefix: "d16", count: 6 },
  { id: "makeshift-tent", title: "Makeshift Tent", folder: "Makeshift tent", prefix: "tent", count: 2 },
  { id: "general", title: "General La Manchaland", folder: "General LaMancha", prefix: "general", count: 5 },
  { id: "area-1", title: "La Manchaland Area 1", folder: "Area 1", prefix: "area1", count: 9 },
  { id: "area-2", title: "La Manchaland Area 2", folder: "Area 2", prefix: "area2", count: 4 },
  { id: "area-3", title: "La Manchaland Area 3", folder: "Area 3", prefix: "area3", count: 4 },
  { id: "play-sets", title: "Play Sets", folder: "Playsets", prefix: "playset", count: 12 },
  { id: "places-of-the-past", title: "Places of the Past", folder: "Places of the Past", prefix: "past", count: 7 },
  { id: "fathoms", title: "Fathoms of the Ego", folder: "Fathoms of the Ego", prefix: "fathoms", count: 11 },
];

// Environmental Art has one carousel per category
export default function ArtPage() {
  return (
    <div className="mt-4 space-y-8">
      <p className="text-right">
        <span className="inline-block bg-cream text-black font-body text-sm rounded-full px-4 py-0.5">
          Click &amp; Drag to see other photos --&gt;
        </span>
      </p>

      {artCategories.map((category) => {
        // [{id: 1, src: ".../d16-1.png"}, {id: 2, src: ".../d16-2.png"}, ...]
        const photos = Array.from({ length: category.count }, (_, i) => ({
          id: i + 1,
          src: IMG + "/Location/" + category.folder + "/" + category.prefix + "-" + (i + 1) + ".png",
        }));

        return (
          <section key={category.id}>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="bg-cream text-black font-display text-xl rounded-xl px-5 py-1">{category.title}</h2>
              <span className="bg-cream text-black font-display text-xs rounded-full px-3 py-0.5">
                {category.count} Photos
              </span>
            </div>

            <Carousel
              items={photos}
              renderItem={(photo) => (
                <img
                  src={photo.src}
                  alt={category.title + " photo " + photo.id}
                  draggable="false"
                  loading="lazy"
                  className="w-72 aspect-video object-cover rounded-xl"
                />
              )}
            />
          </section>
        );
      })}
    </div>
  );
}