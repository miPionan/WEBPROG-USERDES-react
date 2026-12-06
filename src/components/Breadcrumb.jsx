export default function Breadcrumb({ trail, onNavigate }) {
  return (
    <div className="inline-flex flex-wrap items-center bg-cream rounded-full px-4 py-1 font-display text-lg text-black">
      {trail.map((crumb, index) => {
        const isLast = index === trail.length - 1;
        return (
          <span key={index} className="flex items-center">
            <button
              onClick={() => onNavigate(index)}
              className={isLast ? "cursor-default" : "hover:underline"}
            >
              {crumb.label}
            </button>
            {!isLast && <span className="mx-1">&gt;</span>}
          </span>
        );
      })}
    </div>
  );
}