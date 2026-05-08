import { useState } from "react";
import { GalleryWindow } from "./GalleryWindow";

export function GalleryWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <div className="flex flex-col gap-3">
      { }
      <h2 className="text-right text-2xl font-bold tracking-tight text-text-main drop-shadow-md pr-2 transition-colors duration-700">
        Hi Expyy!!
      </h2>

      { }
      <div className="flex gap-3">

        { }
        <div 
          className="h-[200px] w-32 overflow-hidden rounded-[1.5rem] bg-glass-bg shadow-lg ring-1 ring-glass-border transition-all duration-700 hover:scale-105 cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <img
            src="https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=300&auto=format&fit=crop"
            alt="Anime girl"
            className="h-full w-full object-cover opacity-90 transition-opacity hover:opacity-100"
          />
        </div>

        { }
        <div className="flex flex-col gap-3">
          { }
          <div 
            className="h-[94px] w-[104px] overflow-hidden rounded-[1.5rem] bg-glass-bg shadow-lg ring-1 ring-glass-border transition-all duration-700 hover:scale-105 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <img
              src="https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=300&auto=format&fit=crop"
              alt="Anime eating"
              className="h-full w-full object-cover opacity-90 transition-opacity hover:opacity-100"
            />
          </div>

          { }
          <div 
            className="flex h-[94px] w-[104px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-glass-bg shadow-lg ring-1 ring-glass-border transition-all duration-700 hover:scale-105 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <span className="text-4xl drop-shadow-sm">🎸</span>
            { }
          </div>
        </div>

      </div>
    </div>
    
    {isOpen && <GalleryWindow onClose={() => setIsOpen(false)} />}
    </>
  );
}
