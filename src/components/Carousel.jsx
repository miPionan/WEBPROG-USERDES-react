import { useRef, useState } from "react";

export default function Carousel({ items, renderItem }) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startScroll, setStartScroll] = useState(0);

  function scrollPage(direction) {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  function handleDown(e) {
    setDragging(true);
    setStartX(e.clientX);
    setStartScroll(trackRef.current.scrollLeft);
  }

  function handleMove(e) {
    if (!dragging) return;
    trackRef.current.scrollLeft = startScroll - (e.clientX - startX);
  }

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-cream text-black " +
    "border border-black font-bold hover:brightness-90";

  return (
    <div className="relative">
      <button onClick={() => scrollPage(-1)} className={arrowClass + " left-1"} aria-label="Previous">
        ‹
      </button>

      <div
        ref={trackRef}
        onMouseDown={handleDown}
        onMouseMove={handleMove}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        className={
          "no-scrollbar flex gap-4 overflow-x-auto px-1 py-2 select-none " +
          (dragging ? "cursor-grabbing" : "cursor-grab")
        }
      >
        {items.map((item) => (
          <div key={item.id} className="shrink-0">
            {renderItem(item)}
          </div>
        ))}
      </div>

      <button onClick={() => scrollPage(1)} className={arrowClass + " right-1"} aria-label="Next">
        ›
      </button>
    </div>
  );
}