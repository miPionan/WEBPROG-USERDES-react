import { audioSections } from "../data/siteData.js";

const IMG = "/img";

const audioCovers = {
  "Hero": IMG + "/Audio/hero-icon.png",
  "Pass On": IMG + "/Audio/pass-on-icon.png",
};

export default function AudioPage() {
  return (
    <div className="space-y-8 mt-6">
      {audioSections.map((section) => (
        <section key={section.title}>
          <h2 className="panel rounded-2xl font-display text-2xl px-6 py-3 text-black sm:w-1/2">{section.title}</h2>

          <div className="mt-4 space-y-5">
            {section.songs.map((song) => (
              <div key={song.name} className="grid sm:grid-cols-[1fr_120px] gap-4 items-center">
                <div>
                  <h3 className="panel rounded-full font-display text-lg px-4 py-0.5 text-black sm:w-1/2">{song.name}</h3>
                  {song.description && (
                    <p className="panel rounded-2xl p-4 mt-1 font-body text-sm text-black">{song.description}</p>
                  )}
                  <a
                    href={song.url}
                    target="_blank"
                    rel="noreferrer"
                    className="panel block rounded-full px-4 py-0.5 mt-1 font-body text-sm text-black hover:underline"
                  >
                    Youtube Link - {song.name}
                  </a>
                </div>

                {audioCovers[song.name] && (
                  <img
                    src={audioCovers[song.name]}
                    alt={song.name + " cover"}
                    draggable="false"
                    className="w-28 h-28 rounded-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}