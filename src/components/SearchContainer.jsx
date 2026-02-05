import { useState } from "react";

const SUGGESTIONS = [
  "Travel",
  "Workspace",
  "Technology",
  "Architecture",
  "Nature",
  "Minimal",
  "Food",
  "Fitness",
];

export default function SearchContainer({ query, setQuery, handleSearch, inputRef }) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = SUGGESTIONS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative bg-slate-900 p-6 rounded-2xl flex flex-col gap-4">

     
      <div className="flex gap-4">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          className="flex-1 bg-slate-800 rounded-lg px-4 py-3 outline-none"
          placeholder="Search images..."
        />

        <button
          onClick={() => {
            setShowSuggestions(false);
            handleSearch();
          }}
          className={`px-6 rounded-lg bg-emerald-500 text-black ${
            query === "" && "opacity-50"
          }`}
        >
          Search
        </button>
      </div>

     
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((item) => (
          <button
            key={item}
            onClick={() => {
              setQuery(item);
              setShowSuggestions(false);
              handleSearch();
            }}
            className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 transition text-sm"
          >
            {item}
          </button>
        ))}
      </div>


    
      {showSuggestions && filtered.length > 0 && (
        <div className="absolute left-0 top-full mt-2 w-full bg-slate-900 rounded-xl shadow-xl overflow-hidden z-20">
          {filtered.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                setShowSuggestions(false);
                handleSearch();
              }}
              className="block w-full text-left px-5 py-3 hover:bg-slate-800 transition"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}