export default function Placeholder({ text, className = "" }) {
  return (
    <div
      className={
        "flex items-center justify-center text-center p-2 bg-neutral-700 text-neutral-200 " +
        "font-body text-sm border border-dashed border-neutral-400 " +
        className
      }
    >
      {text}
    </div>
  );
}