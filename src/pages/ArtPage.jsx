import Carousel from "../components/Carousel.jsx";
import Placeholder from "../components/Placeholder.jsx";
import { artCategories } from "../data/siteData.js";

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
        const photos = Array.from({ length: category.count }, (_, i) => ({ id: i + 1 }));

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
                <Placeholder
                  text={category.title + " — photo " + photo.id}
                  className="w-72 h-40 rounded-xl"
                />
              )}
            />
          </section>
        );
      })}
    </div>
  );
}