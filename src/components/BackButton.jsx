export default function BackButton({ onBack, disabled }) {
  return (
    <button
      onClick={onBack}
      disabled={disabled}
      aria-label="Go back"
      title="Back"
      className="fixed bottom-4 left-4 z-20 w-16 h-16 rounded-full bg-yellow-300 border-2 border-black
                 flex flex-col items-center justify-center text-black font-display shadow-lg
                 hover:brightness-95 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <span className="text-2xl leading-none">🐴</span>
      <span className="text-xs">Back</span>
    </button>
  );
}