export default function CharacterTile({ character, onOpen }) {
  return (
    <button onClick={() => onOpen(character)} className="flex flex-col items-center gap-1 group">
      <div
        className="w-20 h-20 bg-neutral-700 text-neutral-200 border-2 border-amber-700 flex items-center justify-center
                   text-xs text-center p-2 group-hover:brightness-125"
        style={{ clipPath: "polygon(25% 3%, 75% 3%, 97% 25%, 97% 75%, 75% 97%, 25% 97%, 3% 75%, 3% 25%)" }}
      >
        Icon
      </div>
      <span className="font-body text-xs text-black group-hover:underline">{character.name}</span>
    </button>
  );
}