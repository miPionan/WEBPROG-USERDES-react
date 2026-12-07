import Placeholder from "../components/Placeholder.jsx";
import { mediaCards } from "../data/siteData.js";

export default function MediaPage({ onOpen }) {
  return (
    <div className="space-y-6 mt-6">
      {mediaCards.map((card) => (
        <button key={card.title} onClick={() => onOpen(card.item)} className="block w-full text-left group">
          <span className="inline-block bg-cream text-black font-display text-xl rounded-full px-5 py-1 group-hover:underline">
            {card.title}
          </span>
          <div className="grid sm:grid-cols-[1fr_220px] gap-4 mt-2">
            <p className="panel rounded-2xl p-4 font-body text-black">{card.text}</p>
            <Placeholder text={card.title + " image"} className="rounded-2xl h-28 group-hover:brightness-125" />
          </div>
        </button>
      ))}
    </div>
  );
}