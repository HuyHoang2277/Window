import { FaFigma } from "react-icons/fa";

export function ProfileWidget() {
  return (
    <div className="flex items-center gap-3">
      { }
      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white shadow-lg transition-transform hover:scale-105 ring-1 ring-white/10 backdrop-blur-md">
        <FaFigma size={18} />
      </button>

      { }
      <div className="flex h-10 items-center gap-2 rounded-full bg-white/80 pl-4 pr-1 shadow-lg backdrop-blur-md transition-transform hover:scale-105 cursor-pointer">
        <span className="text-sm font-bold text-black tracking-wide">Expyy</span>
        { }
        <div className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 shadow-inner">
          { }
        </div>
      </div>
    </div>
  );
}
