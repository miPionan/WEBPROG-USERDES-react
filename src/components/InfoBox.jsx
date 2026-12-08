import Placeholder from "./Placeholder.jsx";

function SectionBar({ title, color }) {
  return (
    <h3 className="text-center font-display text-lg py-1 text-black" style={{ backgroundColor: color }}>
      {title}
    </h3>
  );
}

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-[90px_1fr] gap-2 px-3 py-2 border-t border-neutral-700">
      <span className="font-bold">{label}</span>
      <div>{children || "—"}</div>
    </div>
  );
}

export default function InfoBox({ name, info = {}, designation }) {
  const color = info.color || "#f8efe0";
  const affiliation = info.affiliation || [];
  const relations = info.relations || [];

  return (
    <aside
      className="w-full bg-neutral-900 text-white font-body text-sm rounded-lg overflow-hidden border-2"
      style={{ borderColor: color }}
    >
      <h2 className="text-center font-display text-xl py-2 text-black" style={{ backgroundColor: color }}>
        {name}
      </h2>

      <Placeholder text={name + " — character picture"} src={info.image} className="w-full h-auto" />

      <Row label="Color">
        {info.color && (
          <span>
            <span className="inline-block w-3 h-3 mr-2 align-middle border border-white" style={{ backgroundColor: color }} />
            {info.color} {info.colorName && "(" + info.colorName + ")"}
          </span>
        )}
      </Row>

      <Row label="Affiliation">
        {affiliation.length > 0 && (
          <ul className="list-disc ml-4">
            {affiliation.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
      </Row>

      <SectionBar title="Biographical Info" color={color} />
      <Row label="Gender">{info.gender}</Row>
      <Row label="Height">{info.height}</Row>
      <Row label="Birthday">{info.birthday}</Row>
      <Row label="Native District">{info.district}</Row>
      <Row label="Relations">
        {relations.length > 0 && (
          <ul className="list-disc ml-4">
            {relations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        )}
      </Row>

      <SectionBar title="Other" color={color} />
      <Row label="Designation">{designation}</Row>
      <Row label="Literary Source">{info.literarySource}</Row>
      <Row label="Voice Actor">{info.voiceActor}</Row>
    </aside>
  );
}