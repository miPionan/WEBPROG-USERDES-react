export default function CharacterTile({ character, onOpen }) {
  const imageSrc = character.icon || character.image;

  return (
    <button
      onClick={() => onOpen(character)}
      className="flex flex-col items-center gap-1 group cursor-pointer"
    >
      <div
        className="w-20 h-20 flex items-center justify-center text-xs text-center overflow-hidden group-hover:brightness-110"
        style={{
          clipPath:
            "polygon(25% 3%, 75% 3%, 97% 25%, 97% 75%, 75% 97%, 25% 97%, 3% 75%, 3% 25%)",
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={character.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span className="p-2 bg-neutral-700 text-neutral-200 w-full h-full flex items-center justify-center">
            Icon
          </span>
        )}
      </div>
      <span className="font-body text-xs text-black group-hover:underline">
        {character.name}
      </span>
    </button>
  );
}