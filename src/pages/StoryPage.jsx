import Placeholder from "../components/Placeholder.jsx";
import LocationBox from "../components/LocationBox.jsx";
import { storyText, manchalandLocation } from "../data/siteData.js";

export default function StoryPage() {
  return (
    <div>
      <Placeholder text="La Manchaland banner image" src="img/Story/lamancha-banner.png" className="w-full h-32 sm:h-40" />

      <h2 className="panel inline-block rounded-2xl font-display text-2xl px-6 py-3 mt-6 text-black">
        About La Manchaland
      </h2>

      <div className="grid md:grid-cols-[1fr_280px] gap-6 mt-4">
        <div className="panel rounded-2xl p-5 font-body text-black space-y-4">
          {storyText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <LocationBox location={manchalandLocation} />
      </div>
    </div>
  );
}