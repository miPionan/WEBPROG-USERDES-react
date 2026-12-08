import { mediaCards } from "../data/siteData.js";

export default function MediaPage({ onOpen }) {
  return (
    <div className="space-y-6 mt-6">
      {mediaCards.map((card) => (
        <button key={card.title} onClick={() => onOpen(card.item)} className="block w-full text-left group">
          <span className="inline-block bg-cream text-black font-display text-xl rounded-full px-5 py-1 group-hover:underline">
            {card.title}
          </span>
          <p className="panel rounded-2xl p-4 mt-2 font-body text-black">{card.text}</p>
        </button>
      ))}
    </div>
  );
}