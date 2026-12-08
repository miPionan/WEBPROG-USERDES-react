export default function BackButton({ onBack, disabled }) {
  return (
    <button
      onClick={onBack}
      disabled={disabled}
      aria-label="Go back"
      title="Back"
      className="fixed bottom-4 left-4 z-20 hover:scale-110 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      <img src="/img/Misc/back-button.png" alt="Back" draggable="false" className="w-14 drop-shadow-lg" />
    </button>
  );
}