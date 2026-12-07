import InfoBox from "../components/InfoBox.jsx";
import { characters } from "../data/charactersText.js";
import { characterInfo } from "../data/siteData.js";

export default function CharacterPage({ id }) {
  const character = characters.find((c) => c.id === id);
  const info = characterInfo[id] || {};


  const match = character.paragraphs[0].text.match(/Sinner #(\d+)/);
  const designation = match ? "Sinner #" + match[1] + " (LCB)" : undefined;
  const infoWithDefaults =
    character.group === "sinner" && !info.affiliation ? { ...info, affiliation: ["Limbus Company"] } : info;

  const headings = character.paragraphs.filter((p) => p.type === "h");

  function jumpTo(text) {
    document.getElementById("section-" + text)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <h2 className="panel inline-block rounded-2xl font-display text-2xl px-6 py-3 mt-4 text-black">
        {character.name}
      </h2>

      <div className="grid md:grid-cols-[1fr_290px] gap-6 mt-4 items-start">
        <div className="panel rounded-2xl p-5 font-body text-black space-y-4">
          {headings.length > 0 && (
            <div className="inline-block border border-neutral-500 rounded p-3 text-sm">
              <p className="font-bold">Contents</p>
              <ol className="list-decimal ml-5">
                {headings.map((h) => (
                  <li key={h.text}>
                    <button onClick={() => jumpTo(h.text)} className="underline">
                      {h.text}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {character.paragraphs.map((p, index) =>
            p.type === "h" ? (
              <h3
                key={index}
                id={"section-" + p.text}
                className="font-display text-2xl border-b-2 border-red-800 pt-2"
              >
                {p.text}
              </h3>
            ) : (
              <p key={index}>{p.text}</p>
            )
          )}
        </div>

        <InfoBox name={character.name} info={infoWithDefaults} designation={designation} />
      </div>
    </div>
  );
}