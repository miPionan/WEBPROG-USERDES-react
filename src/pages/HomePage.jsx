import Placeholder from "../components/Placeholder.jsx";
import { homeText } from "../data/siteData.js";

export default function HomePage() {
  return (
    <div>
      <Placeholder text="Home banner" src="img/Home/home-banner.png" className="w-full h-auto" />
      <h1 className="bg-red-900 text-white text-center font-banner text-3xl py-2 mt-3 tracking-wide">
        FACE THE SIN, SAVE THE E.G.O
      </h1>

      <div className="max-w-3xl mx-auto mt-8">
        <h2 className="panel rounded-2xl text-center font-display text-2xl py-2 text-black">About the Wiki</h2>
        <div className="panel rounded-2xl p-5 mt-3 font-body text-black text-center space-y-4">
          {homeText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}