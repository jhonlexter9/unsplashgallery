export default function Pagination({ page, setPage, totalPages = 5 }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center items-center gap-2 mt-12">
      
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="
          px-4 py-2 rounded-full
          text-sm
          bg-slate-900
          border border-slate-800
          text-slate-300
          hover:bg-slate-800
          disabled:opacity-40
          disabled:hover:bg-slate-900
        "
      >
        Previous
      </button>

   
      <div className="flex items-center gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`
              w-9 h-9 rounded-full text-sm
              border transition
              ${
                p === page
                  ? "bg-emerald-500 text-black border-emerald-500"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800"
              }
            `}
          >
            {p}
          </button>
        ))}
      </div>

     
      <button
        onClick={() => setPage(page + 1)}
        className="
          px-4 py-2 rounded-full
          text-sm
          bg-slate-900
          border border-slate-800
          text-slate-300
          hover:bg-slate-800
        "
      >
        Next
      </button>
    </div>
  );
}
