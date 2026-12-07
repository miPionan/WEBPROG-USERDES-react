import Placeholder from "./Placeholder.jsx";

export default function LocationBox({ location }) {
  const { name, accent, rows, members, nameColor, cardColor } = location;

  return (
    <aside className="w-full bg-neutral-900 text-white font-body text-sm rounded-lg overflow-hidden border border-neutral-700">
      <h2 className="text-center font-display text-xl py-2" style={{ color: accent }}>
        {name}
      </h2>

      <Placeholder text={name + " — picture"} className="w-full h-40 rounded-none" />

      <h3 className="text-center font-display text-lg py-1 text-white" style={{ backgroundColor: accent }}>
        General Information
      </h3>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[100px_1fr] gap-2 px-3 py-2 border-t border-neutral-700">
          <span className="font-bold">{label}</span>
          <span>{value}</span>
        </div>
      ))}

      {members && (
        <>
          <h3 className="text-center font-display text-lg py-1 text-white" style={{ backgroundColor: accent }}>
            Members
          </h3>
          <div className="grid grid-cols-[100px_1fr] gap-2 px-3 py-2 border-t border-neutral-700">
            <span className="font-bold">Members&apos; Color</span>
            <div>
              <div>
                <span className="inline-block w-3 h-3 mr-2 align-middle" style={{ backgroundColor: nameColor }} />
                {nameColor} (name)
              </div>
              <div>
                <span className="inline-block w-3 h-3 mr-2 align-middle border border-white" style={{ backgroundColor: cardColor }} />
                {cardColor} (card)
              </div>
            </div>
          </div>
          <p className="text-center font-bold border-t border-neutral-700 pt-2">Individual - Position</p>
          <ul className="list-disc px-8 py-2">
            {members.map(([person, position]) => (
              <li key={person}>
                <span className="text-yellow-500">{person}</span> - {position}
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}