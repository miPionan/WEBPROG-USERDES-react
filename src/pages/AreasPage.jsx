import Placeholder from "../components/Placeholder.jsx";
import { areas } from "../data/siteData.js";

export default function AreasPage({ onOpen }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
      {areas.map((area) => (
        <button
          key={area.id}
          onClick={() => onOpen({ label: area.label, view: "area", id: area.id })}
          className="text-left group"
        >
          <Placeholder
            text={area.label + " image"}
            src={area.image}
            className="w-full h-48 rounded-2xl group-hover:brightness-125"
          />
          <span className="inline-block bg-cream text-black font-display text-xl rounded-full px-5 py-1 mt-2 group-hover:underline">
            {area.label}
          </span>
        </button>
      ))}
    </div>
  );
}