export default function HeaderCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6">

      <div className="md:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl space-y-4">
        <p className="text-xs tracking-widest text-emerald-400">
          CURATED SEARCH
        </p>

        <h1 className="text-3xl font-bold">
          Find the mood. Build the board.
        </h1>

        <p className="text-gray-400 max-w-xl">
          Explore premium imagery with a clean Unsplash experience.
        </p>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl flex flex-col justify-between">
        <div>
          <p className="text-xs text-gray-400">INSIGHT</p>
          <h2 className="text-3xl font-bold">24</h2>
          <p className="text-gray-400 text-sm">Images per search</p>
        </div>

        <div>
          <p className="font-semibold">Unsplash</p>
          <p className="text-xs text-gray-400">Trusted provider</p>
        </div>
      </div>

    </div>
  );
}
