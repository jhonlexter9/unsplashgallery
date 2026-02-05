export default function TopBar() {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-black">
          JLV
        </div>
        <span className="text-sm text-gray-300">Jhon Lexter Vizon</span>
      </div>

      <button className="px-4 py-1 text-sm rounded-full bg-slate-800">
        Collections
      </button>
    </div>
  );
}
