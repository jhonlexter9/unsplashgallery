const COLLECTIONS = [
  {
    title: "Calm Study",
    description: "Focus-friendly desks, books, and soft light.",
    tag: "STUDY DESK MINIMAL",
  },
  {
    title: "Smart Work",
    description: "Modern tech, product shots, and sleek setups.",
    tag: "TECHNOLOGY WORKSPACE",
  },
  {
    title: "Urban Lines",
    description: "Clean architecture with sharp geometry.",
    tag: "MODERN ARCHITECTURE FACADE",
  },
  {
    title: "Green Escape",
    description: "Natural scenes to reset the mood.",
    tag: "FOREST LANDSCAPE",
  },
];

export default function Collections({ onSelect }) {
  return (
    <section className="mt-16">
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs tracking-widest text-slate-500 uppercase">
            Collections
          </p>
          <h2 className="text-xl font-semibold text-white">
            Curated starting points
          </h2>
        </div>

        <span className="text-sm text-slate-500">
          Click a card to search instantly
        </span>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {COLLECTIONS.map((item) => (
          <button
            key={item.title}
            onClick={() => onSelect?.(item.tag)}
            className="
              group
              text-left
              p-5
              rounded-2xl
              bg-slate-900/70
              hover:bg-slate-800/80
              transition
              border
              border-slate-800
            "
          >
            <h3 className="text-white font-medium mb-2">
              {item.title}
            </h3>

            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              {item.description}
            </p>

            <span className="text-xs tracking-wide text-emerald-400 font-medium">
              {item.tag}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
