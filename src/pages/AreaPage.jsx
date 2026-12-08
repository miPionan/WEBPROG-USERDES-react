import Placeholder from "../components/Placeholder.jsx";
import LocationBox from "../components/LocationBox.jsx";
import { areas } from "../data/siteData.js";
import { areaText } from "../data/storyText.js";

export default function AreaPage({ id }) {
  const area = areas.find((a) => a.id === id);

  return (
    <div>
      <h2 className="panel inline-block rounded-2xl font-display text-2xl px-6 py-3 mt-4 text-black">
        {area.label}
      </h2>

      <div className="grid md:grid-cols-[1fr_280px] gap-6 mt-4">
        <div>
          <Placeholder
            text={area.label + " banner image"}
            src={area.image}
            className="w-full h-40 rounded-2xl mb-4"
          />
          <div className="panel rounded-2xl p-5 font-body text-black">
            <p>{areaText[id]}</p>
          </div>
        </div>
        <LocationBox location={area.location} />
      </div>
    </div>
  );
}